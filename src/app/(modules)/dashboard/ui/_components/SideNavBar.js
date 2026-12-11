"use client";
import React from "react";
import Link from "next/link";

export default function SideNavBar() {
  return (
    <nav>
      <div style={{ fontWeight: 700, marginBottom: 12 }}>App</div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ marginBottom: 8 }}><Link href="/dashboard">Overview</Link></li>
        <li style={{ marginBottom: 8 }}><Link href="/dashboard/availability">Availability</Link></li>
        <li style={{ marginBottom: 8 }}><Link href="/dashboard/meeting-list">Meetings</Link></li>
        <li><Link href="/dashboard/schedule-meeting">Schedule</Link></li>
      </ul>
    </nav>
  );
}