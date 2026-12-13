"use client";

import SideNavBar from "./ui/_components/SideNavBar";
import UserHeader from "./ui/_components/UserHeader";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F7F9F9]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] border-r border-slate-200 bg-white lg:block">
        <SideNavBar />
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="lg:hidden">
            <SideNavBar compact />
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-slate-900">Dashboard</p>
          </div>
          <UserHeader />
        </header>
        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
