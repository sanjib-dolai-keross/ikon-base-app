"use client"
import React, { useEffect, useState } from "react";
import { Button } from "@/shadcn/ui/button";

import { useParams, useSearchParams } from "next/navigation";

import { toast } from "sonner";
import { error } from "console";
import LogTable from "../../../../components/logDatatable";
import { instructionHistoryData } from "../../../../utils/probe";





const demoLogs = [
    {
      "logId": "instrLog001",
      "probeId": "probeB",
      "instructionId": "instr1001",
      "logTimestamp": "2025-08-05T10:00:00Z",
      "logType": "INFO",
      "logText": "Instruction dispatched to probe"
    },
    {
      "logId": "instrLog002",
      "probeId": "probeB",
      "instructionId": "instr1002",
      "logTimestamp": "2025-08-05T10:05:00Z",
      "logType": "ERROR",
      "logText": "Probe failed to execute instruction"
    }
];




 function InstructionLogHistory() {
   const [tableData,setTableData] = useState([]);
    const params = useParams();
    const searchParams = useSearchParams();
    const instructionId = searchParams.get('instruction')+""
    const probeId = params.instructionLogHistory + "";
    const [fromDate, setFromDate] = useState<string>(Date);
    const [toDate, setToDate] = useState<string>(Date);
  
  
  
    useEffect(()=>{
        const fetchLive = async () => {
          const data = await instructionHistoryData(probeId ,instructionId , new Date(fromDate), new Date(toDate) , false);
          if(data.error){
            // console.log(data)
            //  toast.error(data.message)
            setTableData(demoLogs)
            return;
          }
          setTableData(data);
        }
        const now = new Date();
        
  
        setFromDate(formatDateTime(now,true));
        setToDate(formatDateTime(now));
        fetchLive();
      },[])
  
      const formatDateTime = (date: Date,pram?:boolean) => {
        const pad = (n: number) => n.toString().padStart(2, '0');
        
        const year = date.getFullYear();
        const month = pad(date.getMonth() + 1); // Months are 0-indexed
        const day = pad(date.getDate());
        let hours: string | null = null;
        if(pram){
          hours = pad(date.getHours() - 1);
        }
        else{
           hours = pad(date.getHours());

        }
        const minutes = pad(date.getMinutes());
  
        return `${year}-${month}-${day}T${hours}:${minutes}`;
      }

      
  
  
      const handleFetch = async () => {
        console.log('Fetching instruction history from', fromDate, 'to', toDate);
        const data = await instructionHistoryData(probeId ,instructionId, new Date(fromDate), new Date(toDate) , false );
        if(data.error){
          // console.log(data)
          // toast.error(data.message)
          setTableData([])
          return;
        }
        setTableData(data);
      }
  
     
    return (
      <>
      <div className="gap-2 flex mb-2"> 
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
         Log History
        </Button>
      </div>
      <LogTable data={tableData}/>
      </>
    );
}

export default InstructionLogHistory;