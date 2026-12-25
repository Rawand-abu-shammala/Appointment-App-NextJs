"use client";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { Bell, ChevronDown } from "lucide-react";

export default function UserHeader() {
  const { user } = useKindeBrowserClient();
  const givenName = user?.given_name || "";
  const familyName = user?.family_name || "";
  const fullName = `${givenName} ${familyName}`.trim();
  const emailName = user?.email?.split("@")[0] || "User";
  const displayName = fullName || emailName;
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const displayInitials = initials || "U";

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <button type="button" aria-label="Notifications" className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100">
        <Bell size={19} />
      </button>
      <div className="flex items-center gap-3 border-l border-slate-200 pl-2 sm:pl-4">
        <div className="hidden text-right sm:block">
          <p className="max-w-[180px] truncate text-sm font-semibold text-slate-900">{displayName}</p>
          <p className="text-xs text-slate-400">My account</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#039C96] text-xs font-bold text-white">
          {displayInitials}
        </div>
        <LogoutLink className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Log out">
          <ChevronDown size={16} />
        </LogoutLink>
      </div>
    </div>
  );
}
