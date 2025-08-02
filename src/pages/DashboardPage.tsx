// src/pages/DashboardPage.tsx

import React from "react";
import { useAuth } from "../hooks/useAuth";
import { useBridgeWebSocket } from "../hooks/useBridgeWebSocket";
import { PrinterCard } from "../components/PrinterCard";
import { ScannerCard } from "../components/ScannerCard";

const DashboardPage: React.FC = () => {
  const { sessionToken } = useAuth();
  const { lastMessage } = useBridgeWebSocket(sessionToken);

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">대시보드</h1>
        <p className="text-sm text-gray-600">
          FastAPI 브릿지 앱과 안전하게 통신합니다.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sessionToken && (
          <>
            <PrinterCard sessionToken={sessionToken} />
            <ScannerCard
              sessionToken={sessionToken}
              lastMessage={lastMessage}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
