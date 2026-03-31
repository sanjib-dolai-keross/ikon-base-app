"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { CreateUserSchema, EditUserSchema, UserDetailsForm } from "./schema";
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
  FormField,
  FormInput,
  IconTextButton,
  Label,
  LoadingSpinner,
  MultiCombobox,
  PasswordStrengthMeter,
  TextButton,
} from "ikoncomponents";
import { Eye, EyeOff, KeyRound, Save } from "lucide-react";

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
  // const [platformRoles, setPlatformRoles] = useState<string[]>([]);

  const isEdit = Boolean(currentUserId);

const form = useForm({
  resolver: zodResolver(isEdit ? EditUserSchema : CreateUserSchema),
  defaultValues: {
    USER_NAME: "",
    USER_EMAIL: "",
    USER_LOGIN: "",
    USER_PHONE: "",
    USER_DESIGNATION: "",
    USER_PASSWORD: "",
    confirmPassword: "",
    platformRoles: [],
  },
});


  const { getValues } = form;

  useEffect(() => {
    console.log("FULL EDIT USER DETAILS RESPONSE:", editUserDetails);
    console.log(
      "ROLES RECEIVED FROM BACKEND:",
      editUserDetails?.platformRoleIds
    );
    if (!open) return;

    if (editUserDetails) {
      form.reset({
              mode: "edit",

        USER_NAME: editUserDetails?.userName || "",
        USER_EMAIL: editUserDetails?.userEmail || "",
        USER_LOGIN: editUserDetails?.userLogin || "",
        USER_PHONE: editUserDetails?.userPhone || "",
        USER_DESIGNATION: editUserDetails?.userDesignation || "",
        USER_PASSWORD: "",
        confirmPassword: "",
        DATE_OF_BIRTH: editUserDetails?.dateOfBirth
          ? editUserDetails.dateOfBirth.split("T")[0]
          : "",
        USER_DESCRIPTION: editUserDetails?.userDescription || "",
        platformRoles: editUserDetails?.platformRoleIds ?? [],
      });
    } else {
      // CREATE USER
      form.reset({

        USER_NAME: "",
        USER_EMAIL: "",
        USER_LOGIN: "",
        USER_PHONE: "",
        USER_DESIGNATION: "",
        USER_PASSWORD: "",
        confirmPassword: "",
        platformRoles: [],
      });
    }

    //setPlatformRoles(editUserDetails?.platformRoleIds || []);
    // Set userId
    setCurrentUserId(editUserDetails?.userId || "");

    //  FIX: Pre-fill roles when editing
    //   if (editUserDetails?.platformRoleIds?.length) {
    //     const normalizedRoles = editUserDetails.platformRoleIds
    //       .map((role: any) => {
    //         if (typeof role === "string") return role; // already roleId
    //         if (role.roleId) return role.roleId; // object → roleId
    //         return null;
    //       })
    //       .filter(Boolean);

    //     setPlatformRoles(normalizedRoles);
    //   } else {
    //     setPlatformRoles([]);
    //   }
  }, [open, editUserDetails, form]);

  function setRandomPasswordForUser() {
    const length = 20;
    const charset =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const specialChars = "@#$";

    let password = specialChars.charAt(
      Math.floor(Math.random() * specialChars.length)
    );

    for (let i = 1; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    password =
      charset.charAt(Math.floor(Math.random() * charset.length)) +
      password
        .split("")
        .sort(() => 0.5 - Math.random())
        .join("");

    //  ONLY update password fields
    form.setValue("USER_PASSWORD", password, { shouldDirty: true, shouldValidate: true });
    form.setValue("confirmPassword", password, { shouldDirty: true, shouldValidate: true });

    setRandomPassword(password);
  }

  // const handlePlatformRolesChange = (value: string[]) => {
  //   setPlatformRoles(value);
  // };
  // console.log("UI platformRoles state:", platformRoles);

  async function saveUserInfo(data: z.infer<typeof UserDetailsForm>) {
    try {
      if (currentUserId.length > 0) {
        // edit existing user
        const message = await editUser(currentUserId, {
          userName: data.USER_NAME,
          userPhone: data.USER_PHONE,
          userEmail: data.USER_EMAIL,

          userDescription: data?.USER_DESCRIPTION || "",
          userDesignation: data?.USER_DESIGNATION || "",
          dateOfBirth: data?.DATE_OF_BIRTH || null,

          userProfileImage: "",

          platformRoles: data.platformRoles,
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
          password: data.USER_PASSWORD,
          userPhone: data.USER_PHONE,
          userEmail: data.USER_EMAIL,
          userType: "Human",
          accountId: accountId,
          platformRoles: data.platformRoles,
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
useEffect(() => {
  console.log("FORM ERRORS:", form.formState.errors);
}, [form.formState.errors]);


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-3xl w-full max-h-[85vh] flex flex-col rounded-xl p-6 space-y-4 bg-background"
        onInteractOutside={(event) => {
          event.preventDefault();
        }}
      >
        <DialogHeader className="text-center pt-3">
          <DialogTitle className="text-center">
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

                  {/* <FormInput
                    type="date"
                    formControl={form.control}
                    name="DATE_OF_BIRTH"
                    label="Date of Birth"
                    placeholder="Select date"
                  /> */}

                  {/* <FormInput
                    formControl={form.control}
                    name="USER_DESCRIPTION"
                    label="User Description"
                    placeholder="Enter user description"
                  /> */}

                  {/* Roles */}
                  <div className="space-y-2 col-span-full">
                    <Label className="block text-sm font-medium">
                      Select Roles For User *
                    </Label>

                    <FormField
                      control={form.control}
                      name="platformRoles"
                      rules={{
                        validate: (value) =>
                          (value && value.length > 0) ||
                          "Please select at least one role",
                      }}
                      render={({ field }) => (
                        <>
                          <MultiCombobox
                            key={currentUserId || "create"}
                            placeholder="Select Roles"
                            defaultValue={field.value ?? []}
                            items={platformRoleList.map((role) => ({
                              value: role.roleId,
                              label: role.roleName,
                            }))}
                            onValueChange={field.onChange}
                          />

                          {/* Error message */}
                          {form.formState.errors.platformRoles && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.platformRoles.message}
                            </p>
                          )}
                        </>
                      )}
                    />
                  </div>
                </div>

                {/* Password section */}
                {/* PASSWORD INPUT WITH ICONS INSIDE */}
                {!currentUserId && (
                  <>
                    {/* Password field */}
                    <div className="relative w-full">
                      <FormInput
                        type={showPassword ? "text" : "password"}
                        formControl={form.control}
                        name="USER_PASSWORD"
                        label="User Password *"
                        placeholder="Enter Password"
                        extraFormComponent={(value) => (
                          <PasswordStrengthMeter value={value || ""} />
                        )}
                        autoComplete="new-password"
                        className="pr-20"
                      />

                      {/* Show / Hide */}
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute top-9 right-10 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>

                      {/* Generate */}
                      <button
                        type="button"
                        onClick={setRandomPasswordForUser}
                        className="absolute top-9 right-3 text-muted-foreground hover:text-foreground"
                      >
                        <KeyRound className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Confirm password */}
                    <FormInput
                      type={showPassword ? "text" : "password"}
                      formControl={form.control}
                      name="confirmPassword"
                      label="Confirm Password *"
                      placeholder="Enter Confirm Password"
                      autoComplete="new-password"
                    />
                  </>
                )}
              </form>
            </Form>
          )}
        </div>

        {/* Fixed footer with Save/Update button */}
        <DialogFooter className="flex justify-end pt-4 px-2 border-t border-border">
          <IconTextButton onClick={form.handleSubmit(saveUserInfo)}>
            {currentUserId ? (
              <>
                <Save /> Update
              </>
            ) : (
              <>
                <Save /> Save
              </>
            )}
          </IconTextButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
