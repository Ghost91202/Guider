import React, { useState } from 'react';
import ATSNavbar from './ATS/ATSNavbar';
import ATSSidebar from './ATS/ATSSidebar';

export default function ATSLayout({ user, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 flex-col">
      {/* Navbar - fixed at top */}
      <ATSNavbar user={user} onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - responsive */}
        <ATSSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Content - scrollable */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="p-4 sm:p-6 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
