"use client";
import { useEffect, useState } from "react";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { getMeetings } from "../services/meetingService";

export default function useMeetings() {
  const { user } = useKindeBrowserClient();
  const [meetings, setMeetings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      if (!user?.email) {
        if (mounted) {
          setMeetings([]);
          setLoading(false);
        }
        return;
      }
      try {
        const data = await getMeetings(user.email);
        if (mounted) setMeetings(data);
      } catch (err) {
        if (mounted) setError(err.message || "Failed to load meetings");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [user?.email]);

  return { meetings, loading, error };
}
