"use client";
import React from "react";
import Link from "next/link";
import { CalendarDays, Clock3, Plus, Users } from "lucide-react";
import useAvailability from "./hooks/useAvailability";
import useMeetings from "./hooks/useMeetings";
import useUpcoming from "./hooks/useUpcoming";
import AvailabilityView from "./ui/availability/AvailabilityView";
import MeetingEventList from "./ui/meeting-list/MeetingEventList";
import UpcomingMeeting from "./ui/schedule-meeting/UpcomingMeeting";
import AvailabilitySummary from "./ui/availability/AvailabilitySummary";
import MeetingSummary from "./ui/meeting-list/MeetingSummary";
import UpcomingMeetingSummary from "./ui/schedule-meeting/UpcomingMeetingSummary";

export default function DashboardPage() {
  const {
    availability,
    loading: availabilityLoading,
    error: availabilityError,
  } = useAvailability();
  const {
    meetings,
    loading: meetingsLoading,
    error: meetingsError,
  } = useMeetings();
  const {
    upcoming,
    loading: upcomingLoading,
    error: upcomingError,
  } = useUpcoming();

  return (
    <div className="space-y-7">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-medium text-[#039C96]">Overview</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Your dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your availability and meetings in one place.
          </p>
        </div>
        <Link
          href="/create-meeting"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#039C96] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#087E7A]"
        >
          <Plus size={17} />
          Create meeting
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-[#E7F6F5] p-2 text-[#039C96]">
              <CalendarDays size={20} />
            </div>
            <span className="text-xs font-medium text-slate-400">Availability</span>
          </div>
          <AvailabilitySummary
            availability={availability}
            loading={availabilityLoading}
            error={availabilityError}
          />
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-amber-50 p-2 text-[#C78A12]">
              <Users size={20} />
            </div>
            <span className="text-xs font-medium text-slate-400">Meetings</span>
          </div>
          <MeetingSummary meetings={meetings} loading={meetingsLoading} error={meetingsError} />
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
              <Clock3 size={20} />
            </div>
            <span className="text-xs font-medium text-slate-400">Upcoming</span>
          </div>
          <UpcomingMeetingSummary upcoming={upcoming} loading={upcomingLoading} error={upcomingError} />
        </article>
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <section id="meetings" className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">Your meetings</h2>
              <p className="mt-0.5 text-xs text-slate-500">All scheduled meetings</p>
            </div>
            <Link href="/create-meeting" className="text-sm font-semibold text-[#039C96] hover:text-[#087E7A]">
              New meeting
            </Link>
          </div>
          <div className="p-5">
            <MeetingEventList
              meetings={meetings}
              loading={meetingsLoading}
              error={meetingsError}
            />
          </div>
        </section>

        <section id="upcoming" className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-bold text-slate-900">Upcoming</h2>
            <p className="mt-0.5 text-xs text-slate-500">Next scheduled meetings</p>
          </div>
          <div className="p-5">
            <UpcomingMeeting
              upcoming={upcoming}
              loading={upcomingLoading}
              error={upcomingError}
            />
          </div>
        </section>
      </div>

      <section id="availability" className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="font-bold text-slate-900">Availability</h2>
          <p className="mt-0.5 text-xs text-slate-500">Times when people can schedule with you</p>
        </div>
        <div className="p-5">
          <AvailabilityView
            availability={availability}
            loading={availabilityLoading}
            error={availabilityError}
          />
        </div>
      </section>
    </div>
  );
}
