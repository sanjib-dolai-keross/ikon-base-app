"use client"
import React, { useEffect, useState } from "react";
import { Button } from "@/shadcn/ui/button";
import { getInstructionRunData, getLiveInstructionRun, RunHistoryData } from "@/ikon/utils/api-requests/probe/probesData";
import { useParams, useSearchParams } from "next/navigation";

import { DataTable } from "@/ikon/components/data-table";
import { DTExtraParamsProps } from "@/ikon/components/data-table/type";
import { HistoryIcon, ShieldQuestion } from "lucide-react";
import { Dialog,DialogContent, DialogTitle, DialogHeader } from "@/shadcn/ui/dialog";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { toast } from "sonner";
import LogTable from "../../../../components/logDatatable";



const demoData = [
  {
    "instructionRunStart": "2025-05-01T10:35:54.331+0000",
    "instructionRunId": "0f4fe2b0-2678-11f0-ae05-0d552c79a6f5",
    "instructionRunStatus": "Success",
    "instructionRunFiles": [],
    "instructionRunEnd": "2025-05-01T10:35:55.979+0000",
    "instructionRunError": null,
    "instructionId": "0c69b2b0-2678-11f0-ae05-0d552c79a6f5"
},
{
    "instructionRunStart": "2025-02-13T11:07:57.635+0000",
    "instructionRunId": "c7e1e220-e9fa-11ef-9340-71e22e3af627",
    "instructionRunStatus": null,
    "instructionRunFiles": null,
    "instructionRunEnd": null,
    "instructionRunError": null,
    "instructionId": "c5977cf0-e9fa-11ef-9340-71e22e3af627"
}
]

