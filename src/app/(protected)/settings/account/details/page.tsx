"use client";

import { DataTableCustomised } from "@/ikon/components/data-table-customised";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { isUserInGroups } from "@/ikon/utils/actions/common/accessControl";
import { createNewWorkspace } from "@/ikon/utils/api/accountService";
import { getAvailableSoftwaresForAccount } from "@/ikon/utils/api/softwareService";
import { getAllUsersForAccount } from "@/ikon/utils/api/userService";

import {

  DataTable,
  IconButtonWithTooltip,
  Input,
  Label,
  LoadingSpinner,
  useDialog,
  WorkInProgress,
} from "ikoncomponents";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { de } from "zod/locales";

const DummyAccountDetailsData = [
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "42468f2b-a1fa-4cdc-b623-c468eca80717",
    softwareName: "Ikon Chat",
    userId: "210e5e3a-d29a-4ce4-8178-0b8699541e9a",
    userName: "Subscription Test User",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "42468f2b-a1fa-4cdc-b623-c468eca80717",
    softwareName: "Ikon Chat",
    userId: "98b220f2-1769-41fe-a70c-e8817ea5ce0b",
    userName: "test 1",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "42468f2b-a1fa-4cdc-b623-c468eca80717",
    softwareName: "Ikon Chat",
    userId: "af0e4455-693e-46a1-8466-ef57103a97ce",
    userName: "Test User Anushri Dutta",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "42468f2b-a1fa-4cdc-b623-c468eca80717",
    softwareName: "Ikon Chat",
    userId: "b4ba503d-9ba5-4278-86d4-bb69e14d9234",
    userName: "Test by Ankush",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "42468f2b-a1fa-4cdc-b623-c468eca80717",
    softwareName: "Ikon Chat",
    userId: "ba12d342-57cc-463d-b4e6-d281adbb7024",
    userName: "Client admin",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "42468f2b-a1fa-4cdc-b623-c468eca80717",
    softwareName: "Ikon Chat",
    userId: "bcc24e33-1fac-4f39-a1da-a922e0ae6a99",
    userName: "Javed Mondal",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "8c950145-d97c-4c13-afa8-bb7b32da0cc8",
    softwareName: "test app 3",
    userId: "c4d042cc-d949-4919-b6ea-ff09c7cae3a9",
    userName: "Super Tester",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "8c950145-d97c-4c13-afa8-bb7b32da0cc8",
    softwareName: "test app 3",
    userId: "c8674500-1647-4b9c-a81c-c784a2d715a6",
    userName: "SRSTR UYT",
  },
  {
    accountId: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    accountName: "Keross",
    softwareId: "8c950145-d97c-4c13-afa8-bb7b32da0cc8",
    softwareName: "test app 3",
    userId: "d274b2cc-2a1e-45ee-b76f-90e4aa6d2afd",
    userName: "Anushri Dutta",
  },
  // Add more entries as needed...
];

const DummyAccountDetailsDataTableGroupHeader = [];

// export default function AccountDetails() {
//   const [requestData, setRequestData] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isPending, startTransition] = useTransition();
//   const [isUserHavingAccess, setisUserHavingAccess] = useState(false);
//   const [userData, setuserData] = useState({});
//   const [tableData, setTableData] = useState(
//     DummyAccountDetailsDataTableGroupHeader
//   );
//   const { openDialog } = useDialog();
//   const router = useRouter();
//   let currentAccountId = "";

//   const getAccountRelatedData = async () => {
//     console.log("Fetching account related data");
//     setIsLoading(true);
//     const currAccountId = await getActiveAccountId();
//     const res = await getAllUsersForAccount(currAccountId);

//     console.log("Users for account: ", res);
//     if (res) {
//       setuserData(res);
//     }

//     const res2 = await getAvailableSoftwaresForAccount();
//     if (res2.status == "success") {
//       setTableData(res2.text);
//     }

//     setIsLoading(false);
//   };
//   useEffect(() => {
//     const getInnitialTableData = async () => {
//       currentAccountId = await getActiveAccountId();
//       await getAccountRelatedData();
//       const accesisible = await isUserInGroups(["DEVELOPER", "ADMIN"]);
//       setisUserHavingAccess(accesisible);
//     };
//     getInnitialTableData();
//   }, []);

