"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, LayoutDashboard, Plus, Settings } from "lucide-react";

export default function SideNavBar({ compact = false }) {
  const pathname = usePathname();
  const items = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Availability", href: "/dashboard#availability", icon: CalendarDays },
    { label: "Create meeting", href: "/create-meeting", icon: Plus },
  ];

  if (compact) {
    return (
      <Link href="/dashboard" aria-label="Dashboard home" className="flex items-center">
        <Image src="/logo.png" alt="Appointment" width={42} height={42} className="object-contain" />
      </Link>
    );
  }

  return (
    <nav className="flex h-full flex-col">
      <div className="flex h-[72px] items-center border-b border-slate-100 px-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Appointment" width={44} height={44} className="object-contain" />
          <span className="text-lg font-bold text-slate-900">Appointment</span>
        </Link>
      </div>

      <div className="flex-1 px-3 py-5">
        <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Menu</p>
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/dashboard" && pathname === "/dashboard";
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#E7F6F5] text-[#087E7A]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-slate-100 p-3">
        <Link href="/dashboard" className="flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-950">
          <Settings size={18} />
          Settings
        </Link>
      </div>
    </nav>
  );
}