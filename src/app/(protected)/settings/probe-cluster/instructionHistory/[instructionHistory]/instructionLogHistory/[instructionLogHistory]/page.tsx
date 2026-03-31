"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/shadcn/ui/button";
import { useParams, useSearchParams } from "next/navigation";

import { toast } from "sonner";
import { instructionHistoryData } from "../../../../utils/probe";
import LogTable from "../../../../components/logDatatable";


function InstructionLogHistory() {
  const [tableData, setTableData] = useState<any[]>([]);
  const params = useParams();
  const searchParams = useSearchParams();

  const instructionId = searchParams.get("instruction") ?? "";
  const probeId = params.instructionLogHistory + "";

  // Initialize with empty string, will set properly in useEffect
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  useEffect(() => {
    const now = new Date();
    const formatted = formatDateTime(now);

    setFromDate(formatted);
    setToDate(formatted);

    handleFetch(formatted, formatted);
  }, []);

  const formatDateTime = (date: Date) => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const handleFetch = async (from = fromDate, to = toDate) => {
    console.log("Fetching instruction history from", from, "to", to);

    const data = await instructionHistoryData(
      probeId,
      from,
      to
       // backend expects string, 
    );
console.log("Fetched data:", data);
    if ("error" in data) {
      // toast.error("Failed to fetch");
      setTableData([]);
      return;
    }

    setTableData(data);
  };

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
        <Button onClick={() => handleFetch()} variant="outline">
          Instruction Log History
        </Button>
      </div>
      <LogTable data={tableData} />
    </>
  );
}

export default InstructionLogHistory;
