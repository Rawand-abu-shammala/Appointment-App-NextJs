"use client";
import React from "react";
import useUpcoming from "../../hooks/useUpcoming";

export default function UpcomingMeeting({ summary = false }) {
  const { loading, error, upcoming } = useUpcoming();

  if (loading) return <div className="mt-4 text-sm text-slate-400">Loading...</div>;
  if (error) return <div className="mt-4 text-sm text-red-600">Could not load upcoming meetings</div>;

  if (!upcoming || upcoming.length === 0) {
    return (
      <div className={summary ? "mt-3" : "rounded-lg border border-dashed border-slate-200 py-8 text-center"}>
        {summary ? (
          <p className="text-2xl font-bold text-slate-950">0</p>
        ) : (
          <p className="text-sm text-slate-500">No upcoming meetings.</p>
        )}
      </div>
    );
  }

  if (summary) {
    return (
      <div className="mt-3">
        <p className="text-2xl font-bold text-slate-950">{upcoming.length}</p>
        <p className="text-xs text-slate-500">upcoming meetings</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {upcoming.map((meeting) => {
        const meetingDate = meeting.date ? new Date(meeting.date) : null;
        const monthLabel = meetingDate
          ? meetingDate.toLocaleDateString(undefined, { month: "short" })
          : "TBD";
        const dayLabel = meetingDate ? meetingDate.getDate() : "--";
        const meetingTitle = meeting.title || meeting.meetingName || "Meeting";
        const meetingTime = meeting.time || "Time not set";

        return (
          <div key={meeting.id} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
            <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-violet-50 text-violet-700">
              <span className="text-[10px] font-bold uppercase">{monthLabel}</span>
              <span className="text-sm font-bold">{dayLabel}</span>
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900">{meetingTitle}</p>
              <p className="mt-0.5 text-xs text-slate-500">{meetingTime}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
