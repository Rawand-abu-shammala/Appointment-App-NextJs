"use client";
import { useEffect, useState } from "react";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { getUpcomingMeetings } from "../services/meetingService";

export default function useUpcoming() {
  const { user } = useKindeBrowserClient();
  const [upcoming, setUpcoming] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      if (!user?.email) {
        if (mounted) {
          setUpcoming([]);
          setLoading(false);
        }
        return;
      }
      try {
        const data = await getUpcomingMeetings(user.email);
        if (mounted) setUpcoming(data);
      } catch (err) {
        if (mounted) setError(err.message || "Failed to load upcoming meetings");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [user?.email]);

  return { upcoming, loading, error };
}
