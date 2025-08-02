// src/layouts/MainLayout.tsx

import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "../hooks/useAuth";
import { useBridgeWebSocket } from "../hooks/useBridgeWebSocket";
import { Button } from "@/components/ui/button";

const MainLayout: React.FC = () => {
  const { logout, sessionToken } = useAuth();
  const { isConnected } = useBridgeWebSocket(sessionToken);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(0); // 페이지를 새로고침하여 라우터 상태를 초기화합니다.
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar isConnected={isConnected} />
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          {/* 모바일용 햄버거 메뉴 등을 여기에 추가할 수 있습니다. */}
          <div className="w-full flex-1">
            {/* 검색 바 등을 여기에 추가할 수 있습니다. */}
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            연결 해제
          </Button>
        </header>
        <main className="flex-1 p-4 sm:p-6 bg-slate-100">
          {/* Outlet: 선택된 페이지 컴포넌트가 여기에 렌더링됩니다. */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
