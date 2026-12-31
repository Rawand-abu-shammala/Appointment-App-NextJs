"use client"
import React, { use, useEffect, useState } from 'react'
import MeetingDataTime from '../_components/MeetingDataTime'
import { doc, getDoc, collection, query, where, getDocs, limit } from "firebase/firestore";
import { db } from '@/lib/confing/FirebaseConfing';


function SharedEventMeeting({ params }) {
    const [loadState, setLoadState] = useState({ status: 'loading' });
    const { meeting: meetingName, eventId } = use(params);

    useEffect(() => {
      if (!meetingName || !eventId) return;

      let cancelled = false;
      async function loadMeetingAndEventDetails() {
        try {
          const eventSnapshot = await getDoc(doc(db, "Event", eventId));
          if (!eventSnapshot.exists()) {
            if (!cancelled) setLoadState({ status: 'unavailable', eventId, meetingName });
            return;
          }
          const event = eventSnapshot.data();
          let meeting;

          if (event?.mettingId) {
            const meetingSnapshot = await getDoc(event.mettingId);
            meeting = meetingSnapshot.exists() ? meetingSnapshot.data() : undefined;
          }

          if (!meeting && event?.createdBy) {
            const ownerMeetingQuery = query(
              collection(db, "Meeting"),
              where("meetingName", "==", meetingName),
              where("email", "==", event.createdBy),
              limit(1)
            );
            const querySnapshot = await getDocs(ownerMeetingQuery);
            meeting = querySnapshot.docs[0]?.data();
          } else if (!meeting && !event?.createdBy) {
            const legacyMeetingQuery = query(
              collection(db, "Meeting"),
              where("meetingName", "==", meetingName),
              limit(1)
            );
            const querySnapshot = await getDocs(legacyMeetingQuery);
            meeting = querySnapshot.docs[0]?.data();
          }

          if (cancelled) return;
          const hasAvailableDay = meeting?.daysAvailable &&
            typeof meeting.daysAvailable === 'object' &&
            Object.values(meeting.daysAvailable).some(Boolean);
          if (
            !meeting ||
            typeof meeting.meetingName !== 'string' || !meeting.meetingName.trim() ||
            typeof meeting.email !== 'string' || !meeting.email.trim() ||
            !hasAvailableDay ||
            !Number.isFinite(event.duration) || event.duration <= 0
          ) {
            setLoadState({ status: 'invalid', eventId, meetingName });
            return;
          }
          setLoadState({ status: 'success', eventId, meetingName, eventInfo: event, meetingInfo: meeting });
        } catch (error) {
          if (!cancelled) {
            console.error("Failed to load meeting details:", error);
            setLoadState({ status: 'error', eventId, meetingName });
          }
        }
      }

      loadMeetingAndEventDetails();
      return () => {
        cancelled = true;
      };
    }, [eventId, meetingName]);

  
    const stateMatchesRoute = loadState.eventId === eventId && loadState.meetingName === meetingName;
    if (!stateMatchesRoute || loadState.status === 'loading') {
      return <div className="mx-5 mt-20 rounded-lg border p-7 text-center text-gray-600 md:mx-26 lg:mx-55" role="status">Loading booking details...</div>;
    }
    if (loadState.status === 'unavailable') {
      return <div className="mx-5 mt-20 rounded-lg border p-7 text-center text-gray-600 md:mx-26 lg:mx-55">This booking link is unavailable or invalid.</div>;
    }
    if (loadState.status === 'invalid') {
      return <div className="mx-5 mt-20 rounded-lg border p-7 text-center text-gray-600 md:mx-26 lg:mx-55">This meeting is not available for booking right now.</div>;
    }
    if (loadState.status === 'error') {
      return <div className="mx-5 mt-20 rounded-lg border p-7 text-center text-gray-600 md:mx-26 lg:mx-55" role="alert">We couldn’t load this booking page. Please try again later.</div>;
    }
    return <MeetingDataTime eventInfo={loadState.eventInfo} meetingInfo={loadState.meetingInfo}/>;
}

export default SharedEventMeeting

