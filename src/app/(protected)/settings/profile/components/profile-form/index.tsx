"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, Upload } from "lucide-react";
import { toast } from "sonner";

import {
  IconTextButton,
  Form,
  FormInput,
  FormTextarea,
  FormDateInput,
  Avatar,
  AvatarFallback,
  AvatarImage,
  PasswordStrengthMeter,
  ImageCropperProvider,
} from "ikoncomponents";
import { AspectRatioWiseImagesProps, OriginalImageProps } from "ikoncomponents";

import { ProfileFormSchema } from "./schema";
import { ProfileDataProps } from "../type";
import { editUserProfile } from "@/ikon/utils/api/userService";
import { URL_PREFIX } from "@/ikon/utils/config/const";
import {
  base64FileUpload,
  getFileResourcePlatform,
  saveFileResourcePlatform,
} from "@/ikon/utils/api/file-upload";

function ProfileForm({ profileData }: { profileData: ProfileDataProps }) {
  const form = useForm<z.infer<typeof ProfileFormSchema>>({
    resolver: zodResolver(ProfileFormSchema),
    defaultValues: {
      USER_NAME: profileData.userName || "",
      USER_EMAIL: profileData.userEmail || "",
      USER_LOGIN: profileData.userLogin || "",
      USER_PHONE: profileData.userPhone || "",
      USER_PASSWORD: "" || "",
      confirmPassword: "",
      about_me: profileData?.userDescription ?? "",
      designation: profileData.userDesignation ?? "",
      dob: profileData?.dateOfBirth && new Date(profileData.dateOfBirth),
    },
  });
  
//console.log("PROFILE DATA FROM BACKEND:", profileData);

  const [isHovering, setIsHovering] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  const [aspectRatioWiseImages, setAspectRatioWiseImages] =
    useState<AspectRatioWiseImagesProps>();
  const [originalImage, setOriginalImage] = useState<OriginalImageProps>();

  const [uploadedImages, setUploadedImages] = useState(
    profileData.imageDetails ?? []
  );

  function onCropperChange(
    original: OriginalImageProps,
    aspectImages: AspectRatioWiseImagesProps
  ) {
    setOriginalImage(original);
    setAspectRatioWiseImages(aspectImages);
  }

  useEffect(() => {
    const getInitialData = async () => {
      if (profileData.userProfileImage) {
        const res = await getFileResourcePlatform(profileData.userProfileImage);
        if (res.status === "success") {
          const imgObj = URL.createObjectURL(res.text);
          setImageUrl(imgObj);
        }
      } else {
        setImageUrl(`${URL_PREFIX}/assets/images/default-profile-pic.svg`);
      }
    };
    getInitialData();
  }, [profileData]);

  async function saveProfile(data: z.infer<typeof ProfileFormSchema>) {
    try {
      let thumbnail: string | null = null;

      if (aspectRatioWiseImages?.icon && originalImage?.name) {
        const convertedImg = await base64FileUpload(
          aspectRatioWiseImages.icon,
          originalImage.name + "_I.webp",
          "image/webp"
        );

        const resource = await saveFileResourcePlatform(convertedImg);
        if (resource?.status === "success") {
          thumbnail = resource.text.files[0].resourceId;
        }
      }

   const payload: any = {
  userName: data.USER_NAME,
  password: data.confirmPassword || "",
  userPhone: data.USER_PHONE,
  userDescription: data.about_me,
  dateOfBirth: data.dob ? data.dob.toISOString().split("T")[0] : null,
  
  
};

if (thumbnail) {
  payload.userProfileImage = thumbnail;
}

//console.log("PROFILE UPDATE PAYLOAD (FRONTEND → BACKEND):", payload);
console.log("THUMBNAIL AFTER UPLOAD:", thumbnail);

const res = await editUserProfile(payload);

if (res?.status === "success") {
  toast.success("Profile updated successfully");
} else {
  toast.error(res?.message || "Profile update failed");
}

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while updating profile");
    }
  }

  return (
    <div className="py-4 space-y-4 w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(saveProfile)}>
          <div className="grid grid-cols-[auto_1fr] gap-6 mb-6">
            <div className="pt-4 ">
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
                  <Avatar className="w-40 h-40">
                    <AvatarImage
                      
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
               disabled={true}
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
                disabled={true}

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

      <div className="pt-1 pr-1 flex justify-end">
  <IconTextButton>
    <Save />
    Save
  </IconTextButton>
</div>

        </form>
      </Form>
    </div>
  );
}

export default ProfileForm;
