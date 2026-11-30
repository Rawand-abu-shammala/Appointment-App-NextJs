// app/(modules)/[meeting]/hooks/useMeetingDataTime.js
import { useMemo, useState } from "react";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { app } from '@/lib/confing/FirebaseConfing';
import { toast } from 'sonner';
import { format } from 'date-fns';

export function useMeetingDataTime(eventInfo, meetingInfo) {
  const [date, setDate] = useState(new Date());
  const [enabletimeSlotes, setEnabletimeSlotes] = useState(false);

  const [selectedTime, setSelectedTime] = useState();
  const [step, setStep] = useState(1);

  const [note, setNote] = useState();
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const db = getFirestore(app);

  const timeSlotes = useMemo(() => {
    const interval = eventInfo?.duration;
    if (!Number.isFinite(interval) || interval <= 0) return [];

    const startTime = 8 * 60;
    const endTime = 22 * 60;
    const totalSlots = Math.floor((endTime - startTime) / interval);
    return Array.from({ length: totalSlots }, (_, i) => {
      const totalMinutes = startTime + i * interval;
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      const formattedHours = hours > 12 ? hours - 12 : hours;
      const period = hours >= 12 ? 'PM' : 'AM';
      return `${String(formattedHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
    });
  }, [eventInfo?.duration]);

  const handleDate = (d) => {
    setDate(d);
    const dateFormat = format(d, "EEEE").toLowerCase();
    if (meetingInfo?.daysAvailable?.[dateFormat]) {
      setEnabletimeSlotes(true);
    } else {
      setEnabletimeSlotes(false);
    }
  };

  const handleScheduledMeeting = async () => {
    await setDoc(doc(db, "ScheduledMeeting", String(Date.now())), {
      meetingName: meetingInfo.meetingName,
      meetingEmail: meetingInfo.email,
      selectedTime: selectedTime,
      selectedDate: date,
      formatedDate: format(date, "PPP"),
      formatedTime: format(date, "t"),
      duration: eventInfo.duration,
      name: name,
      email: email,
      note: note,
    }).then((resp) => {
      toast("Meeting Scheduled Successfully");
    });
  };

  return {
    // state values
    date,
    timeSlotes,
    enabletimeSlotes,
    selectedTime,
    step,
    note,
    name,
    email,

    // setters (only those used by UI)
    setSelectedTime,
    setStep,
    setName,
    setEmail,
    setNote,

    // actions
    handleDate,
    handleScheduledMeeting,
  };
}