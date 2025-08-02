// src/hooks/useBridgeWebSocket.ts

import { useState, useEffect, useRef } from "react";
// 👈 'type' 키워드를 추가하여 타입 전용 import임을 명시합니다.
import type { WebSocketMessage } from "../types";

export const WS_URL = "ws://localhost:8000/ws";

export const useBridgeWebSocket = (sessionToken: string | null) => {
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!sessionToken) {
      if (ws.current) {
        ws.current.close();
        ws.current = null;
      }
      setIsConnected(false);
      return;
    }

    const connect = () => {
      if (ws.current) {
        ws.current.close();
      }

      const socket = new WebSocket(`${WS_URL}?session_token=${sessionToken}`);
      ws.current = socket;

      socket.onopen = () => {
        console.log("WebSocket 연결 성공!");
        setIsConnected(true);
      };

      socket.onclose = () => {
        console.log("WebSocket 연결 끊김.");
        setIsConnected(false);
      };

      socket.onmessage = (event) => {
        try {
          const parsedData: WebSocketMessage = JSON.parse(event.data);
          setLastMessage(parsedData);
        } catch (e) {
          console.error("WebSocket 메시지 파싱 오류:", e);
        }
      };

      socket.onerror = (error) => {
        console.error("WebSocket 오류:", error);
        setIsConnected(false);
      };
    };

    connect();

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [sessionToken]);

  return { lastMessage, isConnected };
};
