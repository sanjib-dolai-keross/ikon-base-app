"use client";

import React, { useEffect, useState } from "react";
import { Button } from "ikoncomponents";
import { DataTable } from "ikoncomponents";
import { DTExtraParamsProps } from "ikoncomponents";
import { ToggleGroup, ToggleGroupItem } from "ikoncomponents";
import { getCurrentAccountActivty } from "./getCurrentAccountActivity";
import { getCurrentAccountBillingActivty } from "./getCurrentAccountBillingActivity";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "ikoncomponents";
import { ScrollArea } from "ikoncomponents";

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

const demoBillingData = [
  {
    "billingEventDesc": "User Created By Vaibhav",
    "eventTimestamp": "2025-08-05T09:15:30Z",
    "targetObjectId": "12345",
    "actionTakenBy": "Vaibhav",
    "metadata": {}
  },
  {
    "billingEventDesc": "User Assigned to admin role By Vaibhav",
    "eventTimestamp": "2025-08-05T09:15:30Z",
    "targetObjectId": "12345",
    "actionTakenBy": "Vaibhav",
    "metadata": {}
  },
  {
    "billingEventDesc": "Account - Software subscribed by Vaibhav",
    "eventTimestamp": "2025-08-05T09:15:30Z",
    "targetObjectId": "12345",
    "actionTakenBy": "Vaibhav",
    "metadata": {}
  }
]

export default function AccountActivityTable() {

  const [tableData, setTableData] = useState<[]>([]);
  const [fromDate, setFromDate] = useState<string>(new Date(Date.now() - 60 * 60 * 1000).toISOString());
  const [toDate, setToDate] = useState<string>(new Date(Date.now()).toISOString());
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [nextCursorDate, setNextCursorDate] = useState<string>("");
  const [viewAccountActivity, setViewAccountActivity] = useState<boolean>(true);
  const [openMetaData, setOpenMetaData] = useState(false);
  const [billingEventMetaData, setBillingEventMetaData] = useState<any>({});

  useEffect(() => {
    handleFetch();
  }, [viewAccountActivity]);

  const handleFetch = async () => {
    console.log('Fetching account activity from', fromDate, 'to', toDate);
    const from = new Date(fromDate).toISOString();
    const to = new Date(toDate).toISOString();

    if (viewAccountActivity) {
      const accountActivity = await getCurrentAccountActivty(from, to, nextCursorDate, 10);
      console.log("accountActivity------------------------", accountActivity);
      if (accountActivity.status == "success") {
        console.log("Fetched account activity data:", accountActivity.text.data);
        setTableData(accountActivity.text.data);

        if (hasMore) {
          setHasMore(true);
          //setNextCursorDate(accountActivity.text.nextCursor);
        }
        else {
          setHasMore(false);
        }
      } else {
        console.log("Error in fetching");
        setTableData(demoData);
      }
    }
    else {
      const accountBillingActivity = await getCurrentAccountBillingActivty(from, to, nextCursorDate, 10);
      console.log("accountBillingActivity------------------------", accountBillingActivity);
      if (accountBillingActivity.status == "success") {
        console.log("Fetched account billing activity data:", accountBillingActivity.text.data);
        setTableData(accountBillingActivity.text.data);

        if (hasMore) {
          setHasMore(true);
          //setNextCursorDate(accountBillingActivity.text.nextCursor);
        }
        else {
          setHasMore(false);
        }
      } else {
        console.log("Error in fetching");
        setTableData(demoBillingData);
      }
    }

  }

  const handleMetaData = (row: any) => {
    setBillingEventMetaData(row.original.metadata);
    setOpenMetaData(true);
  }

  const appColumns: any[] = [
    ...(viewAccountActivity ? [{
      accessorKey: "activity",
      header: "Activity",
    },
    {
      accessorKey: "activityTs",
      header: "Timestamp",
    }] : [{
      accessorKey: "billingEventDesc",
      header: "Billing Event",
    },
    {
      accessorKey: "eventTimestamp",
      header: "Event Timestamp",
    },
    {
      accessorKey: "targetObjectId",
      header: "Target Object ID",
    },
    {
      accessorKey: "actionTakenBy",
      header: "Action Taken By",
    },
    {
      accessorKey: "metadata",
      header: "Metadata",
      cell: ({ row }: any) => {
        return (<Button
          onClick={() => { handleMetaData(row) }}
          className=""
          variant={"default"}
          size={"sm"}
        >
          Meta Data
        </Button>)
      }
    }]),
  ];

  const extraParams: DTExtraParamsProps = {
    pagination: true,
    paginationBar: true,
    rowsPerPage: true,
    numberOfRows: true,
    pageSize: 10,
    pageIndex: 0,
    pageSizeArray: [10, 20, 30, 40, 50, 100],
    grouping: false,
    actionMenu: {
      items: [

      ],
    },
    extraTools: [
      <>From<input
        type="datetime-local"
        value={new Date(fromDate).toISOString().slice(0, 16)}
        onChange={(e) => setFromDate(e.target.value)}
        className="border px-2 py-1 rounded bg-background"
      /></>,
      <>To<input
        type="datetime-local"
        value={new Date(toDate).toISOString().slice(0, 16)}
        onChange={(e) => setToDate(e.target.value)}
        className="border px-2 py-1 rounded bg-background"
      /></>,
      <> <Button
        onClick={handleFetch}
        className=""
        variant={"outline"}
      >
        View Activity
      </Button></>,
      <ToggleGroup
        key={"account-activity-toggle"}
        type="single"
        variant="outline"
        value={"" + viewAccountActivity}
        onValueChange={(value: string) => {
          if (value == "true") {
            setViewAccountActivity(value == "true");
          } else {
            setViewAccountActivity(value == "true");
          }
        }}
      >
        <ToggleGroupItem className="rounded-e-none" value="true">
          Usage Activity
        </ToggleGroupItem>
        <ToggleGroupItem className="rounded-s-none border-s-0" value="false">
          Billing Activity
        </ToggleGroupItem>
      </ToggleGroup>
    ],
  };


  return (
    <>
      <DataTable data={tableData} columns={appColumns} extraParams={extraParams}></DataTable>
      <Dialog open={openMetaData} onOpenChange={setOpenMetaData}>
        <DialogContent className="w-full">
          <DialogHeader>
            <DialogTitle>Meta Data</DialogTitle>
          </DialogHeader>
          <ScrollArea className="min:h-[300px] w-full rounded-md border p-4 bg-muted font-mono text-sm overflow-auto">
            <pre>{JSON.stringify(billingEventMetaData, null, 2)}</pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
};
