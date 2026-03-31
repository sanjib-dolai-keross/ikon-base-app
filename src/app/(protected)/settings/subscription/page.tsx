'use client'

import { DataTableCustomised } from '@/ikon/components/data-table-customised';
import { getActiveAccountId } from '@/ikon/utils/actions/account';
import { revalidateData } from '@/ikon/utils/actions/common/revalidate';
import { approvalFromClientAdminForSubscription, approvalFromPlatformOwner, getAllPendingRequestsForClientAdmin, getAllPendingRequestsForPlatformOwner, rejectRequestByClientAdmin, rejectRequestByPlatformOwner } from '@/ikon/utils/api/softwareRequest';
import { getAllUsersForAccount } from '@/ikon/utils/api/userService';
import { DataTable, LoadingSpinner, ToggleGroup, ToggleGroupItem } from 'ikoncomponents'
import { Ban, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState, useTransition } from 'react'
import { toast } from "sonner";

export default function Subscription() {

    type UserType = "ClientAdmin" | "PlatformOwner";
    const [activeUserType, setActiveUserType] = useState<UserType>("ClientAdmin");
    const [requestData, setRequestData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [userIdUserDetailsMap, setUserIdUserDetailsMap] = useState({});

    const router = useRouter();

    const getSubcriptionRequestData = async () => {
        setIsLoading(true);
        const accountId = await getActiveAccountId();
        const res = await getAllUsersForAccount(accountId);
        setUserIdUserDetailsMap(res);
        if (activeUserType == "ClientAdmin") {
            const allPendingRequestsForClientAdmin =
                await getAllPendingRequestsForClientAdmin();
            if (allPendingRequestsForClientAdmin.status == "success") {
                setRequestData(allPendingRequestsForClientAdmin.text);
            } else {
                setRequestData([]);
            }
        } else {
            const allPendingRequestsForPlatformOwner =
                await getAllPendingRequestsForPlatformOwner();
            if (allPendingRequestsForPlatformOwner.status == "success") {
                setRequestData(allPendingRequestsForPlatformOwner.text);
            } else {
                setRequestData([]);
            }
        }
        setIsLoading(false);
    };
    useEffect(() => {
        const getInnitialTableData = async () => {
            await getSubcriptionRequestData();
        };
        getInnitialTableData();
    }, [activeUserType]);

    const approveSubscriptionRequest = async (requestId: string) => {
        let message = {};
        if (activeUserType == "ClientAdmin") {
            message = await approvalFromClientAdminForSubscription(requestId);
        } else if (activeUserType == "PlatformOwner") {
            message = await approvalFromPlatformOwner(requestId);
        }
        if (message?.status == "success") {
            toast.success("Approved Request");
            startTransition(() => {
                router.refresh();
            });
            await revalidateData({
                paths: ["/setting/subscription"],
                tags: [
                    "allPendingRequestsForPlatformOwner",
                    "allPendingRequestsForClientAdmin",
                ],
            });
            await getSubcriptionRequestData();
        } else {
            toast.error("There was an error in approving the request");
        }
    };
    const rejectSubscriptionRequest = async (requestId: string) => {
        let message = {};
        if (activeUserType == "ClientAdmin") {
            message = await rejectRequestByClientAdmin(requestId);
        } else if (activeUserType == "PlatformOwner") {
            message = await rejectRequestByPlatformOwner(requestId);
        }

        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
            await revalidateData({
                paths: ["/setting/subscription"],
                tags: [
                    "allPendingRequestsForPlatformOwner",
                    "allPendingRequestsForClientAdmin",
                ],
            });
            await getSubcriptionRequestData();
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };

    const approveTrailRequest = async (requestId: string) => {
        let message = {};
        if (activeUserType == "ClientAdmin") {
            message = await approvalFromClientAdminForTrail(requestId);
        } else if (activeUserType == "PlatformOwner") {
            message = await approvalFromClientAdminForTrail(requestId);
        }
        if (message?.status == "success") {
            toast.success("Approved Request");
            startTransition(() => {
                router.refresh();
            });
            await revalidateData({
                paths: ["/setting/subscription"],
                tags: [
                    "allPendingRequestsForPlatformOwner",
                    "allPendingRequestsForClientAdmin",
                ],
            });
            await getSubcriptionRequestData();
        } else {
            toast.error("There was an error in approving the request");
        }
    };
    const rejectTrailRequest = async (requestId: string) => {
        let message = {};
        if (activeUserType == "ClientAdmin") {
            message = await approvalFromClientAdminForTrail(requestId);
        } else if (activeUserType == "PlatformOwner") {
            message = await approvalFromClientAdminForTrail(requestId);
        }

        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
            await revalidateData({
                paths: ["/setting/subscription"],
                tags: [
                    "allPendingRequestsForPlatformOwner",
                    "allPendingRequestsForClientAdmin",
                ],
            });
            await getSubcriptionRequestData();
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };
    const columns = [
        {
            accessorKey: "requestedBy",
            header: () => <div style={{ textAlign: "center" }}>Requested By</div>,
            cell: ({ row }) => {
                const userId = row.original?.requestedBy;
                const userName = userIdUserDetailsMap?.[userId]?.userName || "n/a";
                return <span>{userName}</span>;
            },
        },
        {
            accessorKey: "requestedOn",
            header: () => <div style={{ textAlign: "center" }}>Requested On </div>,
            cell: ({ row }) => {
                const formattedDate =
                    (row?.original?.requestedOn &&
                        format(row.original.requestedOn, VIEW_DATE_TIME_FORMAT)) ||
                    "n/a";
                return <span>{formattedDate}</span>;
            },
        },
        {
            accessorKey: "accountId",
            header: () => <div style={{ textAlign: "center" }}>Account Name</div>,
            cell: ({ row }) => <span>{row.original?.accountId || "n/a"}</span>,
        },
        {
            accessorKey: "softwareId",
            header: () => <div style={{ textAlign: "center" }}>Software Name</div>,
            cell: ({ row }) => <span>{row.original?.softwareId || "n/a"}</span>,
        },
        {
            accessorKey: "requestType",
            header: () => <div style={{ textAlign: "center" }}>Request Type</div>,
            cell: ({ row }) => <span>{row.original?.requestType || "n/a"}</span>,
        },
    ];

    const extraParams: any = {
        pagination: true,
        paginationBar: true,
        rowsPerPage: true,
        numberOfRows: true,
        pageSize: 10,
        pageIndex: 0,
        pageSizeArray: [10, 20, 30, 40, 50, 100],
        searching: true,
        filtering: true,
        grouping: false,
        actionMenu: {
            items: [
                {
                    label: "Approve",
                    onClick: (rowData: Record<string, string>) => {
                        approveSubscriptionRequest(rowData?.requestId || "");
                    },
                    icon: CheckCircle,
                },
                {
                    label: "Approve",
                    onClick: (rowData: Record<string, string>) => {
                        approveTrailRequest(rowData?.requestId || "");
                    },
                    icon: CheckCircle,
                    visibility: (row) => row.requestType == "Trial",
                },
                {
                    label: "Reject",
                    onClick: (rowData: Record<string, string>) => {
                        rejectSubscriptionRequest(rowData?.requestId || "");
                    },
                    icon: Ban,
                },
            ],
        },
        extraTools: [
            <ToggleGroup
                key={'user-toggle'}
                type="single"
                variant="outline"
                value={"" + activeUserType}
                onValueChange={(value: UserType) => {
                    setActiveUserType(value);
                }}
            >
                <ToggleGroupItem className="rounded-e-none" value="ClientAdmin">
                    Client Admin
                </ToggleGroupItem>
                <ToggleGroupItem
                    className="rounded-s-none border-s-0"
                    value="PlatformOwner"
                >
                    Platform Owner
                </ToggleGroupItem>
            </ToggleGroup>,
            <></>,
        ],

        // extraTools: [<CreateNewDatasetButtonWithModal />],
    };

    return (
<div className="py-4 space-y-4 w-full h-[calc(100vh-100px)] flex flex-col">
            <h1>Manage your app subscriptions here</h1>
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <DataTableCustomised
                    columns={columns}
                    data={requestData}
                    extraParams={extraParams}
                />
            )}
        </div>
    )
}
