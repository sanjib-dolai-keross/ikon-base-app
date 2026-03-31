// import { useEffect, useRef, useState, useCallback } from 'react';

// interface UseWebSocketOptions {
//   onOpen?: () => void;
//   onClose?: () => void;
//   onError?: (error: Event) => void;
//   onMessage?: (message: string) => void;
// }

// export default function useWebSocket(
//   url: string | null,
//   options: UseWebSocketOptions = {}
// ) {
//   const [status, setStatus] = useState<'Disconnected' | 'Connected' | 'Error'>('Disconnected');
//   const [messages, setMessages] = useState<string[]>([]);
//   const socketRef = useRef<WebSocket | null>(null);

//   const connect = useCallback(() => {
//     if (!url) {
//       console.warn('WebSocket URL is not set.');
//       return;
//     }

//     const socket = new WebSocket(url);
//     socketRef.current = socket;

//     socket.onopen = () => {
//       setStatus('Connected');
//       options.onOpen?.();
//     };

//     socket.onmessage = (event) => {
//       setMessages((prev) => [...prev, event.data]);
//       options.onMessage?.(event.data);
//     };

//     socket.onclose = () => {
//       setStatus('Disconnected');
//       options.onClose?.();
//     };

//     socket.onerror = (error) => {
//       console.error('WebSocket error:', error);
//       setStatus('Error');
//       options.onError?.(error);
//     };
//   }, [url, options]);

//   const close = useCallback(() => {
//     socketRef.current?.close();
//   }, []);

// //   // Automatically connect when URL changes
// //   useEffect(() => {
// //     if (url) connect();

// //     return () => {
// //       socketRef.current?.close();
// //     };
// //   }, [url, connect]);

//   const sendMessage = useCallback((msg: string) => {
//     if (socketRef.current?.readyState === WebSocket.OPEN) {
//       socketRef.current.send(msg);
//     }
//   }, []);

//   connect(); // Automatically connect when hook is used

//   return {
//     status,
//     messages,
//     sendMessage,
//     close,
//     connect, //  now guaranteed to be defined
//     socket: socketRef.current,
//   };
// }


import { getValidAccessToken } from "ikoncomponents";
import { useState, useRef, useCallback, useEffect } from "react";

interface UseWebSocketOptions {
  autoReconnect?: boolean;
  reconnectInterval?: number;
  onOpen?: () => void;
  onMessage?: (msg: any) => void;
  onError?: (err: any) => void;
  onClose?: () => void;
}

export default function useWebSocket(
  urlBuilder: (token: string) => string,
  {
    autoReconnect = true,
    reconnectInterval = 5000,
    onOpen,
    onMessage,
    onError,
    onClose,
  }: UseWebSocketOptions = {}
) {
  const [status, setStatus] = useState<"Disconnected" | "Connecting" | "Connected" | "Error">("Disconnected");
  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimer = useRef<NodeJS.Timeout | null>(null);
  const reconnectAllowed = useRef(autoReconnect);

  const connect = useCallback(async () => {
    try {
      const token = await getValidAccessToken("");
      // token expiry in 5 minutes check later
      const wsUrl = urlBuilder(token);
console.log("Attempting WebSocket connection to:", wsUrl);
      setStatus("Connecting");
      const ws = new WebSocket(wsUrl);
      socketRef.current = ws;

      ws.onopen = () => {
        setStatus("Connected");
        onOpen?.();
      };

      ws.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          onMessage?.(parsed);
        } catch {
          onMessage?.(event.data);
        }
      };

      ws.onerror = (err) => {
         console.error("WebSocket error:", err, "URL:", ws.url);
  console.error("WebSocket readyState:", ws.readyState);
        setStatus("Error");
        onError?.(err);
      };

     ws.onclose = (e) => {
  console.warn("WebSocket closed:", e.code, e.reason);
  setStatus("Disconnected");
  onClose?.();

  if (reconnectAllowed.current) {
    if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    reconnectTimer.current = setTimeout(connect, reconnectInterval);
  }
};

    } catch (err) {
      console.error("WebSocket connect error:", err);
      setStatus("Error");
    }
  }, [urlBuilder, reconnectInterval, onClose, onError, onMessage, onOpen]);

  const disconnect = useCallback(() => {
    reconnectAllowed.current = false; // disable auto-reconnect
    if (socketRef.current) {
      socketRef.current.close();
    }
  }, []);

  const sendMessage = useCallback((msg: any) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(typeof msg === "string" ? msg : JSON.stringify(msg));
    } else {
      console.warn("WebSocket is not open. Cannot send message.");
    }
  }, []);

  useEffect(() => {
    reconnectAllowed.current = autoReconnect;
    connect();
    return () => {
      reconnectAllowed.current = false;
      if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
      socketRef.current?.close();
    };
  }, [connect, autoReconnect]);

  return {
    status,
    sendMessage,
    connect,
    disconnect,
    socket: socketRef.current,
  };
}
