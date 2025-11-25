"use client";
import { IconTextButton } from "ikoncomponents";
import { FormInput } from "ikoncomponents";
import { FormTextarea } from "ikoncomponents";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, Upload } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form } from "ikoncomponents";
import { ProfileFormSchema } from "./schema";
import { FormDateInput } from "ikoncomponents";
import { Avatar, AvatarFallback, AvatarImage } from "ikoncomponents";
import {
  AspectRatioWiseImagesProps,
  ImageCropperProvider,
  OriginalImageProps,
  useImageCropper,
} from "ikoncomponents";

import { ProfileDataProps } from "../type";
import { toast } from "sonner";
import { PasswordStrengthMeter } from "ikoncomponents";
import { editUserProfile } from "@/ikon/utils/api/userService";
import { URL_PREFIX } from "@/ikon/utils/config/const";
import {
  base64FileUpload,
  getFileResourcePlatform,
  saveFileResourcePlatform,
} from "@/ikon/utils/api/file-upload";

function ProfileForm({ profileData }: { profileData: ProfileDataProps }) {
  useForm;
  const form = useForm<z.infer<typeof ProfileFormSchema>>({
    resolver: zodResolver(ProfileFormSchema),
    defaultValues: {
      USER_NAME: profileData.USER_NAME,
      USER_EMAIL: profileData.USER_EMAIL,
      USER_LOGIN: profileData.USER_LOGIN,
      USER_PHONE: profileData.USER_PHONE,
      USER_PASSWORD: "",
      confirmPassword: "",
      about_me: profileData?.userDescription,
      designation: profileData?.designation,
      dob: profileData?.dateOfBirth && new Date(profileData.dateOfBirth),
    },
  });

  const [isHovering, setIsHovering] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [imageUrl, setimageUrl] = useState("");

  const [aspectRatioWiseImages, setAspectRatioWiseImages] =
    useState<AspectRatioWiseImagesProps>();
  const [originalImage, setOriginalImage] = useState<OriginalImageProps>();

  function onCropperChange(
    originalImage: OriginalImageProps,
    aspectRatioWiseImages: AspectRatioWiseImagesProps
  ) {
    setOriginalImage(originalImage);
    setAspectRatioWiseImages(aspectRatioWiseImages);
  }

  const [uploadedImages, setUploadedImages] = useState(
    profileData.imageDetails
  );

  useEffect(() => {
    const getInnitialData = async () => {
      if (profileData.userProfileImage) {
        let res = await getFileResourcePlatform(profileData.userProfileImage);
        console.log(res);
        if (res.status == "success") {
          const imgObj = URL.createObjectURL(res.text);
          setimageUrl(imgObj);
        }
      } else {
        setimageUrl(`${URL_PREFIX}/assets/images/default-profile-pic.svg`);
      }

      // setimageUrl(profileData.userProfileImage);
    };
    getInnitialData();
  }, [profileData]);

  async function saveProfile(data: z.infer<typeof ProfileFormSchema>) {
    try {
      // const resource = await saveFileResourcePlatform(originalImage?.image);
      // console.log(resource);
      // let thumbnail = null;
      // if (resource?.status == "success") {
      //   thumbnail = resource.text.files[0].resourceId;
      // }
      let thumbnail = null;
      if (aspectRatioWiseImages?.icon) {
        let convertedImg = await base64FileUpload(
          aspectRatioWiseImages?.icon,
          originalImage?.name + "_I.webp",
          "image/webp"
        );
        console.log(convertedImg);
        const resource = await saveFileResourcePlatform(convertedImg);
        console.log(resource);
        if (resource?.status == "success") {
          thumbnail = resource.text.files[0].resourceId;
        }
      }

      const message = await editUserProfile({
        userId: profileData.USER_ID,
        userName: data.USER_NAME,
        password: data.confirmPassword || "",
        userPhone: data.USER_PHONE,
        userEmail: data.USER_EMAIL,
        // userThumbnail: thumbnail,
        // userProfileImage: aspectRatioWiseImages?.icon || "",
        userProfileImage: thumbnail,

        userDescription: data.about_me,
        dateOfBirth: data.dob,
        userDesignation: data.designation,
      });

      if (message?.status == "success") {
        toast.success("User edited for '" + data.USER_NAME + "'");
      } else {
        toast.error(
          "There was an error in updating data for " + profileData?.USER_NAME
        );
      }

      toast.success("Profile updated successfully");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="py-4 space-y-4 w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(saveProfile)}>
          <div className="grid grid-cols-[auto_1fr] gap-6 mb-6">
            <div className="">
              <ImageCropperProvider
                uploadedImages={uploadedImages}
                onCropperChange={onCropperChange}
                modalOpen={dialogOpen}
                onModalOpenChange={setDialogOpen}
              >
                <div
                  className="relative rounded-full cursor-pointer"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  onClick={() => setDialogOpen(true)}
                >
                  <Avatar className="w-32! h-32!">
                    <AvatarImage
                      // src={aspectRatioWiseImages?.icon || userThumbnail}
                      src={aspectRatioWiseImages?.icon || imageUrl}
                    />
                    <AvatarFallback>
                      {profileData.USER_NAME?.match(/\b([A-Z])/g)?.join("")}
                    </AvatarFallback>
                  </Avatar>
                  {isHovering && (
                    <div className="w-full h-full rounded-full bg-accent text-accent-foreground absolute top-0 flex justify-center items-center opacity-50">
                      <Upload />
                    </div>
                  )}
                </div>
              </ImageCropperProvider>
            </div>
            <div>
              <FormTextarea
                formControl={form.control}
                name={"about_me"}
                placeholder={"About me..."}
                formItemClass="h-full"
                className="h-full"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-3 sm:grid-cols-2 gap-6 items-start">
            <FormInput
              formControl={form.control}
              name={"USER_LOGIN"}
              label={"User Login"}
              placeholder={"Enter User Login"}
            />
            <FormInput
              formControl={form.control}
              name={"USER_NAME"}
              label={"User Name"}
              placeholder={"Enter User Name"}
            />
            <FormInput
              formControl={form.control}
              name={"USER_EMAIL"}
              label={"User Email"}
              placeholder={"Enter User Email"}
            />
            <FormInput
              formControl={form.control}
              name={"USER_PHONE"}
              label={"User Phone"}
              placeholder={"Enter User Phone"}
            />
            <FormInput
              formControl={form.control}
              name={"designation"}
              label={"Designation"}
              placeholder={"Enter Designation"}
              disabled={true}
            />
            <FormDateInput
              formControl={form.control}
              name={"dob"}
              label={"Date of Birth"}
              placeholder={"Enter Date of Birth"}
            />
            <FormInput
              type="password"
              formControl={form.control}
              name={"USER_PASSWORD"}
              label={"User Password"}
              placeholder={"Enter Password"}
              formDescription="* Please keep password blank if you would like to preserve old password."
              extraFormComponent={(value) => (
                <PasswordStrengthMeter value={value || ""} />
              )}
            />
            <FormInput
              type="password"
              formControl={form.control}
              name={"confirmPassword"}
              label={"Confirm Password"}
              placeholder={"Enter Confirm Password"}
            />
          </div>
          <IconTextButton className="mt-10">
            <Save />
            Save
          </IconTextButton>
        </form>
      </Form>
    </div>
  );
}

export default ProfileForm;
