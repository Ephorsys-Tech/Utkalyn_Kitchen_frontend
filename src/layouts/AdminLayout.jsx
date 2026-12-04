
import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../admin/components/Sidebar";
import TopBar from "../admin/components/TopBar";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F0]">

      <Sidebar
        isMobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isExpanded={sidebarExpanded}
        onMouseEnter={() => setSidebarExpanded(true)}
        onMouseLeave={() => setSidebarExpanded(false)}
      />

      {/* Main Content */}
      <div
        className={`min-h-screen min-w-0 transition-[margin] duration-300 ease-in-out ${
          sidebarExpanded
            ? "md:ml-[248px]"
            : "md:ml-[72px]"
        }`}
      >
        <TopBar
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="min-h-[calc(100vh-72px)] p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
