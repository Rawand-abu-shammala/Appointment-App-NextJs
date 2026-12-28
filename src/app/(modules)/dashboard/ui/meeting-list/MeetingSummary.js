"use client";
import React from "react";

export default function MeetingSummary({ meetings }) {
  return (
    <div className="mt-3">
      <p className="text-2xl font-bold text-slate-950">{meetings?.length ?? 0}</p>
      {meetings?.length > 0 && <p className="text-xs text-slate-500">total meetings</p>}
    </div>
  );
}
