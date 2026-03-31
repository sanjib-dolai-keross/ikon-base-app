"use client";

import { revalidateData } from "@/ikon/utils/actions/common/revalidate";
import { activateUser, deactivateUser } from "@/ikon/utils/api/userService";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getUserDetailsMap } from "./getUserDetailsMap";
import { DataTable, DTColumnsProps, DTExtraParamsProps, ToggleGroup, ToggleGroupItem } from "ikoncomponents";
import { CreateNewUserButton } from "./createNewUsersButton";
import UsersFormRoleModal from "./usersFormRoleModal";
import UserViewUsageFormModal from "./userViewUsageFormModal";
import { DataTableCustomised } from "@/ikon/components/data-table-customised";
import { getUserById } from "@/ikon/utils/api/userServices";


export default function UsersTable({
  usersDetails,
  membershipDetails,
}: {
  usersDetails: Record<string, any>;
  membershipDetails: Record<string, any>;
}) {
  const [activeUsers, setActiveUser] = useState<Record<string, any>[]>([]);
  const [deactiveUsers, setDeactiveUser] = useState<Record<string, any>[]>([]);
  const [viewActiveUsers, setViewActiveUsers] = useState<boolean>(true);
  const [deactiveUserId, setDeactiveUserId] = useState<Record<string, any>>({});
  const [activeUserId, serActiveUserId] = useState<Record<string, any>>({});
  const [userDetailsLoading, setUserDetailsLoading] = useState<boolean>(false);
  const [openExistingUsersForm, setOpenExistingUsersForm] =
    useState<boolean>(false);
  const [editUserDetails, setEditUserDetails] = useState<
    Record<string, string | boolean>
  >({});
  const [updateUserDetails, setUpdateUserDetails] = useState<any>(null);

  const [openViewUsageForm, setOpenViewUsageForm] =
    useState<boolean>(false);
  const [viewUsage, setViewUsage] = useState<
    Record<string, string | boolean>
  >({});

  useEffect(() => {
    setActiveUser([]);
    setDeactiveUser([]);
    if (updateUserDetails) {
      Object.values(updateUserDetails).map((userDetails) => {
        if (userDetails?.active) {
          setActiveUser((prev) => [...prev, userDetails]);
        } else {
          setDeactiveUser((prev: any) => [...prev, userDetails]);
        }
      });
    } else {
      Object.values(usersDetails).map((userDetails) => {
        if (userDetails.active) {
          setActiveUser((prev) => [...prev, userDetails]);
        } else {
          setDeactiveUser((prev) => [...prev, userDetails]);
        }
      });
    }
  }, [updateUserDetails, usersDetails]);

  useEffect(() => {
    const deactivateUsersById = async () => {
      setUserDetailsLoading(true);
      try {
        const response = await deactivateUser({
          userId: deactiveUserId.userId,
        });
        if (response.status == "success") {
          toast.success("User Deactivated Successfully");
          setActiveUser((prevActive) => {
            return prevActive.filter(
              (user) => user.userId !== deactiveUserId.userId
            );
          });

          setDeactiveUser((prevDeactive) => [...prevDeactive, deactiveUserId]);

          setDeactiveUserId({});
          await revalidateData({
            paths: ["/setting/user"],
            tags: ["userMap"],
          });

          const userDetailsMap = await getUserDetailsMap();
          setUpdateUserDetails(userDetailsMap);
        } else {
          toast.error("User Could not be deactivated ! Please try later");
        }
      } catch (error) {
        console.log("Error In Deactivating User: " + error);
      } finally {
        setUserDetailsLoading(false);
      }
    };

    const activateUsersById = async () => {
      setUserDetailsLoading(true);
      try {
        const response = await activateUser({
          userId: activeUserId.userId,
        });
        if (response.status == "success") {
          toast.success("User Activated Successfully");

          setDeactiveUser((prevDeactive) => {
            return prevDeactive.filter(
              (user) => user.userId !== activeUserId.userId
            );
          });

          setActiveUser((prevActive) => [...prevActive, activeUserId]);

          serActiveUserId({});
          await revalidateData({
            paths: ["/setting/user"],
            tags: ["userMap"],
          });

          const userDetailsMap = await getUserDetailsMap();
          setUpdateUserDetails(userDetailsMap);
        } else {
          toast.error("User Could not be activated ! Please try later");
        }
      } catch (error) {
        console.log("Error In Activating User: " + error);
      } finally {
        setUserDetailsLoading(false);
      }
    };

    if (viewActiveUsers && Object.keys(deactiveUserId).length !== 0) {
      deactivateUsersById();
    }
    if (!viewActiveUsers && Object.keys(activeUserId).length !== 0) {
      activateUsersById();
    }
  }, [deactiveUserId, activeUserId]);

  const rowsToDisplay = viewActiveUsers
    ? activeUsers.sort((a, b) => a.userName.localeCompare(b.userName))
    : deactiveUsers.sort((a, b) => a.userName.localeCompare(b.userName));

  const extraParams: DTExtraParamsProps = {
    pagination: true,
    paginationBar: true,
    rowsPerPage: true,
    numberOfRows: true,
    pageSize: 10,
    pageIndex: 0,
    pageSizeArray: [10, 20, 30, 40, 50, 100],
    actionMenu: {
      items: [
        ...(viewActiveUsers
          ? [
            {
              label: "Edit Users",
              onClick: async (rowData) => {
  try {
    setUserDetailsLoading(true);
console.log("rowData.userId", rowData.userId);
    const fullUserDetails = await getUserById(rowData.userId);

    setEditUserDetails(fullUserDetails);
    setOpenExistingUsersForm(true);
  } catch (error) {
    console.error(error);
    toast.error("Failed to load user details");
  } finally {
    setUserDetailsLoading(false);
  }
},

            },
          ]
          : []),
        {
          label: viewActiveUsers ? "Deactivate Users" : "Activate Users",
          onClick: (rowData: Record<string, string>) => {
            if (viewActiveUsers) {
              setDeactiveUserId(rowData);
            } else {
              serActiveUserId(rowData);
            }
          },
        },
        {
          label: "View Usage",
          onClick: (rowData: Record<string, string>) => {
            setViewUsage(rowData);
            setEditUserDetails(rowData);
            setOpenViewUsageForm(true);
          },
        },
      ],
    },
    extraTools: [
      <ToggleGroup
        key={'user-settings-toggle'}
        type="single"
        variant="outline"
        value={"" + viewActiveUsers}
        onValueChange={(value: string) => {
          setViewActiveUsers(value == "true");
        }}
      >
        <ToggleGroupItem className="rounded-e-none" value="true">
          Active
        </ToggleGroupItem>
        <ToggleGroupItem className="rounded-s-none border-s-0" value="false">
          Inactive
        </ToggleGroupItem>
      </ToggleGroup>,
      <>
        <CreateNewUserButton
          membershipDetails={membershipDetails}
          setUpdateUserDetails={setUpdateUserDetails}
        />
      </>,
    ],
    header: true,
    grouping: false,
  };

  const UsersColumns: DTColumnsProps<Record<string, any>>[] = [
    {
      accessorKey: "userName",
      // id: "userDetails",
      header: () => <div style={{ textAlign: "center" }}>User Name</div>,
      // accessorFn: (row) => `${row.userEmail} ${row.userName}`,
      cell: ({ row }) => {
        return (
          <div className="flex items-center space-x-4">
            <span
              className="hidden size-9 shrink-0 items-center justify-center rounded-full border border-muted-foreground bg-accent text-xs text-accent-foreground sm:flex"
              aria-hidden="true"
            >
              {row.original.userName
                ?.match(/\b([A-Za-z])/g)
                ?.join("")
                .toUpperCase()}
            </span>
            <div className="truncate">
              <p className="truncate text-sm font-medium text-foreground">
                {row.original.userName}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {row.original.userEmail}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "userLogin",
      header: () => <div style={{ textAlign: "center" }}>User Login</div>,
      cell: ({ row }) => {
        return (
          <div>
            {viewActiveUsers ? (
              <span className="inline-flex items-center gap-x-1 whitespace-nowrap rounded px-1.5 py-0.5 text-xs font-semibold ring-1 bg-emerald-50 text-emerald-800 ring-emerald-600/30 dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-emerald-400/20">
                {row.getValue("userLogin")}
              </span>
            ) : (
              <span className="inline-flex items-center gap-x-1 whitespace-nowrap rounded px-1.5 py-0.5 text-xs font-semibold ring-1 bg-red-50 text-red-800 ring-red-600/30 dark:bg-red-400/10 dark:text-red-400 dark:ring-red-400/20">
                {row.getValue("userLogin")}
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "userPhone",
      header: () => <div style={{ textAlign: "center" }}>User Phone</div>,
    },
  ];

  return (
    <>
      {openExistingUsersForm && (
        <UsersFormRoleModal
          open={openExistingUsersForm}
          setOpen={setOpenExistingUsersForm}
          editUserDetails={editUserDetails}
          membershipDetails={membershipDetails}
          setUpdateUserDetails={setUpdateUserDetails}
        />
      )}
      {openViewUsageForm && (
        <UserViewUsageFormModal
          open={openViewUsageForm}
          setOpen={setOpenViewUsageForm}
          userDetails={editUserDetails}
        />
      )}
      <DataTableCustomised
        columns={UsersColumns}
        data={rowsToDisplay}
        extraParams={extraParams}
      />
    </>
  );
}
