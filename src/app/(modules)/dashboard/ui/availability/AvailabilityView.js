"use client";
import React from "react";
import useAvailability from "../../hooks/useAvailability";

export default function AvailabilityView({ summary = false }) {
  const { loading, error, availability } = useAvailability();

  if (loading) return <div className="mt-4 text-sm text-slate-400">Loading...</div>;
  if (error) return <div className="mt-4 text-sm text-red-600">Could not load availability</div>;

  if (!availability || availability.length === 0) {
    return (
      <div className={summary ? "mt-3" : "rounded-lg border border-dashed border-slate-200 py-8 text-center"}>
        {summary ? (
          <p className="text-2xl font-bold text-slate-950">Not set</p>
        ) : (
          <p className="text-sm text-slate-500">No availability set yet.</p>
        )}
      </div>
    );
  }

  if (summary) {
    return (
      <div className="mt-3">
        <p className="text-2xl font-bold text-slate-950">{availability.length}</p>
        <p className="text-xs text-slate-500">available periods</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {availability.map((item) => {
        const availabilityDate = item.date || "Availability";
        const availabilityDetails = item.notes || item.time || "Available";

        return (
          <div key={item.id} className="rounded-lg border border-slate-200 p-4">
            <p className="font-semibold text-slate-900">{availabilityDate}</p>
            <p className="mt-1 text-sm text-slate-500">{availabilityDetails}</p>
          </div>
        );
      })}
    </div>
  );
}