//   const handleWorkspaceCreation = async () => {
//     openDialog({
//       title: "",
//       // icon:List,
//       description: (
//         <span className="block w-full px-4 pt-2 text-center">
//           <Label htmlFor="workSpaceName" className="text-center block">
//             Enter Workspace name
//           </Label>

//           <Input
//             id="workSpaceName"
//             type="text"
//             placeholder="Enter Workspace Name"
//             className="block w-full mt-3"
//           />
          
//         </span>
//       ),
//       confirmText: "Create",
//       cancelText: "Cancel",
//       onConfirm: () => {
//         const inputElement = document.getElementById(
//           "workSpaceName"
//         ) as HTMLInputElement;
//         const workSpaceName = inputElement?.value.trim();

//         // Inline validation
//         if (!workSpaceName) {
//           toast.error("Workspace name is required");
//           return; // stop here, do not create
//         }

//         if (workSpaceName.length < 3) {
//           toast.error("Workspace name must be at least 3 characters");
//           return;
//         }

//         onConfirmInvite(workSpaceName);
//       },
//     });
//   };

//   const onConfirmInvite = async (workSpaceName: string) => {
//     const workspaceData = {
//       workspaceName: workSpaceName,
//     };
//     const message = await createNewWorkspace(workspaceData);
//     if (message?.status == "success") {
//       toast.success("Workspace Created");
//       startTransition(() => {
//         router.refresh();
//       });
//     } else {
//       toast.error("There was an error in creating workspace");
//     }
//   };

//   const columns = [
//     {
//       accessorKey: "displayName",
//       header: () => <div style={{ textAlign: "center" }}>Software Name</div>,
//       cell: ({ row }) => <span>{row.original?.displayName || "n/a"}</span>,
//     },
//     {
//       accessorKey: "accountName",
//       header: () => <div style={{ textAlign: "center" }}>Account Name</div>,
//       cell: ({ row }) => <span>{row.original?.accountName || "n/a"}</span>,
//     },
//     {
//       accessorKey: "userName",
//       header: () => <div style={{ textAlign: "center" }}>User Name </div>,
//       cell: ({ row }) => <span>{row.original?.userName || "n/a"}</span>,
//     },
//     {
//       accessorKey: "invitedUser",
//       header: () => <div style={{ textAlign: "center" }}>Invited user</div>,
//       cell: ({ row }) => {
//         return <span>{row?.original?.invitedUser || "n/a"}</span>;
//       },
//     },
//   ];

//   const extraParams: any = {
//     searching: true,
//     filtering: true,
//     grouping: false,
//     defaultGroups: ["displayName"],
//     customInnerRendererFn: (row, columns) => {
//       return DummyAccountDetailsData.filter(
//         (item) => item.softwareId === row.original.softwareId
//       ).map((item) => ({
//         ...item,
//         invitedUser:
//           userData[item.userId] == undefined
//             ? "User Not Found"
//             : userData[item.userId].invitedUser == true
//             ? "Yes"
//             : "No",
//       }));
//     },

//     extraTools: [
//       isUserHavingAccess && (
//         <IconButtonWithTooltip
//           tooltipContent="Create New Workspace"
//           onClick={handleWorkspaceCreation}
//         >
//           <Plus />
//         </IconButtonWithTooltip>
//       ),
//     ],
//   };

//  return (
//   <div className="py-4 space-y-4 w-full h-[calc(100vh-100px)] flex flex-col">
    
//     <h1>Details of Accounts and their corresponding users</h1>

//     <div className="flex-1 overflow-hidden">
//       {isLoading ? (
//         <LoadingSpinner />
//       ) : (
//         <DataTableCustomised
//           columns={columns}
//           data={tableData}
//           extraParams={extraParams}
//         />
//       )}
//     </div>
//   </div>
// );

// }

export default function AccountDetails() {
  return (
         <div className='py-4 space-y-4 w-full h-full'>
             <WorkInProgress />
         </div>
     )
}
