import { Outlet } from "react-router-dom";
import { useState } from "react";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";

export default function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-base-200/50">
      <AppSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex flex-col flex-1">
        <AppHeader
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={() =>
            setIsSidebarOpen((prev) => !prev)
          }
        />

        <main className="flex-1 overflow-y-auto p-6 bg-base-100 rounded-t-xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}