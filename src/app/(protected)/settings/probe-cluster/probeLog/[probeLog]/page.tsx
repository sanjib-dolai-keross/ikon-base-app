"use client"
import React, { useEffect} from "react";
import { useParams, useSearchParams } from "next/navigation";
import ServerLogPage from "../../components/logTable";





 function ProbeLog() {
  const params = useParams();
  const probeId = params.probeLog + "";
  const searchParams = useSearchParams();
const instructionIdParam = searchParams.get('instruction');
const instructionId = instructionIdParam ? instructionIdParam : undefined;
  useEffect(() => {
    const sidebarElement = document.querySelector('[data-variant="sidebar"]');
    if (sidebarElement) {
      (sidebarElement as HTMLElement).style.display = 'none';
    }
  }, []);

   

   
  return (
    <>
     <ServerLogPage probeId={probeId} instructionId={instructionId}/>
    </>
  );
}

export default ProbeLog;