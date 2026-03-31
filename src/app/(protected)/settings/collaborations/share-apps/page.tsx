'use client'

import { isUserInGroups } from '@/ikon/utils/actions/common/accessControl';
import { revalidateData } from '@/ikon/utils/actions/common/revalidate';
import { getAllApprovedSoftwareInvites, getAllReceivedSoftwareInviteRequests, getAllSentSoftwareInviteRequests, inviteAccountForSoftware } from '@/ikon/utils/api/accountInvitation';
import { rejectRequestByClientAdmin } from '@/ikon/utils/api/softwareRequest';
import { DataTable, IconButtonWithTooltip, Input, Label, LoadingSpinner, ToggleGroup, ToggleGroupItem, useDialog } from 'ikoncomponents'
import { Ban, CheckCircle, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState, useTransition } from 'react'
import { toast } from "sonner";
import InviteAccountForm from './components/InviteAccountForm';
import { DataTableCustomised } from '@/ikon/components/data-table-customised';

const accountMap = {
    QWECVBNIOP: "0d13c21e-6c88-4c61-811f-ff9726960a73",
    "Javed 4 Foundation": "3205e15b-04dd-45e8-b39a-398b99e31c9b",
    "Javed Foundation": "572d72f2-91f9-43a5-809b-78696b090d7d",
    "test 222": "72159bcf-324e-4a29-8f26-41d71e79b446",
    Keross1234: "77742287-08d8-4ac0-8899-96161930dc1b",
    "Keross 222345678": "77fe78d9-d444-4ccd-8174-4336c91ef28b",
    qwertyuio: "8565e429-afd7-48b4-a374-f53b13cf5e43",
    "Sanjib Test Company": "aea86e34-0b5d-4bf7-8a9c-048ebffea518",
    "Platform owner": "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    "Javed 3 Foundation": "bac0f95e-30d9-46df-b4db-16ef0b97bad5",
    "Keross 1622": "e8aea5b4-4c62-4b13-ae19-af691b984592",
    "Javed  2 Foundation": "f40ded88-8d61-45cd-b904-1c762597a545",
};

