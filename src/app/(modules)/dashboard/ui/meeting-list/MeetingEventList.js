"use client";
import React from "react";
import useMeetings from "../../hooks/useMeetings";

export default function MeetingEventList({ summary = false }) {
  const { loading, error, meetings } = useMeetings();

  if (loading) return <div className="mt-4 text-sm text-slate-400">Loading...</div>;
  if (error) return <div className="mt-4 text-sm text-red-600">Could not load meetings</div>;

  if (!meetings || meetings.length === 0) {
    return (
      <div className={summary ? "mt-3" : "rounded-lg border border-dashed border-slate-200 py-8 text-center"}>
        {summary ? (
          <p className="text-2xl font-bold text-slate-950">0</p>
        ) : (
          <p className="text-sm text-slate-500">No meetings found.</p>
        )}
      </div>
    );
  }

  if (summary) {
    return (
      <div className="mt-3">
        <p className="text-2xl font-bold text-slate-950">{meetings.length}</p>
        <p className="text-xs text-slate-500">total meetings</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100">
      {meetings.map((meeting) => {
        const meetingTitle = meeting.title || meeting.meetingName || "Meeting";
        const meetingInitials = (meeting.title || "M").slice(0, 2).toUpperCase();
        const meetingDate = meeting.date || "Date not set";
        const meetingTime = meeting.time ? ` • ${meeting.time}` : "";

        return (
          <div key={meeting.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E7F6F5] text-xs font-bold text-[#087E7A]">
              {meetingInitials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-slate-900">{meetingTitle}</p>
              <p className="mt-0.5 text-xs text-slate-500">{meetingDate}{meetingTime}</p>
            </div>
            {meeting.location && <p className="hidden text-xs text-slate-500 md:block">{meeting.location}</p>}
          </div>
        );
      })}
    </div>
  );
}
