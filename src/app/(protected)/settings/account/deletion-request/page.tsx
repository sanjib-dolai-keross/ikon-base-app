import { WorkInProgress } from 'ikoncomponents'
import React from 'react'

export default function AccountDeletionRequest() {
    return (
        <div className='py-4 space-y-4 w-full h-full'>
            <WorkInProgress />
        </div>
    )
}

// "use client";
// import React, { useEffect, useState, useTransition } from "react";
// import { DataTable } from "@/ikon/components/data-table";
// import { DTColumnsProps } from "@/ikon/components/data-table/type";
// import {
//   getAllPendingRequestsForClientAdmin,
//   getAllPendingRequestsForSoftwareManager,
//   rejectRequestByClientAdmin,
// } from "@/ikon/utils/api/softwareRequest";
// import { VIEW_DATE_TIME_FORMAT } from "@/ikon/utils/config/const";
// import { format } from "date-fns";
// import { ToggleGroup, ToggleGroupItem } from "@/shadcn/ui/toggle-group";
//  import Loading from "@/app/(protected)/(base-app)/setting/loading";
// import { Ban, CheckCircle, Pencil } from "lucide-react";
// import { toast } from "sonner";
// import { useRouter } from "next/navigation";
// import { revalidateData } from "@/ikon/utils/actions/common/revalidate";
// import Header from "@/ikon/components/header";

// const DummyAccountDeletionData = [
//   {
//     requestId: "e8ac2b23-a836-4fa6-b087-d1699b94631c",
//     accountId: "b3b87785-6159-469d-9021-b08d6367336a",
//     accountName: "Accenture Private Limited",
//     requestedBy: "ec16cd26-66bd-4d51-9cb3-4c08e2318752",
//     userName: "Test User",
//     requestedOn: "13-Dec-2024",
//     status: "PENDING",
//     reason: "Testing",
//   },
//   {
//     requestId: "e8ac2b23-a836-4fa6-b087-d1699b94631c",
//     accountId: "b3b87785-6159-469d-9021-b08d6367336a",
//     accountName: "Accenture Private Limited",
//     requestedBy: "ec16cd26-66bd-4d51-9cb3-4c08e2318752",
//     userName: "Test User",
//     requestedOn: "13-Dec-2024",
//     status: "APPROVED",
//     reason: "Testing",
//   },
// ];
// export default function AccountDeletionRequest() {
//   const [requestData, setRequestData] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isPending, startTransition] = useTransition();
//   const router = useRouter();

//   const getDeletionRequestData = async () => {
//     setIsLoading(true);

//     setIsLoading(false);
//   };
//   useEffect(() => {
//     const getInnitialTableData = async () => {
//       await getDeletionRequestData();
//     };
//     getInnitialTableData();
//   });

//   const approveDeletionRequest = async (requestId: string) => {
//     // await revalidateData({
//     //   paths: ["/setting/subscription"],
//     //   tags: [
//     //     "allPendingRequestsForSoftwareManager",
//     //     "allPendingRequestsForClientAdmin",
//     //   ],
//     // });
//     // await getSubcriptionRequestData();
//     // const message= await rejectRequestByClientAdmin(requestId);
//   };
//   const rejectDeletionRequest = async (requestId: string) => {
//     const message = await rejectRequestByClientAdmin(requestId);
//     if (message?.status == "success") {
//       console.log(message.text);
//       toast.success("Rejected Request");
//       startTransition(() => {
//         router.refresh();
//       });
//       await revalidateData({
//         paths: ["/setting/account"],
//         tags: [
//           "allPendingRequestsForSoftwareManager",
//           "allPendingRequestsForClientAdmin",
//         ],
//       });
//       // await getSubcriptionRequestData();
//     } else {
//       toast.error("There was an error in rejecting the request");
//     }
//   };
//   const columns = [
//     {
//       accessorKey: "accountId",
//       header: () => <div style={{ textAlign: "center" }}>Account</div>,
//       cell: ({ row }) => <span>{row.original?.accountName || "n/a"}</span>,
//     },
//     {
//       accessorKey: "userName",
//       header: () => <div style={{ textAlign: "center" }}>Requested By </div>,
//       cell: ({ row }) => <span>{row.original?.userName || "n/a"}</span>,
//     },
//     {
//       accessorKey: "requestedOn",
//       header: () => <div style={{ textAlign: "center" }}>Requested On </div>,
//       cell: ({ row }) => {
//         const formattedDate =
//           (row?.original?.requestedOn &&
//             format(row.original.requestedOn, VIEW_DATE_TIME_FORMAT)) ||
//           "n/a";
//         return <span>{formattedDate}</span>;
//       },
//     },
//     {
//       accessorKey: "Status",
//       header: () => <div style={{ textAlign: "center" }}>Status</div>,
//       cell: ({ row }) => <span>{row.original?.status || "n/a"}</span>,
//     },
//   ];
//   console.log("columns");
//   console.log(columns);

//   const extraParams: any = {
//     searching: true,
//     filtering: true,
//     grouping: true,
//     actionMenu: {
//       items: [
//         {
//           label: "Approve",
//           onClick: (rowData: Record<string, string>) => {
//             approveDeletionRequest(rowData?.requestId || "");
//           },
//           icon: CheckCircle,
//         },
//         {
//           label: "Reject",
//           onClick: (rowData: Record<string, string>) => {
//             rejectDeletionRequest(rowData?.requestId || "");
//           },
//           icon: Ban,
//         },

//         // {
//         //   label: viewActiveUsers ? "Deactivate Users" : "Activate Users",
//         //   onClick: (rowData: Record<string, string>) => {
//         //     console.log(rowData);
//         //     if (viewActiveUsers) {
//         //       setDeactiveUserId(rowData);
//         //     } else {
//         //       serActiveUserId(rowData);
//         //     }
//         //   },
//         // },
//       ],
//     },
//     // extraTools: [<></>],

//     // extraTools: [<CreateNewDatasetButtonWithModal />],
//   };
//   return (
//     <>
//       <div className="p-2">
//         <div className="text-xl font-semibold">Manage Account Deletion</div>
//         <div>Account Deletion Request</div>
//       </div>
//       {isLoading ? (
//         <Loading />
//       ) : (
//         <DataTable
//           columns={columns}
//           data={DummyAccountDeletionData}
//           extraParams={extraParams}
//         />
//       )}
//     </>
//   );
// }
