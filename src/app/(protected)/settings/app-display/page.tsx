'use client'

import { getAccessibleSoftwareForUser, updateAccessibleSoftwareForUser } from '@/ikon/utils/api/softwareService';
import { getAllSubscribedSoftwaresForClient } from '@/ikon/utils/api/softwareSubscriptionService';
import { Checkbox, DataTable, LoadingSpinner, TextButton } from 'ikoncomponents';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState, useTransition } from 'react'
import { toast } from "sonner";

export default function AppDisplay() {

    const [diaplayData, setDiaplayData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDefault, setIsDefault] = useState("");
    const [isPending, startTransition] = useTransition();
    const [selectedSoftwareForMenu, setselectedSoftwareForMenu] = useState([]);
    const [allSoftwareDetailsMap, setAllSoftwareDetailsMap] = useState({});
    const [selectedSoftwareIdList, setselectedSoftwareIdList] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const getInnitialTableData = async () => {
            console.log("inside app diaplay page");
            setIsLoading(true);
            const res = await getAccessibleSoftwareForUser();
            const res2 = await getAllSubscribedSoftwaresForClient("");
            let softwareMap = {};
            if (res2.status == "success") {
                softwareMap = res2.text.reduce((map, item) => {
                    map[item.softwareId] = item;
                    return map;
                }, {});
            }

            setAllSoftwareDetailsMap(softwareMap);
            let defaultSoftware = "";
            let listedVisisbleSoftware = [];
            if (res.status == "success") {
                defaultSoftware =
                    res.text.find((item) => item.defaultSoftware)?.softwareId || "";
                listedVisisbleSoftware = res.text.filter(
                    (item) => item.visible && item.softwareId !== null
                );
            }

            setIsDefault(defaultSoftware);
            setselectedSoftwareForMenu(listedVisisbleSoftware);
            const softwaremap = listedVisisbleSoftware.map((item) => item.softwareId);
            setselectedSoftwareIdList(softwaremap);
            // after accessible list is visible for user change res2 to res in line 56,57
            if (res2.status == "success") {
                setDiaplayData(res2.text);
            }
            setIsLoading(false);
        };
        getInnitialTableData();
    }, []);

    const handleSave = async () => {
        const updatedData = diaplayData.map((software, index) => ({
            softwareId: software.softwareId,
            order: software?.order || index + 1,
            defaultSoftware: software.softwareId === isDefault,
            visible: selectedSoftwareIdList.includes(software.softwareId),
        }));
        // const updatedData = diaplayData.map((software) => ({
        //   ...software,
        //   defaultSoftware: software.softwareId === isDefault,
        //   visible: selectedSoftwareIdList.includes(software.softwareId),
        // }));

        console.log(updatedData);
        const softwareUpdateData = { accessibilityDetailsList: updatedData };
        const res = await updateAccessibleSoftwareForUser(softwareUpdateData);
        console.log(res);
        if (res.status == "success") {
            toast.success("List Updated Successfully");
            startTransition(() => {
                router.refresh();
            });
        }
    };

    const columns = [
        {
            accessorKey: "active",
            header: () => <div style={{ textAlign: "center" }}>Default</div>,
            cell: ({ row }) => {
                // const isChecked = row.original?.active || false;

                const handleChange = (event, softwareId) => {
                    event.stopPropagation();
                    if (event.target.getAttribute("data-state") == "unchecked") {
                        setIsDefault(softwareId);
                    }
                    // event.preventDefault();
                    // const checked = event.target.checked;
                    // const updatedData = [...tableData];
                    // updatedData[row.index] = {
                    //   ...updatedData[row.index],
                    //   active: checked,
                    // };
                    // setTableData(updatedData);
                    // if (event.target.getAttribute("data-state") == "unchecked") {
                    //   event.target.setAttribute("data-state", "checked");
                    // }
                };

                return (
                    <Checkbox
                        checked={row.original?.softwareId == isDefault ? true : false}
                        // checked={true}
                        onClick={(e) => {
                            handleChange(e, row.original?.softwareId);
                        }}
                        color="primary"
                        size="small"
                        disabled={
                            !selectedSoftwareIdList.includes(row.original?.softwareId)
                        }
                    />
                );
            },
        },
        {
            accessorKey: "softwareName",
            header: () => <div style={{ textAlign: "center" }}>Software Name</div>,
            cell: ({ row }) => (
                <span>
                    {allSoftwareDetailsMap[row.original?.softwareId]?.softwareName ||
                        "n/a"}
                </span>
            ),
        },
        {
            accessorKey: "softwareVersion",
            header: () => <div style={{ textAlign: "center" }}>Version</div>,
            cell: ({ row }) => (
                <span>
                    {allSoftwareDetailsMap[row.original?.softwareId]?.softwareVersion ||
                        "n/a"}
                </span>
            ),
        },
        {
            accessorKey: "appCategory",
            header: () => <div style={{ textAlign: "center" }}>App Category</div>,
            cell: ({ row }) => (
                <span>{allSoftwareDetailsMap?.appCategory || "n/a"}</span>
            ),
        },
        {
            accessorKey: "softwareVisibility",
            header: () => <div style={{ textAlign: "center" }}>Accessibility</div>,
            cell: ({ row }) => (
                <span>
                    {allSoftwareDetailsMap[row.original?.softwareId]
                        ?.softwareVisibility || "n/a"}
                </span>
            ),
        },
    ];

    const initialSelectedRowIds = selectedSoftwareForMenu.reduce((acc, item) => {
        acc[item.order - 1] = true;
        return acc;
    }, {});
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
        grouping: true,
        checkBoxColumn: true,
        initialSelectedRowIds,
        checkBoxColumnCallback: (selectedRows) => {
            console.log("Selected Rows:", selectedRows);

            const softwareIds = selectedRows.map((item) => item.original.softwareId);
            setselectedSoftwareIdList(softwareIds);
            if (!softwareIds.includes(isDefault)) {
                setIsDefault("");
            }
        },
    };

    return (
        <div className='py-4 space-y-4 w-full'>
            Manage your app display
            <div className='h-2'></div>
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <div className="">
                    <DataTable
                        columns={columns}
                        data={diaplayData}
                        extraParams={extraParams}
                    />
                    {/* Save button pinned to bottom-left */}
                    <div className="mt-8">
                        <TextButton onClick={handleSave}>Save</TextButton>
                    </div>
                </div>
            )}
        </div>
    )
}
