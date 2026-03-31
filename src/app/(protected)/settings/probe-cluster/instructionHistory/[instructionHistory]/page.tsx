"use client"
import React, { useEffect, useState } from "react";
import { DataTable } from "@/ikon/components/data-table";
import { DTColumnsProps, DTExtraParamsProps } from "@/ikon/components/data-table/type";

import { useParams, useSearchParams } from "next/navigation";
import { Button } from "@/shadcn/ui/button";
import { HistoryIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shadcn/ui/dialog";
import { ScrollArea } from "@/shadcn/ui/scroll-area";
import { set } from "date-fns";
import { toast } from "sonner";
import { getParametersData, instructionHistoryData } from "../../utils/probe";

// const demoData = [
//   // {
//   //   "instructionId": "f81d4fae-7dec-11d0-a765-00a0c91e6bf6",
//   //   "instructionIdTs": "2025-08-05T09:15:30Z",
//   //   "instructionType": "RESTART_SERVICE",
//   //   "cancelledAt": null,
//   //   "cancelledBy": null,
//   //   "finishedAt": null,
//   //   "postedBy": "admin_user",
//   //   "accountId": "acc-001",
//   //   "softwareId": "soft-123",
//   //   "processId": "proc-456",
//   //   "serviceId": "serv-789",
//   //   "serviceSchedule": "*/5 * * * *",
//   //   "serviceName": "Authentication Service"
//   // },
//   // {
//   //   "instructionId": "f81d4faf-7dec-11d0-a765-00a0c91e6bf6",
//   //   "instructionIdTs": "2025-08-05T09:17:10Z",
//   //   "instructionType": "DEPLOY_UPDATE",
//   //   "cancelledAt": null,
//   //   "cancelledBy": null,
//   //   "finishedAt": null,
//   //   "postedBy": "deployer_user",
//   //   "accountId": "acc-001",
//   //   "softwareId": "soft-789",
//   //   "processId": "proc-123",
//   //   "serviceId": "serv-456",
//   //   "serviceSchedule": "0 0 * * *",
//   //   "serviceName": "Data Sync Service"
//   // }


// ]




 function InstructionHistory() {
  const [tableData,setTableData] = useState([]);
  const params = useParams();
  const probeId = params.instructionHistory + "";
  const searchParams = useSearchParams();
  const probeName = searchParams.get('probeName')
  const platformProbe = searchParams.get('platformProbe')
  const [fromDate, setFromDate] = useState<string>(Date);
  const [toDate, setToDate] = useState<string>(Date);
  const [open, setOpen] = useState(false);
  const [modalData, setModalData] = useState({});
  const router = useRouter()



  useEffect(()=>{
      const fetchLive = async () => {
        
        const data = await instructionHistoryData(probeId , fromDate, toDate);
        setTableData(data);
        console.log(data);
        if(data.length === 0) {
        //  toast.error("Failed to fetch")
          
        }
      }
      const now = new Date();
      const prior = new Date(now.getTime() - 24 * 60 * 60 * 1000); // 24 hours ago

      setFromDate(formatDateTime(prior));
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
      console.log('Fetching instruction history from', fromDate, 'to', toDate);
      const from = new Date(fromDate) +"";
      const to = new Date(toDate) +"";
      const data = await instructionHistoryData(probeId , from, to);
      if(data.length === 0) {
          // toast.error("Failed to fetch")
          
      }
      setTableData(data);
    }

    const handleFetchPrameters = async (instruction_id : string) => {

      const response = await getParametersData(probeId,instruction_id)
      setOpen(true);
      if(response.error){
        toast.error(response.message)
      }
      setModalData({})
      console.log(response)

    }

   
  const appColumns: any[] = [
    {
      accessorKey: "serviceName",
      header: "Service",
    },
    {
      accessorKey: "instructionIdTs",
      header: "	Posted At",
    },
    {
      accessorKey: "postedBy",
      header: "Posted By",
    },
    {
      accessorKey: "scheduleType",
      header: "Schedule",
    },
    
    {
      accessorKey: "parameters",
      header: "Parameters",
      cell:({row})=>{
          return (<Button
                    onClick={()=>{handleFetchPrameters(row.original.instructionId)}}
                    className=""
                    variant={"default"}
                    size={"sm"}
                  >
                    Parameter
                  </Button>)
            }
      
    },
    {
      accessorKey: "cancelledAt",
      header: "Cancelled At",
    },
     {
      accessorKey: "cancelledBy",
      header: "Cancelled By",
    },
     {
      accessorKey: "finishedAt",
      header: "Finished  At",
    },
    
  ];

  const extraParams: DTExtraParamsProps = {
    grouping: false,
    actionMenu: {
      items: [
        {
          label: "Log History",
          icon: HistoryIcon,
          onClick: (row) => {
              router.push(
                `/probe/instructionHistory/${encodeURIComponent(probeId)}/instructionLogHistory/${encodeURIComponent(probeId)}?probeName=${probeName}&name=${encodeURIComponent(row.serviceName)}&instruction=${encodeURIComponent(row.instructionId)}`
              );

          },
        },
        {
          label: "Run History",
          icon: HistoryIcon,
          onClick: (row) => {
            router.push(
                `/probe/instructionHistory/${encodeURIComponent(probeId)}/instructionRunHistory/${encodeURIComponent(probeId)}?probeName=${probeName}&name=${encodeURIComponent(row.serviceName)}&instruction=${encodeURIComponent(row.instructionId)}`
              );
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
     <> <Button
        onClick={handleFetch}
        className=""
        variant={"outline"}
      >
        Instruction History
      </Button></>
      ],
  };
   
  return (
    <>
     <DataTable data={tableData} columns={appColumns} extraParams={extraParams} />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full">
          <DialogHeader>
            <DialogTitle>Parameter</DialogTitle>
          </DialogHeader>
          <ScrollArea className="min:h-[300px] w-full rounded-md border p-4 bg-muted font-mono text-sm overflow-auto">
            <pre>{JSON.stringify(modalData, null, 2)}</pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default InstructionHistory;