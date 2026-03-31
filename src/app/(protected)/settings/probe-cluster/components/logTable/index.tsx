

'use client';

import React, { useEffect, useState, useCallback } from 'react';

import { Button } from '@/shadcn/ui/button';
import { getValidAccessToken } from 'ikoncomponents';

export interface ProbeLogEntry {
  probeId: string;
  instructionId: string;
  instructionExecutionId: string;
  logId: string;
  logType: 'INFO' | 'WARN' | 'ERROR' | string;
  message: string;
  logTime: string;
}

const socket_url = process.env.NEXT_PUBLIC_SOCKET_API_URL;

export default function ServerLogPage({ probeId, instructionId }: { probeId: string; instructionId?: string }) {
  const [logs, setLogs] = useState<ProbeLogEntry[]>([]);
  const [retainCount, setRetainCount] = useState<number>(0);
  const [status, setStatus] = useState<'Connected' | 'Disconnected' | 'Error'>('Disconnected');

  const [socket, setSocket] = useState<WebSocket | null>(null);

  // helper to start a new WebSocket connection
  const connectWebSocket = useCallback(async () => {
    try {
      
      const token = await getValidAccessToken(); // always fresh token
      
      const socketUrl = `${socket_url}/probelog?probeId=${probeId}${
  instructionId ? `&instructionId=${instructionId}` : ''
}&token=${token}`;

      const ws = new WebSocket(socketUrl);
console.log("Connecting to WebSocket:",socketUrl)
      ws.onopen = () => {
        console.log('WebSocket connected');
        setStatus('Connected');
      };

      ws.onmessage = (event) => {
        console.log("data",event.data)
        try {
          const parsed: ProbeLogEntry = JSON.parse(event.data);
          setLogs((prev) => {
            const updated = [...prev, parsed];
            return retainCount > 0 ? updated.slice(-retainCount) : updated;
          });
        } catch (err) {
          console.error('Invalid message:', event.data, err);
        }
      };

      ws.onerror = (err) => {
        console.error('WebSocket error:', err);
        setStatus('Error');
      };

      ws.onclose = () => {
        console.log('WebSocket closed');
        setStatus('Disconnected');
      };

      setSocket(ws);
    } catch (err) {
      console.error('Failed to connect WebSocket:', err);
      setStatus('Error');
    }
  }, [probeId, instructionId, retainCount]);

  // auto-connect on mount
  useEffect(() => {
    connectWebSocket();

    return () => {
      console.log('Cleaning up WebSocket connection...');
      // this line is important to close the socket on unmount because 
      socket?.close();
    };
  }, [connectWebSocket]);

  // auto-reconnect with fresh token every 4 minutes
  useEffect(() => {
    if (!socket) return;
    const interval = setInterval(() => {
      console.log('Refreshing WebSocket connection...');
      socket.close(); // will trigger reconnect
      connectWebSocket();
    }, 4 * 60 * 1000); // 4 minutes
    return () => clearInterval(interval);
  }, [socket, connectWebSocket]);

  const handleClearLogs = () => {
    setLogs([]);
  };

  const handleDisconnect = () => {
    socket?.close();
    setStatus('Disconnected');
  };

  const handleConnect = () => {
    connectWebSocket();
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        {status === 'Connected' ? (
          <Button onClick={handleDisconnect} variant="destructive">
            Disconnect
          </Button>
        ) : (
          <Button
            onClick={handleConnect}
            variant="outline"
            className="border-green text-green-600 hover:bg-green-50"
          >
            Connect
          </Button>
        )}
        <Button onClick={handleClearLogs} variant="outline">
          Clear Log
        </Button>
        <input
          type="number"
          value={retainCount}
          onChange={(e) => setRetainCount(Number(e.target.value))}
          placeholder="Number of logs to retain"
          className="border border-gray-300 px-2 py-1 rounded"
        />
      </div>

      <div className="flex flex-col">
        <div className="mb-2 text-sm font-semibold text-gray-600 flex gap-8">
          <div className="w-1/4">Log Timestamp</div>
          <div className="w-3/4">Log Content</div>
        </div>

        <div className="space-y-2 max-h-[500px] overflow-auto border-t border-gray-200 pt-2 flex-grow">
          {logs.length > 0 ? (
            logs.map((log, index) => (
              <div
                key={index}
                className={`flex gap-8 text-sm ${
                  log.logType === 'ERROR' ? 'text-red-800' : 'text-gray-800'
                }`}
              >
                <div className="w-1/4">{log.logTime}</div>
                <div className="w-3/4">[{log.logType}] {log.message}</div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 italic">No logs to display.</p>
          )}
        </div>
      </div>

      <footer className="mt-6 text-xs text-center text-gray-500">
        IKON © 2018 Powered By <span className="font-semibold">Keross</span>
      </footer>
    </div>
  );
}

