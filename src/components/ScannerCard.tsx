// src/components/ScannerCard.tsx

import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import * as api from "../services/api";
// 👈 'type' 키워드를 추가하여 타입 전용 import임을 명시합니다.
import type { WebSocketMessage } from "../types";

interface ScannerCardProps {
  sessionToken: string;
  lastMessage: WebSocketMessage | null;
}

export const ScannerCard: React.FC<ScannerCardProps> = ({
  sessionToken,
  lastMessage,
}) => {
  const [scannedContent, setScannedContent] =
    useState("스캔된 내용이 여기에 표시됩니다.");
  const [scanStatus, setScanStatus] = useState("");
  const [isReady, setIsReady] = useState<boolean | null>(null);

  const checkStatus = useCallback(async () => {
    try {
      const result = await api.getScannerStatus(sessionToken);
      setIsReady(result.is_ready);
    } catch {
      setIsReady(null);
    }
  }, [sessionToken]);

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, [checkStatus]);

  useEffect(() => {
    if (!lastMessage) return;

    if (lastMessage.type === "SINGLE_SCAN_RESULT") {
      setScannedContent(lastMessage.content);
      setScanStatus("단일 스캔 완료");
    } else if (lastMessage.type === "BARCODE_SCANNED") {
      setScannedContent(lastMessage.payload.scanData);
      setScanStatus("바코드 스캔됨");
    }
  }, [lastMessage]);

  const handleScan = async () => {
    setScanStatus("스캔 요청 중...");
    try {
      const result = await api.sendScanRequest(sessionToken);
      setScanStatus(result.message || "스캔 요청 완료");
    } catch (error) {
      if (error instanceof Error) {
        setScanStatus(error.message);
      } else {
        setScanStatus("알 수 없는 스캔 오류가 발생했습니다.");
      }
    }
  };

  const getStatusVariant = (): "default" | "destructive" | "secondary" => {
    if (isReady === null) return "destructive";
    return isReady ? "default" : "secondary";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>스캐너 기능</span>
          <Badge variant={getStatusVariant()}>
            {isReady === null ? "연결 오류" : isReady ? "준비됨" : "준비 안됨"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-md border bg-slate-50 p-3 min-h-[60px] text-sm">
          {scannedContent}
        </div>
        <Button className="w-full" onClick={handleScan} disabled={!isReady}>
          단일 스캔하기 (API 호출)
        </Button>
        {scanStatus && (
          <p className="text-sm text-gray-600 mt-2">{scanStatus}</p>
        )}
        <p className="text-xs text-gray-500 text-center">
          또는, USB 스캐너로 직접 스캔하면 자동으로 내용이 업데이트됩니다.
        </p>
      </CardContent>
    </Card>
  );
};
