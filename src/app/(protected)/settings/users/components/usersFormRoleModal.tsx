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
import { Button, Card, CardContent, CardHeader, CardTitle, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, Form, FormInput, Label, LoadingSpinner, MultiCombobox, PasswordStrengthMeter, TextButton } from "ikoncomponents";
import { Tabs, TabsContent, TabsList } from "ikoncomponents/dist/shadcn/tabs";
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
  const [selectedRoleForUser, setSelectedRoleForUser] = useState<
    Record<string, any>
  >({});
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
  const { watch, getValues } = form;
  useEffect(() => {
    // const getGroupMembership = async () => {
    //   setMembershipLoading(true);
    //   try {
    //     const userId = editUserDetails?.userId;
    //     if (userId) {
    //       const allRoleMembershipForUser = await RoleMembershipInfo({ userId });
    //       allRoleMembershipForUser.map((e: Record<string, string>) => {
    //         setSelectedRoleForUser((prev) => {
    //           const roleId = e?.ROLE_ID;
    //           const softwareId = e?.SOFTWARE_ID;
    //           const userSelection = prev[userId] || {};
    //           return {
    //             ...prev,
    //             [userId]: {
    //               ...userSelection,
    //               [softwareId]: [roleId],
    //             },
    //           };
    //         });
    //       });
    //     }
    //   } catch (error) {
    //     console.error("Error in fetching data from getUserGroupMembershipV2");
    //     console.log(error);
    //   } finally {
    //     setMembershipLoading(false);
    //   }
    // };
    // if (Object.keys(editUserDetails).length !== 0) {
    //   getGroupMembership();
    // }
  }, []);

  useEffect(() => {
    form.reset({
      USER_NAME: editUserDetails?.userName || getValues("USER_NAME") || "",
      USER_EMAIL: editUserDetails?.userEmail || getValues("USER_EMAIL") || "",
      USER_LOGIN: editUserDetails?.userLogin || getValues("USER_LOGIN") || "",
      USER_PHONE: editUserDetails?.userPhone || getValues("USER_PHONE") || "",
      USER_DESIGNATION:
        editUserDetails?.userDesignation || getValues("USER_DESIGNATION") || "",
      USER_PASSWORD: randomPassword || "",
      confirmPassword: randomPassword || "",
    });
    setCurrentUserId(editUserDetails?.userId || "");
  }, [editUserDetails, randomPassword]);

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
        .sort(function () {
          return 0.5 - Math.random();
        })
        .join("");
    setRandomPassword(retVal);
  }
  const handlePlatformRolesChange = (value) => { };

  async function saveUserInfo(data: z.infer<typeof UserDetailsForm>) {
    try {
      if (currentUserId.length > 0) {
        // edit existing user
        const message = await editUser({
          userId: currentUserId,
          userName: data.USER_NAME,
          password: data.confirmPassword || "",
          userPhone: data.USER_PHONE,
          userEmail: data.USER_EMAIL,
          // userThumbnail: [],
          platformRoles: platformRoles,
          userProfileImage: editUserDetails?.userProfileImage,
          dateOfBirth: editUserDetails?.dateOfBirth,
          userDesignation: data?.USER_DESIGNATION,
          userDescription: editUserDetails?.userDescription,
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
          userThumbnail: [],
          userType: "Human",
          accountId: accountId,
          platformRoles: platformRoles,
          userDesignation: data?.USER_DESIGNATION,
          // userDescription: data?.userDescription,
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
    } catch (error) { }
  }
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-[90%] max-h-[90%]"
          onInteractOutside={(event) => {
            event.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>

          {membershipLoading ? (
            <div className="md:h-[60vh] sm:h-[100vh] overflow-y-auto p-4">
              <LoadingSpinner size={60} />
            </div>
          ) : (

            <Form {...form}>
              <form>
                <div className="grid grid-cols-1 gap-3">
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
                    name={"USER_DESIGNATION"}
                    label={"User Designation"}
                    placeholder={"Enter User Designation"}
                  />
                  <FormInput
                    formControl={form.control}
                    name={"USER_PHONE"}
                    label={"User Phone"}
                    placeholder={"Enter User Phone"}
                  />
                  <div className="space-y-2 w-full">
                    <Label className="block">
                      Select Roles For User
                    </Label>

                    <div className="w-full">
                      <MultiCombobox
                        placeholder="Select Roles"
                        items={platformRoleList.map((role) => ({
                          value: role.roleId,
                          label: role.roleName,
                        }))}
                        onValueChange={(selectedIds: string[]) => {
                          setPlatformRoles(selectedIds);
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex flex-row gap-1">
                    <div className="flex-grow">
                      <FormInput
                        type={showPassword ? "text" : "password"}
                        formControl={form.control}
                        name={"USER_PASSWORD"}
                        label={"User Password"}
                        placeholder={"Enter Password"}
                        formDescription="* Please keep password blank if you would like to preserve old password."
                        extraFormComponent={(value) => (
                          <PasswordStrengthMeter value={value || ""} />
                        )}
                        autoComplete="new-password"
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={() => {
                        setShowPassword(!showPassword);
                      }}
                      className="self-center mb-3"
                    >
                      {showPassword ? <Eye /> : <EyeOff />}
                    </Button>
                    <Button
                      type="button"
                      onClick={setRandomPasswordForUser}
                      className="self-center mb-3"
                    >
                      <KeyRound />
                    </Button>
                  </div>
                  <FormInput
                    type={showPassword ? "text" : "password"}
                    formControl={form.control}
                    name={"confirmPassword"}
                    label={"Confirm Password"}
                    placeholder={"Enter Confirm Password"}
                  />
                </div>
              </form>
            </Form>

          )}
          <DialogFooter>
            <TextButton
              className="mt-3"
              onClick={form.handleSubmit(saveUserInfo)}
            >
              {currentUserId ? "Update" : "Save"}
            </TextButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
