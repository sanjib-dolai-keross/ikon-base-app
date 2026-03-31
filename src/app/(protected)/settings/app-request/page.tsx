'use client'

import { DataTableCustomised } from '@/ikon/components/data-table-customised';
import { getActiveAccountId } from '@/ikon/utils/actions/account';
import { isPlatformAccount, isUserInGroups } from '@/ikon/utils/actions/common/accessControl';
import { approveSoftwareRequestByClientAdmin, approveSoftwareRequestByPlatformOwner, getAllPendingAppRequestsForClientAdmin, getAllPendingAppRequestsForPlatformOwner, rejectSoftwareRequestByClientAdmin, rejectSoftwareRequestByPlatformOwner } from '@/ikon/utils/api/softwareService';
import { getAllUsersForAccount } from '@/ikon/utils/api/userService';
import { DataTable, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, IconTextButton, Input, Label, LoadingSpinner } from 'ikoncomponents';
import { Ban, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState, useTransition } from 'react'
import { toast } from "sonner";

export default function AppRequest() {

    const [requestData, setRequestData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [userIdUserDetailsMap, setUserIdUserDetailsMap] = useState({});
    const [repoName, setRepoName] = useState("");
    const [displayName, setDisplayName] = useState("");
    const [currentlySelectedRequestMap, setCurrentlySelectedRequestMap] =
        useState({ requestId: "", status: "" });
    const [isSoftwareRequestInfoModalOpen, setIsSoftwareRequestInfoModalOpen] =
        useState(false);
    const [isClientAdmin, setisClientAdmin] = useState(false);
    const [isCurentPlatformAccount, setIsCurentPlatformAccount] = useState(false);
    const router = useRouter();

    const getSubcriptionRequestData = async () => {
        setIsLoading(true);
        const resisClientAdmin = await isUserInGroups(["CLIENTADMIN"]);
        setisClientAdmin(resisClientAdmin);

        const isPlatform = await isPlatformAccount();
        setIsCurentPlatformAccount(isPlatform);

        const accountId = await getActiveAccountId();
        const res = await getAllUsersForAccount(accountId);
        setUserIdUserDetailsMap(res);

        if (resisClientAdmin) {
            if (isPlatform) {
                const resPending = await getAllPendingAppRequestsForPlatformOwner();
                const resPendingCA = await getAllPendingAppRequestsForClientAdmin();

                const platformData =
                    resPending.status === "success" ? resPending.text : [];
                const clientAdminData =
                    resPendingCA.status === "success" ? resPendingCA.text : [];

                // Merge the two arrays
                const mergedData = [...platformData, ...clientAdminData];

                setRequestData(mergedData);
            } else {
                const resPending = await getAllPendingAppRequestsForClientAdmin();
                if (resPending.status == "success") {
                    setRequestData(resPending.text);
                }
            }
        }

        setIsLoading(false);
    };
    useEffect(() => {
        const getInnitialTableData = async () => {
            await getSubcriptionRequestData();
        };
        getInnitialTableData();
    }, []);

    const handleApproveBtnClick = (requestId: string, status: string) => {
        if (status == "PLATFORM_OWNER_APPROVAL_PENDING") {
            setCurrentlySelectedRequestMap({ requestId: requestId, status: status });
            setIsSoftwareRequestInfoModalOpen(true);
        } else {
            setCurrentlySelectedRequestMap({ requestId: requestId, status: status });

            approveSoftwareRequestWrapper({ requestId: requestId, status: status });
        }
    };

    const approveSoftwareRequestWrapper = async (selectedReqData) => {
        let message = {};
        if (isSoftwareRequestInfoModalOpen) {
            message = await approveSoftwareRequestByPlatformOwner(
                currentlySelectedRequestMap.requestId,
                repoName,
                displayName
            );
        } else {
            if (selectedReqData?.status == "PLATFORM_OWNER_APPROVAL_PENDING") {
                message = await approveSoftwareRequestByPlatformOwner(
                    selectedReqData.requestId,
                    repoName,
                    displayName
                );
            } else {
                message = await approveSoftwareRequestByClientAdmin(
                    selectedReqData.requestId
                );
            }
        }

        if (message?.status == "success") {
            toast.success("Approved Request");
            setIsSoftwareRequestInfoModalOpen(false);
            if (isClientAdmin) {
                if (isCurentPlatformAccount) {
                    const resPending = await getAllPendingAppRequestsForPlatformOwner();
                    const resPendingCA = await getAllPendingAppRequestsForClientAdmin();

                    const platformData =
                        resPending.status === "success" ? resPending.text : [];
                    const clientAdminData =
                        resPendingCA.status === "success" ? resPendingCA.text : [];

                    // Merge the two arrays
                    const mergedData = [...platformData, ...clientAdminData];

                    setRequestData(mergedData);
                } else {
                    const resPending = await getAllPendingAppRequestsForClientAdmin();
                    if (resPending.status == "success") {
                        setRequestData(resPending.text);
                    }
                }
            }

            startTransition(() => {
                router.refresh();
            });
        } else {
            toast.error("There was an error in approving the request");
        }
    };
    const rejectSoftwareRequest = async (requestId: string) => {
        let message = {};
        if (isClientAdmin && isCurentPlatformAccount) {
            message = await rejectSoftwareRequestByPlatformOwner(requestId);
        } else {
            message = await rejectSoftwareRequestByClientAdmin(requestId);
        }

        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };
    const columns = [
        {
            accessorKey: "requestedBy",
            header: () => <div style={{ textAlign: "center" }}>Requested By</div>,
            cell: ({ row }) => {
                const requestedByUserId = row.original?.requestedByUserId;
                const userName =
                    userIdUserDetailsMap?.[requestedByUserId]?.userName || "n/a";
                return <span>{userName}</span>;
            },
        },
        // {
        //   accessorKey: "requestedOn",
        //   header: () => <div style={{ textAlign: "center" }}>Requested On </div>,
        //   cell: ({ row }) => {
        //     const formattedDate =
        //       (row?.original?.requestedOn &&
        //         format(row.original.requestedOn, VIEW_DATE_TIME_FORMAT)) ||
        //       "n/a";
        //     return <span>{formattedDate}</span>;
        //   },
        // },
        {
            accessorKey: "accountId",
            header: () => <div style={{ textAlign: "center" }}>Account Name</div>,
            cell: ({ row }) => (
                <span>{row.original?.requestedByAccountId || "n/a"}</span>
            ),
        },
        {
            accessorKey: "softwareName",
            header: () => <div style={{ textAlign: "center" }}>Software Name</div>,
            cell: ({ row }) => <span>{row.original?.softwareName || "n/a"}</span>,
        },
        {
            accessorKey: "requestStatus",
            header: () => <div style={{ textAlign: "center" }}>Request Status</div>,
            cell: ({ row }) => <span>{row.original?.requestStatus || "n/a"}</span>,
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
                        handleApproveBtnClick(
                            rowData?.requestId || "",
                            rowData?.requestStatus
                        );
                    },
                    icon: CheckCircle,
                    visibility: (rowData) => {
                        if (isClientAdmin && isCurentPlatformAccount) {
                            return (
                                rowData.requestStatus === "PLATFORM_OWNER_APPROVAL_PENDING" ||
                                rowData.requestStatus === "CLIENT_ADMIN_APPROVAL_PENDING"
                            );
                        }
                        if (isClientAdmin && !isCurentPlatformAccount) {
                            return rowData.requestStatus === "CLIENT_ADMIN_APPROVAL_PENDING";
                        }
                        return false;
                    },
                },
                {
                    label: "Reject",
                    onClick: (rowData: Record<string, string>) => {
                        rejectSoftwareRequest(rowData?.requestId || "");
                    },
                    icon: Ban,
                    visibility: (rowData) => {
                        if (isClientAdmin && isCurentPlatformAccount) {
                            return (
                                rowData.requestStatus === "PLATFORM_OWNER_APPROVAL_PENDING" ||
                                rowData.requestStatus === "CLIENT_ADMIN_APPROVAL_PENDING"
                            );
                        }
                        if (isClientAdmin && !isCurentPlatformAccount) {
                            return rowData.requestStatus === "CLIENT_ADMIN_APPROVAL_PENDING";
                        }
                        return false;
                    },
                },
            ],
        },
        extraTools: [],

        // extraTools: [<CreateNewDatasetButtonWithModal />],
    };

    return (
<div className="py-4 space-y-4 w-full h-[calc(100vh-100px)] flex flex-col">
            <h1>Manage your app requests</h1>
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <DataTableCustomised
                    columns={columns}
                    data={requestData}
                    extraParams={extraParams}
                />
            )}

            <Dialog
                open={isSoftwareRequestInfoModalOpen}
                onOpenChange={setIsSoftwareRequestInfoModalOpen}
            >
                <DialogContent
                    className="max-w-sm"
                    onInteractOutside={(event) => {
                        event.preventDefault();
                    }}
                >
                    <DialogHeader>
                        <DialogTitle>Software Request Info </DialogTitle>
                    </DialogHeader>
                    <form>
                        <div className="mt-3 gap-2 grid">
                            <Label>Repo Name</Label>
                            <Input
                                type="text"
                                placeholder="Enter Repository Name"
                                value={repoName}
                                onChange={(e) => setRepoName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mt-3 gap-2 grid">
                            <Label>Display Name</Label>
                            <Input
                                type="text"
                                placeholder="Enter Display Name"
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                required
                            />
                        </div>
                    </form>
                    <DialogFooter>
                        <IconTextButton
                            onClick={() => {
                                approveSoftwareRequestWrapper();
                            }}
                        >
                            Approve
                        </IconTextButton>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
