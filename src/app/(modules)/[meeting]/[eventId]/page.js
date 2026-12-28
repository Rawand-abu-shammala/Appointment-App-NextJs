"use client"
import React, { use, useEffect, useState } from 'react'
import MeetingDataTime from '../_components/MeetingDataTime'
import { doc, getDoc, collection, query, where, getDocs, limit } from "firebase/firestore";
import { db } from '@/lib/confing/FirebaseConfing';


function SharedEventMeeting({ params }) {
    const [meetingInfo, setMeetingInfo] = useState();
    const [eventInfo, setEventInfo] = useState();
    const { meeting: meetingName, eventId } = use(params);

    useEffect(() => {
      if (!meetingName || !eventId) return;

      let cancelled = false;
      async function loadMeetingAndEventDetails() {
        try {
          const eventSnapshot = await getDoc(doc(db, "Event", eventId));
          const event = eventSnapshot.exists() ? eventSnapshot.data() : undefined;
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
          setMeetingInfo(meeting);
          setEventInfo(event);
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

