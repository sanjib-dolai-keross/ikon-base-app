'use client';

import { getValidAccessToken } from "ikoncomponents";
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";


interface HeartbeatData {
  probeId: string;
  alive: boolean;
  heartbeatTime?: string; // backend sends timestamp
  heapUse?: number;
}

interface HeartbeatContextType {
  heartbeats: Record<string, HeartbeatData>;
}
const SOCKET_URL = "wss://holocron.keross.com/wes/api/platform/probe/ws";

const HeartbeatContext = createContext<HeartbeatContextType>({ heartbeats: {} });

export const HeartbeatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [heartbeats, setHeartbeats] = useState<Record<string, HeartbeatData>>({});

  useEffect(() => {
    let ws: WebSocket | null = null;

    const setupWS = async () => {
      const token = await getValidAccessToken(SOCKET_URL || "");
      console.log("WS token:", token);

      ws = new WebSocket(`${SOCKET_URL}/probeheartbeat?token=${token}`);

      ws.onopen = () => console.log("Heartbeat WebSocket connected");

      ws.onmessage = (event) => {
        
        console.log("Raw heartbeat message:", event.data);
        try {
          const data = JSON.parse(event.data) as HeartbeatData;
          console.log("Parsed heartbeat:", data);

          if (data.probeId) {
            setHeartbeats(prev => ({
              ...prev,
              [data.probeId]: data,
            }));
          }
        } catch (err) {
          console.warn("Invalid heartbeat message:", event.data, err);
        }
      };

      ws.onclose = () => console.log("Heartbeat WebSocket closed");
      ws.onerror = (err) => console.error("Heartbeat WebSocket error", err);
    };

    setupWS();

    return () => {
      if (ws) ws.close();
    };
  }, []);

  return (
    <HeartbeatContext.Provider value={{ heartbeats }}>
      {children}
    </HeartbeatContext.Provider>
  );
};

export const useHeartbeats = () => useContext(HeartbeatContext);
