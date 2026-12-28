"use client";
import React from "react";

export default function AvailabilitySummary({ availability }) {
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
