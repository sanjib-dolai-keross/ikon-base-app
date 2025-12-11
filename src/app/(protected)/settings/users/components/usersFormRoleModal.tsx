"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { UserDetailsForm } from "./schema";
import z from "zod";
import { editUser, saveUser } from "@/ikon/utils/api/userService";
import { revalidateData } from "@/ikon/utils/actions/common/revalidate";
import { getUserDetailsMap } from "./getUserDetailsMap";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
  FormInput,
  Label,
  LoadingSpinner,
  MultiCombobox,
  PasswordStrengthMeter,
  TextButton,
} from "ikoncomponents";
import { Eye, EyeOff, KeyRound } from "lucide-react";

const platformRoleList = [
  {
    roleId: "1bb95e8b-6772-41b7-948e-50010bb02e58",
    roleName: "SUPERADMIN",
    roleDescription:
      "The SUPERADMIN has complete access to all resources and settings within the account, including full control over users, apps, and system configurations. They manage the entire account and have the highest level of permissions.",
    active: true,
  },
  {
    roleId: "0a2b0b2f-dc10-4ad4-b0bf-3a76264d836f",
    roleName: "ADMIN",
    roleDescription:
      "The ADMIN has access to manage apps owned by the account, including the codebase. They have significant administrative capabilities.",
    active: true,
  },
  {
    roleId: "30061e22-f548-4568-b748-636805786947",
    roleName: "CLIENTADMIN",
    roleDescription:
      "The CLIENTADMIN is responsible for managing users within the account, controlling user access, and overseeing account-level settings. They handle user roles, permissions, and maintain account-specific configurations but do not manage app-level resources.",
    active: true,
  },
  {
    roleId: "e53d1e9a-e231-4524-a8a1-f1a67834f81a",
    roleName: "DEVELOPER",
    roleDescription:
      "A DEVELOPER is responsible for writing, testing, and maintaining software code for ikon platform software. They build and enhance applications or systems, ensuring functionality, performance, and security.",
    active: true,
  },
];

export default function UsersFormRoleModal({
  open,
  setOpen,
  editUserDetails,
  membershipDetails,
  setUpdateUserDetails,
}: any) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [membershipLoading, setMembershipLoading] = useState<boolean>(false);
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [randomPassword, setRandomPassword] = useState("");
  const [platformRoles, setPlatformRoles] = useState<string[]>([]);

  const form = useForm<z.infer<typeof UserDetailsForm>>({
    resolver: zodResolver(UserDetailsForm),
    defaultValues: {
      USER_NAME: "",
      USER_EMAIL: "",
      USER_LOGIN: "",
      USER_PHONE: "",
      USER_DESIGNATION: "",
      USER_PASSWORD: "",
      confirmPassword: "",
    },
  });

  const { getValues } = form;

