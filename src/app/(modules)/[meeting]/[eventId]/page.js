"use client"
import React, { useEffect, useState } from 'react'
import MeetingDataTime from '../_components/MeetingDataTime'
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db } from '@/lib/confing/FirebaseConfing';


function SharedEventMeeting({ params }) {
    const [meetingInfo, setMeetingInfo] = useState();
    const [eventInfo, setEventInfo] = useState();
    const meetingName = params?.meeting;
    const eventId = params?.eventId;

    useEffect(() => {
      if (!meetingName || !eventId) return;

      let cancelled = false;
      async function loadMeetingAndEventDetails() {
        try {
          const meetingQuery = query(
            collection(db, "Meeting"),
            where("meetingName", "==", meetingName)
          );
          const [querySnapshot, eventSnapshot] = await Promise.all([
            getDocs(meetingQuery),
            getDoc(doc(db, "Event", eventId)),
          ]);

          if (cancelled) return;
          setMeetingInfo(querySnapshot.docs[0]?.data());
          setEventInfo(eventSnapshot.exists() ? eventSnapshot.data() : undefined);
        } catch (error) {
          if (!cancelled) console.error("Failed to load meeting details:", error);
        }
      }

      loadMeetingAndEventDetails();
      return () => {
        cancelled = true;
      };
    }, [eventId, meetingName]);

  
  return (
    <div>

      <MeetingDataTime eventInfo={eventInfo} meetingInfo={meetingInfo}/>
    </div>
  )
}

export default SharedEventMeeting

