// src/App.tsx

import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { PairingModal } from "./components/PairingModal";
import MainLayout from "./layouts/MainLayout";
import DashboardPage from "./pages/DashboardPage";
// 나중에 추가할 페이지들
// import PrinterPage from "./pages/PrinterPage";
// import ScannerPage from "./pages/ScannerPage";

const App: React.FC = () => {
  const {
    isAuthenticated,
    isAuthenticating,
    needsPairing,
    pairingError,
    startPairing,
    submitPairingCode,
  } = useAuth();

  if (isAuthenticating) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        인증 정보 확인 중...
      </div>
    );
  }

  if (needsPairing || !isAuthenticated) {
    return (
      <PairingModal
        onStartPairing={startPairing}
        onSubmitCode={submitPairingCode}
        error={pairingError}
      />
    );
  }

  // 인증이 성공했을 때 보여줄 라우터 설정
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />, // 사이드바를 포함한 메인 레이아웃
      children: [
        // MainLayout의 <Outlet>에 렌더링될 자식 페이지들
        {
          index: true, // 기본 경로("/")일 때 보여줄 페이지
          element: <DashboardPage />,
        },
        // {
        //     path: "printers",
        //     element: <PrinterPage />,
        // },
        // {
        //     path: "scanners",
        //     element: <ScannerPage />,
        // },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
