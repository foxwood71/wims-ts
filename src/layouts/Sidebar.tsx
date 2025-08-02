// src/layouts/Sidebar.tsx

import { NavLink } from "react-router-dom";
import { Home, Scan, Printer, LayoutDashboard } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Sidebar: React.FC<{ isConnected: boolean }> = ({ isConnected }) => {
  const linkClasses =
    "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-400 transition-all hover:text-white";
  const activeLinkClasses = "bg-gray-700 text-white";

  return (
    <div className="hidden border-r bg-gray-800/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <NavLink
            to="/"
            className="flex items-center gap-2 font-semibold text-white"
          >
            <Home className="h-6 w-6" />
            <span>로컬 브릿지</span>
          </NavLink>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeLinkClasses : ""}`
              }
              end //  end 프로퍼티는 정확히 "/" 경로에만 active 스타일을 적용합니다.
            >
              <LayoutDashboard className="h-4 w-4" />
              대시보드
            </NavLink>
            <NavLink
              to="/printers"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              <Printer className="h-4 w-4" />
              프린터
            </NavLink>
            <NavLink
              to="/scanners"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              <Scan className="h-4 w-4" />
              스캐너
            </NavLink>
          </nav>
        </div>
        <div className="mt-auto p-4">
          <Badge variant={isConnected ? "default" : "destructive"}>
            웹소켓: {isConnected ? "연결됨" : "끊김"}
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
