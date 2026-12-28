"use client";
import React from "react";

export default function UpcomingMeetingSummary({ upcoming }) {
  return (
    <div className="mt-3">
      <p className="text-2xl font-bold text-slate-950">{upcoming?.length ?? 0}</p>
      {upcoming?.length > 0 && <p className="text-xs text-slate-500">upcoming meetings</p>}
    </div>
  );
}
