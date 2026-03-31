'use client'

import { DataTableCustomised } from '@/ikon/components/data-table-customised';
import { getActiveAccountId } from '@/ikon/utils/actions/account';
import { getCurrentUserId } from '@/ikon/utils/actions/auth';
import { isUserInGroups } from '@/ikon/utils/actions/common/accessControl';
import { revalidateData } from '@/ikon/utils/actions/common/revalidate';
import { rejectRequestByClientAdmin } from '@/ikon/utils/api/softwareRequest';
import { approveAccountInvitation, cancelAccountInvitation, fetchAllInvitationRequestsForUser, fetchAllInvitationRequestsSentByAccount, fetchPendingInvitationsForUser, inviteUserToAccount, rejectAccountInvitation } from '@/ikon/utils/api/userInvitationService';
import { DataTable, DTExtraParamsProps, IconTextButton, Input, Label, LoadingSpinner, ToggleGroup, ToggleGroupItem, useDialog } from 'ikoncomponents';
import { Ban, CheckCircle, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState, useTransition } from 'react'
import { toast } from "sonner";

export default function UserInvitations() {

    type DataType = "MyInvitations" | "PendingRequests" | "SentRequests";
    const [activeDataType, setActiveDataType] =
        useState<DataType>("MyInvitations");
    const [invitataionData, setInvitataionData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [isClientAdmin, setisClientAdmin] = useState(false);

    const router = useRouter();
    const { openDialog } = useDialog();

    const getSubcriptionRequestData = async () => {
        setIsLoading(true);
        const isClientAdmin = await isUserInGroups(["CLIENTADMIN"]);
        setisClientAdmin(isClientAdmin);

        if (activeDataType == "MyInvitations") {
            const allInvitationsRecieved = await fetchAllInvitationRequestsForUser();

            if (allInvitationsRecieved.status == "success") {
                setInvitataionData(allInvitationsRecieved.text);
            }
        } else if (activeDataType == "PendingRequests") {
            const userId = await getCurrentUserId();

            const allPendingInvitations = await fetchPendingInvitationsForUser();

            if (allPendingInvitations.status == "success") {
                setInvitataionData(allPendingInvitations.text);
            }
        } else if (activeDataType == "SentRequests") {
            const accountId = await getActiveAccountId();
            const res = await fetchAllInvitationRequestsSentByAccount(accountId);
            if (res.status == "success") {
                setInvitataionData(res.text);
            }
        }
        setIsLoading(false);
    };
    useEffect(() => {
        const getInnitialTableData = async () => {
            await getSubcriptionRequestData();
        };
        getInnitialTableData();
    }, [activeDataType]);

    const approveInvitationRequest = async (requestId: string) => {
        const message = await approveAccountInvitation(requestId);
        if (message?.status == "success") {
            toast.success("Accepted Request");
            startTransition(() => {
                router.refresh();
            });
        } else {
            toast.error("There was an error in accepting the request");
        }
    };
    const rejectInvitationRequest = async (requestId: string) => {
        const message = await rejectAccountInvitation(requestId);
        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };

    // const switchAccount = async (accountId: string) => {
    //   console.log(accountId);
    //   // const message = await rejectRequestByClientAdmin(requestId);
    //   // if (message?.status == "success") {
    //   //   toast.success("Rejected Request");
    //   //   startTransition(() => {
    //   //     router.refresh();
    //   //   });
    //   // } else {
    //   //   toast.error("There was an error in rejecting the request");
    //   // }
    // };
    const switchAccount = async (accountId: string) => {
        openDialog({
            title: "Warning",
            // icon:List,
            description: "Are you sure you want to switch account? ",
            confirmText: "Yes",
            cancelText: "No",
            onConfirm: () => {
                onConfirmSwitch(accountId);
            },
        });
    };

    const onConfirmSwitch = async (accountId: string) => {
        console.log("switch account function call" + accountId);
        try {
            const response = await fetch(
                `${process.env.NEXT_BASE_PATH}/api/auth/switchaccount`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ accountId: accountId }),
                }
            );

            // const result = await response.json();

            if (response.ok) {
                console.log("success");
                toast.success(
                    "Account switched successfully ! Redirecting you to home page ..."
                );

                router.push("/home/");
                router.refresh();
            } else {
                toast.error("There was an error in switching account.");

                console.log(response.statusText || "Login failed.");
            }
        } catch (error) {
            toast.error("There was an error in switching account.");
            console.log("Error connecting to the server.");
        }
    };

    const cancelAccountInvitationWrapper = async (requestId: string) => {
        const message = await cancelAccountInvitation(requestId);
        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };
    const disassociateUser = async (requestId: string) => {
        const message = await rejectRequestByClientAdmin(requestId);
        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };

    // const inviteUser = async (requestId: string) => {
    //   const message = await rejectRequestByClientAdmin(requestId);
    //   if (message?.status == "success") {
    //
    //     toast.success("Rejected Request");
    //     startTransition(() => {
    //       router.refresh();
    //     });
    //   } else {
    //     toast.error("There was an error in rejecting the request");
    //   }
    // };

    const handleInviteUser = async () => {
        openDialog({
            title: "",
            // icon:List,
            // description: (
            //     <>
            //         <Label className="m-2">
            //             Enter the Login Id of User You want to invite to your account.
            //         </Label>
            //         <Input
            //             id="userLogin"
            //             type="text"
            //             placeholder="Enter User Login"
            //             className="m-2"
            //         />
            //     </>
            // ),
             description: (
                    <span className="block w-full px-4 pt-2 text-center">
                      <Label htmlFor="userLogin" className="text-center block">
                         Enter the Login Id of User You want to invite to your account.
                      </Label>
            
                      <Input
                        id="userLogin"
                        type="text"
                        placeholder="Enter User Login"
                        className="block w-full mt-3"
                      />
                    </span>
                  ),
            confirmText: "Yes",
            cancelText: "No",
            onConfirm: () => {
                const inputElement = document.getElementById(
                    "userLogin"
                ) as HTMLInputElement;
                const userLogin = inputElement?.value;
 if (!userLogin) {
          toast.error("User login is required");
          return; // stop here, do not create
        }
                if (userLogin) {
                    onConfirmInvite(userLogin);
                } else {
                    console.warn("No login entered");
                }
            },
        });
    };

    const onConfirmInvite = async (userLogin: string) => {
  const resp = await inviteUserToAccount(userLogin);

  if (resp.status === "success") {
    toast.success("Invitation Request Sent");
    router.refresh();
    return;
  }

  // Error case:
  const msg = resp.message || "Unknown error";

  if (msg.includes("not exists")) {
    toast.error(`User "${userLogin}" does not exist`);
  } else {
    toast.error(msg);
  }
};


    const columns =
        activeDataType === "MyInvitations"
            ? [
                {
                    accessorKey: "accountName",
                    header: () => (
                        <div style={{ textAlign: "center" }}>Account Name</div>
                    ),
                    cell: ({ row }) => (
                        <span>{row.original?.accountName || "n/a"}</span>
                    ),
                },
            ]
            : activeDataType === "PendingRequests"
                ? [
                    {
                        accessorKey: "accountName",
                        header: () => (
                            <div style={{ textAlign: "center" }}>Invitation From</div>
                        ),
                        cell: ({ row }) => (
                            <span>{row.original?.accountName || "n/a"}</span>
                        ),
                    },
                    {
                        accessorKey: "requestedOn",
                        header: () => (
                            <div style={{ textAlign: "center" }}>Invitation On</div>
                        ),
                        cell: ({ row }) => (
                            <span>{row.original?.requestedOn || "n/a"}</span>
                        ),
                    },
                    {
                        accessorKey: "invitationType",
                        header: () => (
                            <div style={{ textAlign: "center" }}>Invitation Type</div>
                        ),
                        cell: ({ row }) => (
                            <span>{row.original?.requestType || "n/a"}</span>
                        ),
                    },
                    {
                        accessorKey: "status",
                        header: () => <div style={{ textAlign: "center" }}>Status</div>,
                        cell: ({ row }) => (
                            <span>{row.original?.requestStatus || "n/a"}</span>
                        ),
                    },
                    // More PendingRequests columns
                ]
                : activeDataType === "SentRequests"
                    ? [
                        {
                            accessorKey: "userLogin",
                            header: () => <div style={{ textAlign: "center" }}>Use Login </div>,
                            cell: ({ row }) => <span>{row.original?.userLogin || "n/a"}</span>,
                        },
                        {
                            accessorKey: "UserName",
                            header: () => <div style={{ textAlign: "center" }}>User Name</div>,
                            cell: ({ row }) => <span>{row.original?.userName || "n/a"}</span>,
                        },
                        {
                            accessorKey: "status",
                            header: () => <div style={{ textAlign: "center" }}>Status</div>,
                            cell: ({ row }) => (
                                <span>{row.original?.requestStatus || "n/a"}</span>
                            ),
                        },
                        // More SentRequests columns
                    ]
                    : [];

    const extraParams: DTExtraParamsProps = {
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
            className: "text-end",
            items:
                activeDataType === "MyInvitations"
                    ? [
                        {
                            label: "Switch to this account",
                            onClick: (rowData: Record<string, string>) => {
                                switchAccount(rowData?.accountId || "");
                            },
                            icon: CheckCircle,
                            visibility: (row) => row.requestStatus == "Accepted",
                        },
                    ]
                    : activeDataType === "PendingRequests"
                        ? [
                            {
                                label: "Approve",
                                onClick: (rowData: Record<string, string>) => {
                                    approveInvitationRequest(rowData?.requestId || "");
                                },
                                icon: CheckCircle,
                            },
                            {
                                label: "Reject",
                                onClick: (rowData: Record<string, string>) => {
                                    rejectInvitationRequest(rowData?.requestId || "");
                                },
                                icon: Ban,
                            },
                        ]
                        : activeDataType === "SentRequests"
                            ? [
                                {
                                    label: "Cancel",
                                    onClick: (rowData: Record<string, string>) => {
                                        cancelAccountInvitationWrapper(rowData?.requestId || "");
                                    },
                                    icon: Ban,
                                    visibility: (row) => row.requestStatus == "Pending",
                                },
                                // {
                                //   label: "Disassociate User",
                                //   onClick: (rowData: Record<string, string>) => {
                                //     disassociateUser(rowData?.requestId || "");
                                //   },
                                //   icon: Ban,
                                // },

                                {
                                    label: "Invite Again",
                                    onClick: (rowData: Record<string, string>) => {
                                        onConfirmInvite(rowData?.userLogin || "");
                                    },
                                    icon: CheckCircle,
                                    visibility: (row) => row.requestStatus == "Cancelled",
                                },
                            ]
                            : [],
        },
        extraTools: [
            <ToggleGroup
                key={'invitations-toggle-group'}
                type="single"
                variant="outline"
                value={"" + activeDataType}
                onValueChange={(value: DataType) => {
                    setActiveDataType(value);
                }}
            >
                <ToggleGroupItem className="rounded-e-none" value="MyInvitations">
                    My Invitations
                </ToggleGroupItem>
                <ToggleGroupItem
                    className="rounded-s-none border-s-0"
                    value="PendingRequests"
                >
                    Pending Requests
                </ToggleGroupItem>
                {isClientAdmin ? (
                    <ToggleGroupItem
                        className="rounded-s-none border-s-0"
                        value="SentRequests"
                    >
                        Sent Requests
                    </ToggleGroupItem>
                ) : (
                    ""
                )}
            </ToggleGroup>,

            isClientAdmin && (
                <IconTextButton onClick={handleInviteUser}>
                    Invite User <Send />
                </IconTextButton>
            ),
        ].filter(Boolean),

        // extraTools: [<CreateNewDatasetButtonWithModal />],
    };



    return (
<div className="py-4 space-y-4 w-full h-[calc(100vh-100px)] flex flex-col">
    <h1>Manage your invitations to other accounts</h1>
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <DataTableCustomised
                    key={activeDataType}
                    columns={columns}
                    data={invitataionData}
                    extraParams={extraParams}
                />
            )}
        </div>
    )
}
