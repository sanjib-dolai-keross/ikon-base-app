"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "ikoncomponents";
import React, { useEffect, useState } from "react";
import { Button } from "ikoncomponents";
import { DataTable } from "ikoncomponents";
import { DTExtraParamsProps } from "ikoncomponents";
import { getUserActivty } from "./getUserActivity";

const demoData = [
  {
    "activity": "User Created By Vaibhav",
    "activityTs": "2025-08-05T09:15:30Z"
  },
  {
    "activity": "Get My Instances By Vaibhav",
    "activityTs": "2025-08-05T09:15:30Z"
  },
  {
    "activity": "Invoke Action completed by Vaibhav",
    "activityTs": "2025-08-05T09:15:30Z"
  },
  {
    "activity": "Account - Software subscribed by Vaibhav",
    "activityTs": "2025-08-05T09:15:30Z"
  }
]

export default function UserViewUsageFormModal({
  open,
  setOpen,
  userDetails
}: any) {

  const [tableData, setTableData] = useState<[]>([]);
  const [fromDate, setFromDate] = useState<string>(new Date(Date.now() - 60 * 60 * 1000).toISOString());
  const [toDate, setToDate] = useState<string>(new Date(Date.now()).toISOString());
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [nextCursorDate, setNextCursorDate] = useState<string>("");
  const [currentUserId, setCurrentUserId] = useState<string>(userDetails.userId);
  const [currentUserName, setCurrentUserName] = useState<string>(userDetails.userName);



  const handleFetch = async () => {
    console.log('Fetching user Activity from', fromDate, 'to', toDate);
    const from = new Date(fromDate).toISOString();
    const to = new Date(toDate).toISOString();
    const userActivity = await getUserActivty(currentUserId, from, to, nextCursorDate, 10);
    console.log("userActivity------------------------", userActivity);
    if (userActivity.status == "success") {
      console.log("Fetched user activity data:", userActivity.text.data);
      setTableData(userActivity.text.data);

      if (hasMore) {
        setHasMore(true);
        ///setNextCursorDate(userActivity.text.nextCursor);
      }
      else {
        setHasMore(false);
      }
    } else {
      console.log("Error in fetching");
      setTableData(demoData);
    }
  }

  useEffect(() => {
    handleFetch();
  }, []);

  const appColumns: any[] = [
    {
      accessorKey: "activity",
      header: "Activity",
    },
    {
      accessorKey: "activityTs",
      header: "Timestamp",
    }

  ];

  const extraParams: DTExtraParamsProps = {
    grouping: false,
    pagination: true,
    paginationBar: true,
    rowsPerPage: true,
    numberOfRows: true,
    pageSize: 5,
    pageIndex: 0,
    pageSizeArray: [5, 10],
    actionMenu: {
      items: [

      ],
    },
    extraTools: [
      <span key={"fromDate"} className='flex justify-center items-center'>
        From
        <div className='w-2' />
        <input
          type="datetime-local"
          value={new Date(fromDate).toISOString().slice(0, 16)}
          onChange={(e) => setFromDate(e.target.value)}
          className="border px-2 py-1 rounded bg-background"
        />
      </span>,
      <span key={"toDate"} className='flex justify-center items-center'>
        To
        <div className='w-2' />
        <input
          type="datetime-local"
          value={new Date(toDate).toISOString().slice(0, 16)}
          onChange={(e) => setToDate(e.target.value)}
          className="border px-2 py-1 rounded bg-background"
        />
      </span>,
      <> <Button
        onClick={handleFetch}
        className=""
        variant={"outline"}
      >
        View Usage
      </Button></>
    ],
  };


  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="md:max-w-[60%] sm:max-w-[445px] lg:max-w-[60%] max-w-[60%]"
          onInteractOutside={(event) => {
            event.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>User Activities - {currentUserName}</DialogTitle>
          </DialogHeader>


          <DataTable data={tableData} columns={appColumns} extraParams={extraParams}></DataTable>

          <DialogFooter>

          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
