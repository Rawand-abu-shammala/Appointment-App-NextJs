"use client";
import React from "react";

export default function UpcomingMeetingSummary({ upcoming, loading, error }) {
  if (loading) return <div className="mt-4 text-sm text-slate-400">Loading...</div>;
  if (error) return <div className="mt-4 text-sm text-red-600">Could not load upcoming meetings</div>;

  return (
    <div className="mt-3">
      <p className="text-2xl font-bold text-slate-950">{upcoming?.length ?? 0}</p>
      {upcoming?.length > 0 && <p className="text-xs text-slate-500">upcoming meetings</p>}
    </div>
  );
}