export default function ShareApps() {
    type InvitationType =
        | "SentInvitations"
        | "RecievedRequests"
        | "SoftwareInvitations";
    const [activeInvitationType, setActiveInvitationType] =
        useState<InvitationType>("SentInvitations");
    const [requestData, setRequestData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [isAccountFormModalOpen, setIsAccountFormModalOpen] = useState(false);
    const [isClientAdmin, setisClientAdmin] = useState(false);

    const router = useRouter();
    const { openDialog } = useDialog();

    const getSubcriptionRequestData = async () => {
        setIsLoading(true);
        const isClientAdmin = await isUserInGroups(["CLIENTADMIN"]);
        setisClientAdmin(isClientAdmin);
        if (activeInvitationType == "SentInvitations") {
            const allSentSoftwareInviteRequests =
                await getAllSentSoftwareInviteRequests();
            if (allSentSoftwareInviteRequests.status == "success") {
                setRequestData(allSentSoftwareInviteRequests.text);
            }
        } else if (activeInvitationType == "RecievedRequests") {
            const allReceivedSoftwareInviteRequests =
                await getAllReceivedSoftwareInviteRequests();
            if (allReceivedSoftwareInviteRequests.status == "success") {
                setRequestData(allReceivedSoftwareInviteRequests.text);
            }
        } else if (activeInvitationType == "SoftwareInvitations") {
            const allApprovedSoftwareInvites = await getAllApprovedSoftwareInvites();
            if (allApprovedSoftwareInvites.status == "success") {
                setRequestData(allApprovedSoftwareInvites.text);
            }
        }
        setIsLoading(false);
    };
    useEffect(() => {
        const getInnitialTableData = async () => {
            await getSubcriptionRequestData();
        };
        getInnitialTableData();
    }, [activeInvitationType]);

    const cancelSoftwareInvitationRequest = async (requestId: string) => {
        // await revalidateData({
        //   paths: ["/setting/subscription"],
        //   tags: [
        //     "allPendingRequestsForSoftwareManager",
        //     "allPendingRequestsForClientAdmin",
        //   ],
        // });
        // await getSubcriptionRequestData();
        // const message= await rejectRequestByClientAdmin(requestId);
    };
    const loadAcceptAccountForm = async (requestId: string) => {
        const message = await rejectRequestByClientAdmin(requestId);
        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
            await revalidateData({
                paths: ["/setting/subscription"],
                tags: [
                    "allPendingRequestsForSoftwareManager",
                    "allPendingRequestsForClientAdmin",
                ],
            });
            await getSubcriptionRequestData();
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };

    const rejectSoftwareInvitationRequest = async (requestId: string) => {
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

    const activateSoftwareInvitation = async (requestId: string) => {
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
    const deactivateSoftwareInvitation = async (requestId: string) => {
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

    const inviteAccountDetail = async (accountName, softwareId) => {
        const accountId = accountMap[accountName];

        const res = await inviteAccountForSoftware(accountId, softwareId);
    };

    const loadInviteAccountForm = async () => {
        setIsAccountFormModalOpen(true);
    };

    const handleInviteAccountFormSubmit = async () => {
        openDialog({
            title: "",
            // icon:List,
            description: (
                <>
                    <Label className="m-2">
                        Enter the Login Id of User You want to invite to your account.
                    </Label>
                    <Input
                        id="userLogin"
                        type="text"
                        placeholder="Enter User Login"
                        className="m-2"
                    />
                </>
            ),
            confirmText: "Yes",
            cancelText: "No",
            onConfirm: () => {
                onConfirmInvite("");
            },
        });
    };

    const onConfirmInvite = async (userLogin: string) => {
        const message = await rejectRequestByClientAdmin(userLogin);
        if (message?.status == "success") {
            toast.success("Rejected Request");
            startTransition(() => {
                router.refresh();
            });
            await revalidateData({
                paths: ["/setting/subscription"],
                tags: [
                    "allPendingRequestsForSoftwareManager",
                    "allPendingRequestsForClientAdmin",
                ],
            });
            await getSubcriptionRequestData();
        } else {
            toast.error("There was an error in rejecting the request");
        }
    };

    const columns =
        activeInvitationType === "SentInvitations"
            ? [
                {
                    accessorKey: "softwareName",
                    header: () => (
                        <div style={{ textAlign: "center" }}>Software Name</div>
                    ),
                    cell: ({ row }) => <span>{row.original?.softwaweId || "n/a"}</span>,
                },
                {
                    accessorKey: "invitedToAccountId",
                    header: () => (
                        <div style={{ textAlign: "center" }}>Invited to Account</div>
                    ),
                    cell: ({ row }) => (
                        <span>{row.original?.invitedToAccountId || "n/a"}</span>
                    ),
                },
                {
                    accessorKey: "invitedByUserId",
                    header: () => <div style={{ textAlign: "center" }}>Invited By</div>,
                    cell: ({ row }) => (
                        <span>{row.original?.invitedByUserId || "n/a"}</span>
                    ),
                },
                {
                    accessorKey: "invitedOn",
                    header: () => <div style={{ textAlign: "center" }}>Invited On</div>,
                    // cell: ({ row }) => <span>{row.original?.invitedOn || "n/a"}</span>,
                    cell: ({ row }) => {
                        const formattedDate =
                            (row?.original?.invitedOn &&
                                format(row.original.invitedOn, VIEW_DATE_TIME_FORMAT)) ||
                            "n/a";
                        return <span>{formattedDate}</span>;
                    },
                },
                {
                    accessorKey: "status",
                    header: () => (
                        <div style={{ textAlign: "center" }}>Invitation Status</div>
                    ),
                    cell: ({ row }) => <span>{row.original?.status || "n/a"}</span>,
                },
                {
                    accessorKey: "acceptedOn",
                    header: () => (
                        <div style={{ textAlign: "center" }}>Accepted On</div>
                    ),
                    cell: ({ row }) => <span>{row.original?.status || "n/a"}</span>,
                },
            ]
            : activeInvitationType === "RecievedRequests"
                ? [
                    {
                        accessorKey: "accountName",
                        header: () => (
                            <div style={{ textAlign: "center" }}>Invitation From</div>
                        ),
                        cell: ({ row }: any) => (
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
                        cell: ({ row }) => <span>{row.original?.requestId || "n/a"}</span>,
                    },
                    {
                        accessorKey: "status",
                        header: () => <div style={{ textAlign: "center" }}>Status</div>,
                        cell: ({ row }) => <span>{row.original?.status || "n/a"}</span>,
                    },
                    // More PendingRequests columns
                ]
                : activeInvitationType === "SoftwareInvitations"
                    ? [
                        {
                            accessorKey: "userLogin",
                            header: () => <div style={{ textAlign: "center" }}>Login Id</div>,
                            cell: ({ row }) => <span>{row.original?.sentTo || "n/a"}</span>,
                        },
                        {
                            accessorKey: "UserName",
                            header: () => <div style={{ textAlign: "center" }}>User Name</div>,
                            cell: ({ row }) => {
                                const formattedDate =
                                    (row?.original?.sentOn &&
                                        format(row.original.sentOn, VIEW_DATE_TIME_FORMAT)) ||
                                    "n/a";
                                return <span>{formattedDate}</span>;
                            },
                        },
                        {
                            accessorKey: "status",
                            header: () => <div style={{ textAlign: "center" }}>Status</div>,
                            cell: ({ row }) => <span>{row.original?.status || "n/a"}</span>,
                        },
                        // More SoftwareInvitations columns
                    ]
                    : [];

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
            items:
                activeInvitationType === "SentInvitations"
                    ? [
                        {
                            label: "Cancel Request",
                            onClick: (rowData: Record<string, string>) => {
                                cancelSoftwareInvitationRequest(rowData?.requestId || "");
                            },
                            icon: Ban,
                        },
                    ]
                    : activeInvitationType === "RecievedRequests"
                        ? [
                            {
                                label: "Accept Request",
                                onClick: (rowData: Record<string, string>) => {
                                    loadAcceptAccountForm(rowData?.requestId || "");
                                },
                                icon: CheckCircle,
                            },
                            {
                                label: "Reject Request",
                                onClick: (rowData: Record<string, string>) => {
                                    rejectSoftwareInvitationRequest(rowData?.requestId || "");
                                },
                                icon: Ban,
                            },
                        ]
                        : activeInvitationType === "SoftwareInvitations"
                            ? [
                                {
                                    label: "Activate",
                                    onClick: (rowData: Record<string, string>) => {
                                        activateSoftwareInvitation(rowData?.requestId || "");
                                    },
                                    icon: CheckCircle,
                                },
                                {
                                    label: "Deactivate",
                                    onClick: (rowData: Record<string, string>) => {
                                        deactivateSoftwareInvitation(rowData?.requestId || "");
                                    },
                                    icon: Ban,
                                },
                            ]
                            : [],
        },
        extraTools: [
            <ToggleGroup
                key={"share-apps-toggle"}
                type="single"
                variant="outline"
                value={"" + activeInvitationType}
                onValueChange={(value: InvitationType) => {
                    setActiveInvitationType(value);
                }}
            >
                {isClientAdmin && (
                    <ToggleGroupItem className="rounded-e-none" value="SentInvitations">
                        Sent Invitations Requests
                    </ToggleGroupItem>
                )}
                <ToggleGroupItem
                    className="rounded-s-none border-s-0"
                    value="RecievedRequests"
                >
                    Recieved Invitation Requests
                </ToggleGroupItem>
                <ToggleGroupItem
                    className="rounded-s-none border-s-0"
                    value="SoftwareInvitations"
                >
                    Software Invitations
                </ToggleGroupItem>
            </ToggleGroup>,

            isClientAdmin && (
                <IconButtonWithTooltip
                    className='w-fit! px-2!'
                    onClick={loadInviteAccountForm}
                    tooltipContent={"Invite Accounts"}
                >
                    <Send />
                </IconButtonWithTooltip>
            ),
        ],

        // extraTools: [<CreateNewDatasetButtonWithModal />],
    };


    return (
  <div className="py-4 space-y-4 w-full h-[calc(100vh-100px)] flex flex-col">
            <h1>Manage your invitations to other accounts</h1>
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <DataTableCustomised
                    key={activeInvitationType}
                    columns={columns}
                    data={requestData}
                    extraParams={extraParams}
                />
            )}
            <InviteAccountForm
                isOpen={isAccountFormModalOpen}
                onClose={() => setIsAccountFormModalOpen(false)}
                inviteAccountDetail={inviteAccountDetail}
            />
        </div>
    )
}
