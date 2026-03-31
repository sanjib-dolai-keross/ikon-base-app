// "use client";

// import { DTColumnsProps } from 'ikoncomponents';
// import { Button } from 'ikoncomponents';
// import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from 'ikoncomponents';
// import React, { useEffect, useState } from 'react'
// import { AppSettingUsersTable } from './type';
// import { DataTable } from 'ikoncomponents';
// import { saveMembershipForUsers } from '@/ikon/utils/api/roleService';
// import { getAccount } from '@/ikon/utils/actions/account';
// import { LoadingSpinner } from 'ikoncomponents';
// import { FailureToast, SuccessToast } from './toasterSettingTable';
// import { GetUserMembershipForApp } from './getUserMembershipForApp';

// export default function ManageUserTable({
//   open,
//   setOpen,
//   roleId,
//   softwareId,
//   activeUserDetails,
// }: any) {
//   const [groupResponse, setGroupResponse] = useState(null);
//   const [usersResponse, setUserResponse] = useState(null);
//   const [userMemberForApp, setUserMemberForApp] = useState<string[]>([]);
//   const [checkedRows, setCheckeRows] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true); // Track loading state
//   const [isSaved, setIsSaved] = useState(false);

//   // useEffect(() => {
//   //     const fetchData = async () => {
//   //         setLoading(true); // Start loading
//   //         setUserMemberForApp([])
//   //         try {
//   //             const groupForRole = await getGroupForRole({ roleId });
//   //             setGroupResponse(groupForRole);

//   //             if (groupForRole.length > 0) {
//   //                 const { ACCOUNT_ID } = await getAccount();
//   //                 const userRoleFormMembership = await getAllUsersForRoleMembership({
//   //                     roleId: roleId,
//   //                     accountId: ACCOUNT_ID,
//   //                 });
//   //                 setUserResponse(userRoleFormMembership);
//   //             }
//   //         } catch (error) {
//   //             console.error("Error fetching data:", error);
//   //         } finally {
//   //             setLoading(false); // Stop loading after fetching is done
//   //         }
//   //     };

//   //     if (roleId) {
//   //         fetchData();
//   //     }
//   // }, [roleId]);

//   // useEffect(() => {
//   //     const userMember = usersResponse?.filter((userMember: Record<any, any>) => (
//   //         userMember.MEMBER === "member"
//   //     ))
//   //         .map((userMemberId: Record<any, any>) => (
//   //             userMemberId.USER_ID
//   //         ))
//   //     setUserMemberForApp(userMember);
//   //     setCheckeRows(userMember);
//   // }, [usersResponse]);

//   useEffect(() => {
//     const fetchDataForParticularRole = async () => {
//       setLoading(true);
//       try {
//         const membershipForParticularRole = await GetUserMembershipForApp({
//           roleId,
//         });

