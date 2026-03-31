"use client";

import React, { useEffect, useState, useCallback } from "react";

import { ScrollArea } from "@radix-ui/react-scroll-area";
import { useParams, useSearchParams } from "next/navigation";
import { getLiveInstructionRun } from "../../../../utils/probe";
import { getValidAccessToken } from "ikoncomponents";

const demoData = {
  serviceName: "Demo Service",
};

const events = [
  "InstructionCancellationRequestedEvent",
  "InstructionFinishedEvent",
  "InstructionCancelledEvent",
  "InstructionExecutionStartEvent",
  "InstructionExecutionSuccessEvent",
  "InstructionExecutionErrorEvent",
  "ProbeLoginEvent",
  "ProbeHeartbeatEvent",
  "InstructionDataEvent",
];

export default function ServiceDetailsPage() {
  const params = useParams();
  const probeId = String(params.liveInstructionRun || "");
  const searchParams = useSearchParams();
  const instructionId = searchParams.get("instruction") || "";

  const [liveRun, setLiveRun] = useState<any>({});
  const [instructionRunStatus, setInstructionRunStatus] = useState<string>("");
  const [runStatus, setRunStatus] = useState<string>("-");
  const [error, setError] = useState<string>("");
  const [showError, setShowError] = useState<boolean>(false);
  const [heartbeatViewer, setHeartbeatViewer] = useState(false);
  const [jsonData, setJsonData] = useState<string>("{}");
  const [startTime, setStartTime] = useState<string>("-");
  const [endTime, setEndTime] = useState<string>("-");
  const [statusClass, setStatusClass] = useState<string>("");
  const [status, setStatus] = useState<"Connected" | "Disconnected" | "Error">("Disconnected");

  const [socket, setSocket] = useState<WebSocket | null>(null);

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_API_URL;

  // Fetch initial instruction run
  useEffect(() => {
    const fetchRun = async () => {
      try {
        const data = await getLiveInstructionRun(probeId, instructionId);
        if ((data as any)?.ikonErrorCode === "UNCAUGHTEXCEPTION") {
          setLiveRun(demoData);
        } else {
          setLiveRun(data);
        }
      } catch (err) {
        console.error("Failed to fetch live instruction run", err);
        setLiveRun(demoData);
      }
    };

    fetchRun();
  }, [probeId, instructionId]);

  // Connect WebSocket
  const connectWebSocket = useCallback(async () => {
    try {
      const token = await getValidAccessToken(socketUrl || "");
      if (!SOCKET_URL) {
  console.error("Missing SOCKET_API_URL env variable");
  return;
}

      const url = `${SOCKET_URL}/probeevent?probeId=${probeId}${
        instructionId ? `&instructionId=${instructionId}` : ""
      }&token=${token}`;

      const ws = new WebSocket(url);

      ws.onopen = () => {
        console.log("WebSocket connected");
        setStatus("Connected");
        // subscribeEvents(ws, token);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          handleProbeEvent(msg);
        } catch (err) {
          console.error("Invalid WebSocket message:", event.data);
        }
      };

      ws.onerror = (err) => {
        console.error("WebSocket error:", err);
        setStatus("Error");
      };

      ws.onclose = () => {
        console.log("🔌 WebSocket closed");
        setStatus("Disconnected");
      };

      setSocket(ws);
    } catch (err) {
      console.error("WebSocket connection failed:", err);
      setStatus("Error");
    }
  }, [probeId, instructionId]);

  // Subscribe to events
  const subscribeEvents = (ws: WebSocket, token: string) => {
    events.forEach((eventType) => {
      const payload = {
        eventType,
        probeId,
        instructionId,
        ticket: token,
      };
      try {
        ws.send(JSON.stringify(payload));
        console.log("Subscribed to:", payload);
      } catch (err) {
        console.error("Failed to subscribe to event:", err);
      }
    });
  };

  // Handle incoming WebSocket messages
  const handleProbeEvent = (probeEvent: any) => {
    if (!probeEvent || typeof probeEvent !== "object") return;

    switch (probeEvent.eventType) {
      case "ProbeLoginEvent":
      case "ProbeHeartbeatEvent":
        setHeartbeatViewer(true);
        break;
      case "InstructionCancellationRequestedEvent":
        setInstructionRunStatus("Instruction Cancellation Requested");
        setStatusClass("text-warning");
        break;
      case "InstructionFinishedEvent":
        setInstructionRunStatus("Instruction Finished");
        setStatusClass("text-success");
        break;
      case "InstructionCancelledEvent":
        setInstructionRunStatus("Instruction Cancelled");
        setStatusClass("text-danger");
        break;
      case "InstructionExecutionStartEvent":
        setEndTime("");
        setRunStatus("");
        setError("");
        setShowError(false);
        setJsonData("{}");
        break;
      case "InstructionExecutionSuccessEvent":
        setRunStatus("Success");
        break;
      case "InstructionExecutionErrorEvent":
        setRunStatus("Error");
        setError(probeEvent.instructionExecutionError ?? "");
        setShowError(true);
        break;
      case "InstructionDataEvent":
        try {
          setJsonData(
            typeof probeEvent.data === "string"
              ? probeEvent.data
              : JSON.stringify(probeEvent.data)
          );
        } catch {
          setJsonData("{}");
        }
        break;
      default:
        console.warn("Unhandled event type:", probeEvent.eventType);
    }
  };

  // Connect on mount
  useEffect(() => {
    connectWebSocket();

    return () => {
      socket?.close();
    };
  }, [connectWebSocket]);

  // Auto-reconnect every 4 minutes (refresh token)
  useEffect(() => {
    if (!socket) return;

    const interval = setInterval(() => {
      console.log("Refreshing WebSocket connection...");
      socket?.close();
      connectWebSocket();
    }, 4 * 60 * 1000); // every 4 mins

    return () => clearInterval(interval);
  }, [socket, connectWebSocket]);

  return (
    <div className="p-2 h-full shadow rounded-md mx-auto overflow-auto border">
      <div className="flex justify-end mb-2">
        <span className={`pe-6 mt-1 ${statusClass}`}>{instructionRunStatus}</span>
        <span role="img" aria-label="heartbeat" className="text-2xl">
          {heartbeatViewer ? "❤️" : "🖤"}
        </span>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="w-20 font-semibold pe-7">Service:</span>
            <span className="text-teal-500 font-medium break-words">
              {liveRun.serviceName || demoData.serviceName}
            </span>
          </div>
          <div className="flex">
            <span className="w-20 font-semibold">Start:</span>
            <span>{startTime}</span>
          </div>
          <div className="flex">
            <span className="w-20 font-semibold">End:</span>
            <span className="text-gray-400 italic">{endTime}</span>
          </div>
          <div className="flex">
            <span className="w-20 font-semibold">Status:</span>
            <span className="text-gray-400 italic">{runStatus}</span>
          </div>
          {showError && (
            <div className="flex">
              <span className="w-20 font-semibold">Error:</span>
              <span className="text-gray-400 italic">{error}</span>
            </div>
          )}
        </div>

        <ScrollArea className="w-full rounded-md border p-4 bg-muted font-mono text-sm overflow-auto">
          <pre>
            {(() => {
              try {
                return JSON.stringify(JSON.parse(jsonData), null, 2);
              } catch {
                return jsonData;
              }
            })()}
          </pre>
        </ScrollArea>
      </div>
    </div>
  );
}
