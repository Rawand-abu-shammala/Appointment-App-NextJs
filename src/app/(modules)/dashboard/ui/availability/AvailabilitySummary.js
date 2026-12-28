"use client";
import React from "react";

export default function AvailabilitySummary({ availability, loading, error }) {
  if (loading) return <div className="mt-4 text-sm text-slate-400">Loading...</div>;
  if (error) return <div className="mt-4 text-sm text-red-600">Could not load availability</div>;

  if (!availability || availability.length === 0) {
    return (
      <div className="mt-3">
        <p className="text-2xl font-bold text-slate-950">Not set</p>
      </div>
    );
  }

  return (
    <div className="mt-3">
      <p className="text-2xl font-bold text-slate-950">{availability.length}</p>
      <p className="text-xs text-slate-500">available periods</p>
    </div>
  );
}
