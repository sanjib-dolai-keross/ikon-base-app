"use client"
import React, { useEffect, useState } from "react";
import { DataTable } from "@/ikon/components/data-table";
import { DTExtraParamsProps } from "@/ikon/components/data-table/type";
import { useParams, useRouter, useSearchParams } from "next/navigation";
// import { getParametersData, liveInsData, postCancellationInstruction } from "@/ikon/utils/api-requests/probe/probesData";
import { CrossIcon, Save, Users, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shadcn/ui/dialog";
import { Input } from "@/shadcn/ui/input";
import { Button } from "@/shadcn/ui/button";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { toast } from "sonner";
import { getParametersData, liveInsData, postCancellationInstruction } from "../../utils/probe";


// const demoData= [
//   {
//     "instructionId": "f81d4fae-7dec-11d0-a765-00a0c91e6bf6",
//     "instructionIdTs": "2025-08-05T09:15:30Z",
//     "instructionType": "RESTART_SERVICE",
//     "cancelledAt": null,
//     "cancelledBy": null,
//     "finishedAt": null,
//     "postedBy": "admin_user",
//     "accountId": "acc-001",
//     "softwareId": "soft-123",
//     "processId": "proc-456",
//     "serviceId": "serv-789",
//     "serviceSchedule": "*/5 * * * *",
//     "serviceName": "Authentication Service",
//     "status": "RUNNING",
//   },
//   {
//     "instructionId": "f81d4faf-7dec-11d0-a765-00a0c91e6bf6",
//     "instructionIdTs": "2025-08-05T09:17:10Z",
//     "instructionType": "DEPLOY_UPDATE",
//     "cancelledAt": null,
//     "cancelledBy": null,
//     "finishedAt": null,
//     "postedBy": "deployer_user",
//     "accountId": "acc-001",
//     "softwareId": "soft-789",
//     "processId": "proc-123",
//     "serviceId": "serv-456",
//     "serviceSchedule": "0 0 * * *",
//     "serviceName": "Data Sync Service",
//     "status": "PENDING",
//   }
// ]




 function LiveInstruction() {
  const [tableData,setTableData] = useState([]);
  const params = useParams();
  const probeId = params.liveInstruction + ""; // access route param `id`
  const [cancleModal , setCancleModal] = useState(false)
  const [rowData , setRowData] = useState({})
  const [open , setOpen] = useState(false);
  const [modalData , setModalData] = useState({});
  const router = useRouter()
  const searchParams = useSearchParams();
  const probeName = searchParams.get('probeName')

  useEffect(()=>{
   const fetchLive = async () => {
      const data = await liveInsData(probeId);
      console.log(data);
      // console.log('liveinst')
      if(data.error || data.length === 0) {
        setTableData([]); // Use demo data if no live data is available
        // toast.error(data.message)
        return;
      }
      setTableData(data);
    }
    fetchLive();
  },[])

  const handleFetchPrameters = async (instruction_id : string) => {
  
    const response = await getParametersData(probeId,instruction_id)
    setModalData(response)
    setOpen(true)
    if(response.error){
      toast.error(response.message)
    }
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
      accessorKey: "serviceSchedule",
      header: "Schedule",
      cell: ({row})=>{
        try{
          const service_schedule = JSON.parse(row.original.serviceSchedule)
          if(service_schedule?.scheduleType == "once")
            return service_schedule?.scheduleType;
          else{
            return "Every " + service_schedule.interval + " " + service_schedule.intervalUnit + ", Forever";
          }
        }catch(e){
          return "Every 200 seconds, Forever";
        }
      }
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
      accessorKey: "status",
      header: "Status",
    },
    
    
  ];
  const onModalSubmit = async (reason : string,callBack : any) => {
    console.log("reason : " , reason)
    try {
      const dto = {
        executionInstructionId: rowData.instructionId,
        probeId: probeId,
        cancellationReason: reason,
      };

      const result = await postCancellationInstruction(dto);

      
      console.log("Cancellation success:", result);
      toast.success(result)
    } catch (error) {
      console.error("Cancellation failed:", error);
      toast.error("Failed to cancel")
      
    }
    if(callBack)
        callBack();

  }


  const extraParams: DTExtraParamsProps = {
    grouping: false,
    actionMenu: {
      items: [
        {
          label: "Cancel",
          icon: X,
          onClick: (row) => {
              setRowData(row)
              setCancleModal(true)
          },
        },
        {
          label: "Live Log",
          icon: Users,
          onClick: (row) => {
            console.log("Live log :",row)
            const logUrl = `${window.location.origin}/probe-cluster/probeLog/${encodeURIComponent(probeId)}?instruction=${encodeURIComponent(
                row.instructionId
              )}`;
            window.open(logUrl, '_blank');
          },
        },
        {
          label: "Log History",
          icon: CrossIcon,
          onClick: (row) => {
            router.push(
                `/probe-cluster/liveInstruction/${encodeURIComponent(probeId)}/instructionLogHistory/${encodeURIComponent(probeId)}?probeName=${probeName}&name=${encodeURIComponent(row.serviceName)}&instruction=${encodeURIComponent(row.instructionId)}`
              );
          },
        },
        {
          label: "Live Run",
          icon: CrossIcon,
          onClick: (row) => {
            console.log("Live Run : ",row)
            router.push(
                `/probe-cluster/liveInstruction/${encodeURIComponent(probeId)}/liveInstructionRun/${encodeURIComponent(probeId)}?probeName=${probeName}&name=${encodeURIComponent(row.instructionId)}&instruction=${encodeURIComponent(row.instructionId)}`
              );
          },
        },
        {
          label: "Run History",
          icon: CrossIcon,
          onClick: (row) => {
            console.log("Run History : ",row)
            router.push(
                `/probe-cluster/liveInstruction/${encodeURIComponent(probeId)}/instructionRunHistory/${encodeURIComponent(probeId)}?probeName=${probeName}&name=${encodeURIComponent(row.serviceId)}&instruction=${encodeURIComponent(row.instructionId)}`
              );
          },
        },
      ],
    },
    extraTools: [],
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
     <CancellationReasonModal open={cancleModal} onClose={()=>setCancleModal(false)} instructionData={rowData} onSubmit={onModalSubmit}/>
    </>
  );
}

export default LiveInstruction;


function CancellationReasonModal({
  open,
  onClose,
  instructionData,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  instructionData: {};
  onSubmit: (reason: string) => void;
}) {
  const [reason, setReason] = useState('');

  const handleSubmit = async () => {
    if (reason.trim()) {
      await onSubmit(reason,()=>{setReason('')});
      //setReason('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Cancellation Reason - {instructionData?.serviceName}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Instruction Cancellation Reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <div className="flex justify-end space-x-2">
            <Button variant="destructive" onClick={onClose}>
               Cancel
            </Button>
            <Button onClick={handleSubmit}>
               Submit
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}