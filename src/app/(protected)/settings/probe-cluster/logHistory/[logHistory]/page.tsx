"use client"
import React, { useEffect, useState } from "react";


import { useParams } from "next/navigation";
import { toast } from "sonner";
import LogTable from "../../components/logDatatable";
import { getIkonProbeLogHistory } from "../../utils/probe";
import { Button } from "ikoncomponents";



// const demoLogs = [
//   {
//       "logId": "log123",
//       "probeId": "probeA",
//       "logTimestamp": "2025-08-05T12:34:56Z",
//       "logType": "INFO",
//       "logText": "Probe started successfully"
//     },
//     {
//       "logId": "log124",
//       "probeId": "probeA",
//       "logTimestamp": "2025-08-05T12:36:10Z",
//       "logType": "WARN",
//       "logText": "Probe response delayed"
//     }
// ];




 function LogHistory() {
  debugger
   const [tableData,setTableData] = useState([]);
    const params = useParams();
    const probeId = params.logHistory + "";
    const [fromDate, setFromDate] = useState<string>('');
    const [toDate, setToDate] = useState<string>('');
  
  
  
    useEffect(()=>{
        const fetchLive = async () => {
          try{
            const data = await getIkonProbeLogHistory(probeId , new Date(fromDate), new Date(toDate));
            if(!data.ok){
              setTableData([])
            //  toast.error("Failed to fetch data")
              return;
            }
            setTableData(data);
          }
          catch(err){
            console.error(err);
          }
          
        }
        const now = new Date();
        
  
        setFromDate(formatDateTime(now));
        setToDate(formatToDateTime(now));
        fetchLive();
      },[])
  
      const formatDateTime = (date: Date) => {
        const pad = (n: number) => n.toString().padStart(2, '0');
        
        const year = date.getFullYear();
        const month = pad(date.getMonth() + 1); // Months are 0-indexed
        const day = pad(date.getDate());
        const hours = pad(date.getHours() -1);
        const minutes = pad(date.getMinutes());
  
        return `${year}-${month}-${day}T${hours}:${minutes}`;
      }

      const formatToDateTime = (date: Date) => {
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
          try{
            const data = await getIkonProbeLogHistory(probeId , new Date(fromDate), new Date(toDate));
            if(!data.ok){
              setTableData([])
              toast.error("Failed to fetch data")

              return;
            }
            setTableData(data);
          }
          catch(err){
            console.error(err);
          }
      }
  
     
    return (
      <>
        <div className="gap-2 flex flex-wrap items-center mb-2">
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

export default LogHistory;