useEffect(() => {
    console.log("FULL EDIT USER DETAILS RESPONSE:", editUserDetails);
  console.log("ROLES RECEIVED FROM BACKEND:", editUserDetails?.platformRoles);
  form.reset({
    USER_NAME: editUserDetails?.userName || "",
    USER_EMAIL: editUserDetails?.userEmail || "",
    USER_LOGIN: editUserDetails?.userLogin || "",
    USER_PHONE: editUserDetails?.userPhone || "",
    USER_DESIGNATION: editUserDetails?.userDesignation || "",
    USER_PASSWORD: randomPassword || "",
    confirmPassword: randomPassword || "",
    DATE_OF_BIRTH: editUserDetails?.dateOfBirth
  ? editUserDetails.dateOfBirth.split("T")[0]
  : "",

    USER_DESCRIPTION: editUserDetails?.userDescription || "",
  });

  // Set userId
  setCurrentUserId(editUserDetails?.userId || "");

  // ⭐⭐⭐ FIX: Pre-fill roles when editing
  if (editUserDetails?.platformRoles?.length) {
    setPlatformRoles(editUserDetails.platformRoles);
  } else {
    setPlatformRoles([]);
  }
}, [editUserDetails, randomPassword, form]);

  function setRandomPasswordForUser() {
    const length = 20;
    const charset =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const specialChars = "@#$";
    let retVal = "";
    retVal += specialChars.charAt(
      Math.floor(Math.random() * specialChars.length)
    );
    for (let i = 1, n = charset.length; i < length; ++i) {
      retVal += charset.charAt(Math.floor(Math.random() * n));
    }
    retVal =
      charset.charAt(Math.floor(Math.random() * charset.length)) +
      retVal
        .split("")
        .sort(() => 0.5 - Math.random())
        .join("");
    setRandomPassword(retVal);
  }

  const handlePlatformRolesChange = (value: string[]) => {
    setPlatformRoles(value);
  };

  async function saveUserInfo(data: z.infer<typeof UserDetailsForm>) {
    try {
      if (currentUserId.length > 0) {
        
        // edit existing user
    const message = await editUser( currentUserId,{
  userName: data.USER_NAME,
  userPhone: data.USER_PHONE,
  userEmail: data.USER_EMAIL,

  userDescription: data?.USER_DESCRIPTION || "",
  userDesignation: data?.USER_DESIGNATION || "",
  dateOfBirth: data?.DATE_OF_BIRTH || null,

  userProfileImage: "",

  platformRoles: platformRoles,
});


        if (message?.status == "success") {
          toast.success("User edited for '" + data.USER_NAME + "'");
          startTransition(() => {
            router.refresh();
          });
          await revalidateData({
            paths: ["/setting/user"],
            tags: ["userDetailsMap"],
          });

          const userDetailsMap = await getUserDetailsMap();
          setUpdateUserDetails(userDetailsMap);
          setOpen(false);
        } else {
          toast.error(
            "There was an error in updating data for " +
              editUserDetails?.userName +
              ". " +
              message?.text
          );
        }
      } else {
        // create new user
        const accountId = await getActiveAccountId();
        const message = await saveUser({
          userName: data.USER_NAME,
          userLogin: data.USER_LOGIN,
          password: data.confirmPassword,
          userPhone: data.USER_PHONE,
          userEmail: data.USER_EMAIL,
          userType: "Human",
          accountId: accountId,
          platformRoles: platformRoles,
          userDesignation: data?.USER_DESIGNATION,
          active: true,
          userProfileImage: "",
          userDescription: "",
          dateOfBirth: "",
        });
        if (message?.status == "success") {
          toast.success("User created for " + data.USER_NAME);
          startTransition(() => {
            router.refresh();
          });
          await revalidateData({
            paths: ["/setting/user"],
            tags: ["userDetailsMap"],
          });
          const userDetailsMap = await getUserDetailsMap();
          setUpdateUserDetails(userDetailsMap);
          setOpen(false);
        } else {
          toast.error(
            "There was an error in creating user for " +
              data.USER_NAME +
              ". " +
              message?.text
          );
        }
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-3xl w-full max-h-[85vh] flex flex-col rounded-xl p-6 space-y-4"
        onInteractOutside={(event) => {
          event.preventDefault();
        }}
      >
 <DialogHeader className="flex items-center justify-center">
  <DialogTitle className="text-center text-xl font-bold tracking-wide">
    {currentUserId ? "Edit User Details" : "User Details"}
  </DialogTitle>
</DialogHeader>




        {/* Scrollable content area */}
<div className="flex-1 overflow-y-auto px-4 space-y-6">
          {membershipLoading ? (
            <div className="flex h-full items-center justify-center p-4">
              <LoadingSpinner size={60} />
            </div>
          ) : (
            <Form {...form}>
              <form className="space-y-6">
                {/* Main fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    formControl={form.control}
                    name={"USER_LOGIN"}
                    label={"User Login *"}
                    placeholder={"Enter User Login"}
                  />
                  <FormInput
                    formControl={form.control}
                    name={"USER_NAME"}
                    label={"User Name *"}
                    placeholder={"Enter User Name"}
                  />
                  <FormInput
                    formControl={form.control}
                    name={"USER_EMAIL"}
                    label={"User Email *"}
                    placeholder={"Enter User Email"}
                  />
                  <FormInput
                    formControl={form.control}
                    name={"USER_DESIGNATION"}
                    label={"User Designation *"}
                    placeholder={"Enter User Designation"}
                  />
                  <FormInput
                    formControl={form.control}
                    name={"USER_PHONE"}
                    label={"User Phone *"}
                    placeholder={"Enter User Phone"}
                  />

                  <FormInput
  type="date"
  formControl={form.control}
  name="DATE_OF_BIRTH"
  label="Date of Birth"
  placeholder="Select date"
/>

<FormInput
  formControl={form.control}
  name="USER_DESCRIPTION"
  label="User Description"
  placeholder="Enter user description"
/>


                  {/* Roles */}
                  <div className="space-y-2 col-span-full">
                    <Label className="block text-sm font-medium">
                      Select Roles For User *
                    </Label>
                    <MultiCombobox
                      placeholder="Select Roles"
                      items={platformRoleList.map((role) => ({
                        value: role.roleId,
                        label: role.roleName,
                      }))}
                        value={platformRoles}  
                      onValueChange={handlePlatformRolesChange}
                    />
                  </div>
                </div>

                {/* Password section */}
                <div className="grid grid-cols-1 md:grid-cols-[2fr_auto_auto] gap-3 items-end">
                  <FormInput
                    type={showPassword ? "text" : "password"}
                    formControl={form.control}
                    name={"USER_PASSWORD"}
                    label={"User Password *"}
                    placeholder={"Enter Password"}
                    formDescription="* Please keep password blank if you would like to preserve old password."
                    extraFormComponent={(value) => (
                      <PasswordStrengthMeter value={value || ""} />
                    )}
                    autoComplete="new-password"
                  />
                  <Button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="md:mb-2"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <Eye /> : <EyeOff />}
                  </Button>
                  <Button
                    type="button"
                    onClick={setRandomPasswordForUser}
                    className="md:mb-2"
                    aria-label="Generate random password"
                  >
                    <KeyRound />
                  </Button>
                </div>

                <FormInput
                  type={showPassword ? "text" : "password"}
                  formControl={form.control}
                  name={"confirmPassword"}
                  label={"Confirm Password *"}
                  placeholder={"Enter Confirm Password"}
                  autoComplete="new-password"
                />
              </form>
            </Form>
          )}
        </div>

        {/* Fixed footer with Save/Update button */}
        <DialogFooter className="flex justify-end pt-2 border-t border-border">
          <TextButton
            className="mt-2"
            onClick={form.handleSubmit(saveUserInfo)}
          >
            {currentUserId ? "Update" : "Save"}
          </TextButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