const demoLogs = [
  {
      "logId": "logrun-001",
      "probeId": "probe-abc",
      "instructionId": "instr-123",
      "instructionRunId": "run-001",
      "logTimestamp": "2025-08-05T08:45:00Z",
      "logType": "INFO",
      "logText": "Instruction execution started"
    },
    {
      "logId": "logrun-002",
      "probeId": "probe-abc",
      "instructionId": "instr-123",
      "instructionRunId": "run-001",
      "logTimestamp": "2025-08-05T08:46:15Z",
      "logType": "SUCCESS",
      "logText": "Instruction completed successfully"
    }
];




 function InstructionRunHistory() {
    const [tableData,setTableData] = useState([]);
    const params = useParams();
    const probeId = params.instructionRunHistory + "";
    const searchParams = useSearchParams();
    const instructionId = searchParams.get('instruction')+""
    const [fromDate, setFromDate] = useState<string>(Date);
    const [toDate, setToDate] = useState<string>(Date);
    const [open , setOpen] = useState<boolean>(false)
    const [modalData , setModalData] = useState<any>({})
    const [logModal , setLogModal] = useState<boolean>(false)
    const [logModalData , setLogModalData] = useState<[]>([])
    const [openStatus,setOpenStatus] = useState<boolean>(false)
    const [status,setStatus] = useState<string>('')
  
  
  
    useEffect(()=>{
        const fetchLive = async () => {
          const data = await RunHistoryData(probeId ,instructionId, new Date(fromDate), new Date(toDate));
          if(data.length === 0) {
            setTableData(demoData); // Use demo data if no live data is available
            // toast.error("Failed To fetch")
            return;
          }
          setTableData(data);
        }
        const now = new Date();
        
  
        setFromDate(formatDateTime(now));
        setToDate(formatDateTime(now));
        fetchLive();
      },[])
  
      const formatDateTime = (date: Date) => {
        const pad = (n: number) => n.toString().padStart(2, '0');
        
        const year = date.getFullYear();
        const month = pad(date.getMonth() + 1); // Months are 0-indexed
        const day = pad(date.getDate());
        const hours = pad(date.getHours());
        const minutes = pad(date.getMinutes());
  
        return `${year}-${month}-${day}T${hours}:${minutes}`;
      }
  
  
      const handleFetch = async () => {
        // console.log('Fetching instruction history from', fromDate, 'to', toDate);
        const data = await RunHistoryData(probeId ,instructionId, new Date(fromDate), new Date(toDate));
        setTableData(data);
      }
    const getRunInsDate = async (instRunId: string)=>{
      const responses = await getInstructionRunData(probeId, instructionId , instRunId)
        if(responses?.error){
            toast.error("Failed to fetch")
            return
        }
        setModalData(responses)
        setOpen(true)
    }

    const getInsRunLog = async (instructionRunId: string) => {
      const data =  await getLiveInstructionRun(probeId, instructionId);
      setLogModal(true)
      if(data.length > 0){
        setLogModalData(data)
      }  
      else{
        setLogModalData(demoLogs)
      }
        
    }

    const showStatus = (instructionId : string) => {
      setOpenStatus(true)
    }

    const appColumns: any[] = [
      {
        accessorKey: "instructionRunId",
        header: "Id",
      },
      {
        accessorKey: "instructionRunStart",
        header: "Start Date",
      },
        {
        accessorKey: "instructionRunEnd",
        header: "End Date",
      },
      {
        accessorKey: "instructionRunStatus",
        header: "Status",
        cell: ({row})=>{
          if(row.original.instructionRunStatus != null){
            return row.original.instructionRunStatus;
          }
          
          return (<><Button
                        onClick={()=>{showStatus(row.original.instruction_id)}}
                        className=""
                        variant={"default"}
                        size={"smIcon"}
                      >
                        <ShieldQuestion />
                      </Button></>)
        },
      },
      {
        accessorKey: "instructionRunFiles",
        header: "Files",
        cell: ({row})=>{
          if(row.original?.instructionRunFiles?.length > 0){
            return (
                        <Button
                        onClick={handleFetch}
                        className=""
                        variant={"default"}
                        size={"sm"}
                      >
                        Show Files
                      </Button>
                      )
          }
          return (<></>)
          
        }
      },
    ]

      const extraParams: DTExtraParamsProps = {
        grouping: false,
        actionMenu: {
          items: [
            {
              label: "View Data",
              icon: HistoryIcon,
              onClick: (row) => {
                getRunInsDate(row.instructionRunId);

              },
            },
            {
              label: "View Logs",
              icon: HistoryIcon,
              onClick: (row) => {
                getInsRunLog(row.instructionRunId)
              },
            },
          ],
        },
        extraTools: [
          <><input
            type="datetime-local"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border px-2 py-1 rounded"
          /></>,
         <> <input
            type="datetime-local"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border px-2 py-1 rounded"
          /></>,
          <><Button
            onClick={handleFetch}
            className=""
            variant={"outline"}
          >
            Instructional Run History
          </Button></>
          ],
        };
   
  
     
    return (
      <>
      {/* <div className="gap-2 flex mb-2"> 
        <input
          type="datetime-local"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="datetime-local"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <Button
          onClick={handleFetch}
          className=""
          variant={"outline"}
        >
         Instructional Run History
        </Button>
      </div> */}
      <DataTable data={tableData} columns={appColumns} extraParams={extraParams}/>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full">
          <DialogHeader>
            <DialogTitle>Instruction Run Data</DialogTitle>
          </DialogHeader>
          <ScrollArea className="min:h-[300px] w-full rounded-md border p-4 bg-muted font-mono text-sm overflow-auto">
            <pre>{JSON.stringify(modalData, null, 2)}</pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
      <Dialog open={openStatus} onOpenChange={setOpenStatus}>
        <DialogContent className="w-full">
          <DialogHeader>
            <DialogTitle>Status</DialogTitle>
          </DialogHeader>
          <ScrollArea className="min:h-[300px] w-full rounded-md border p-4 bg-muted font-mono text-sm overflow-auto">
            <pre>{JSON.stringify(status, null, 2)}</pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
      <Dialog open={logModal} onOpenChange={setLogModal}>
        <DialogContent className="w-[80rem] sm:max-w-none ">
          <DialogHeader>
            <DialogTitle>Instruction Log</DialogTitle>
          </DialogHeader>
          <LogTable data={logModalData} />
        </DialogContent>
      </Dialog>
      </>
    );
}

export default InstructionRunHistory;