//         setUserMemberForApp(membershipForParticularRole);
//         setCheckeRows(membershipForParticularRole);
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (roleId) {
//       fetchDataForParticularRole();
//     }
//   }, [roleId]);

//   useEffect(() => {
//     const saveUserAppData = async () => {
//       try {
//         const { ACCOUNT_ID } = await getAccount();
//         const membershipForUsers = await saveMembershipForUsers({
//           roleId: roleId,
//           userIds: userMemberForApp,
//           softwareId: softwareId,
//           accountId: ACCOUNT_ID,
//         });

//         SuccessToast();
//       } catch (error) {
//         FailureToast();
//       }
//     };

//     if (isSaved) {
//       saveUserAppData();
//       setIsSaved(false);
//       setOpen(false);
//     }
//   }, [isSaved]);

//   const userIdofCheckedRows = (row: any) => {
//     setCheckeRows(
//       (prevCheckedRows: any) =>
//         prevCheckedRows.includes(row.original.userId)
//           ? prevCheckedRows.filter((id: any) => id !== row.original.userId) // Remove if exists
//           : [...prevCheckedRows, row.original.userId] // Add if not present
//     );
//   };

//   const onSaveChange = () => {
//     setUserMemberForApp(checkedRows);
//     setIsSaved(true);
//   };
//   const AppSettingUsersColumns: DTColumnsProps<AppSettingUsersTable>[] = [
//     // {
//     //     id: "select",
//     //     header: ({ table }) => (
//     //         <Checkbox
//     //             checked={
//     //                 table.getIsAllPageRowsSelected() ||
//     //                 (table.getIsSomePageRowsSelected() && "indeterminate")
//     //             }
//     //             onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
//     //             aria-label="Select all"
//     //         />
//     //     ),
//     //     cell: ({ row }) => {
//     //         const isSelected = checkedRows?.some(user => {
//     //             return user === row.original.userId
//     //         });
//     //         useEffect(() => {
//     //             if (isSelected) {
//     //                 row.toggleSelected(true)
//     //             }
//     //         }, [isSelected, row])
//     //         return (
//     //             <Checkbox
//     //                 checked={row.getIsSelected()}
//     //                 onCheckedChange={(value) => {
//     //                     row.toggleSelected(!!value);
//     //                     userIdofCheckedRows(row);
//     //                 }}
//     //                 aria-label="Select row"
//     //             />
//     //         )
//     //     },
//     // },
//     {
//       accessorKey: "userName",
//       header: "User Name",
//     },
//     {
//       accessorKey: "userEmail",
//       header: "User Email",
//     },
//     {
//       accessorKey: "userLogin",
//       header: "User Login",
//     },
//   ];

//   return (
//     <>
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="md:max-w-[90%] md:max-h-[90%] sm:max-w-[445px] sm:max-h-[100vh]">
//           <DialogHeader>
//             <DialogTitle className="pl-4">Manage Users</DialogTitle>
//           </DialogHeader>
//           {loading ? (
//             <div className="h-[50vh] overflow-y-auto p-4">
//               <LoadingSpinner size={60} />
//             </div>
//           ) : (
//             <div className="max-h-[80vh] overflow-y-auto p-4">
//               <DataTable
//                 columns={AppSettingUsersColumns}
//                 data={activeUserDetails}
//                 extraParams={{
//                   checkBoxColumn: true,
//                   pagination: true,
//                   paginationBar: true,
//                   rowsPerPage: true,
//                   numberOfRows: true,
//                   pageSize: 10,
//                   pageIndex: 0,
//                   pageSizeArray: [10, 20, 30, 40, 50, 100],
//                 }}
//               />
//               {/* <DataTable columns={AppSettingUsersColumns} data={activeUserDetails} /> */}
//             </div>
//           )}
//           {!loading && (
//             <DialogFooter>
//               <Button
//                 onClick={() => {
//                   onSaveChange();
//                 }}
//               >
//                 Save
//               </Button>
//             </DialogFooter>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Button,
  Input,
  LoadingSpinner,
} from "ikoncomponents";
import { useEffect, useState } from "react";

export default function ManageUsersModal({
  open,
  setOpen,
  role,
  users,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  role: any;
  users: any[];
}) {
  const [search, setSearch] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<Record<string, boolean>>(
    {}
  );

  useEffect(() => {
    if (!open) return;
    // TODO: load role-wise users and setSelectedUsers
  }, [open]);

  const filteredUsers = users.filter((u) =>
    u.userName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="
          w-screen h-screen max-w-none max-h-none
          p-0 flex flex-col bg-background
        "
      >
        {/* HEADER */}
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle className="text-xl font-semibold">
            Manage Users – {role?.ROLE_NAME}
          </DialogTitle>
        </DialogHeader>

        {/* SEARCH */}
        <div className="px-6 py-3 border-b">
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />
        </div>

        {/* TABLE */}
        <div className="flex-1 overflow-auto px-6">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 bg-background z-10">
              <tr className="text-left border-b">
                <th className="py-2 w-16"></th>
                <th>User Name</th>
                <th>User Email</th>
                <th>User Login</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.userId}
                  className="border-b hover:bg-muted"
                >
                  <td className="py-2">
                    <input
                      type="checkbox"
                      checked={!!selectedUsers[user.userId]}
                      onChange={(e) =>
                        setSelectedUsers((p) => ({
                          ...p,
                          [user.userId]: e.target.checked,
                        }))
                      }
                    />
                  </td>
                  <td>{user.userName}</td>
                  <td>{user.userEmail}</td>
                  <td>{user.userLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <DialogFooter className="px-6 py-4 border-t">
          <Button onClick={() => setOpen(false)} variant="outline">
            Cancel
          </Button>
          <Button
            onClick={() => {
              // TODO: save role-user mapping
              setOpen(false);
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
