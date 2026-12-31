import { db } from "@/lib/confing/FirebaseConfing";
import { collection, getDocs, limit, orderBy, query, Timestamp, where } from "firebase/firestore";

export async function getMeetings(userEmail) {
  const eventsQuery = query(
    collection(db, "Event"),
    where("createdBy", "==", userEmail)
  );
  const snapshot = await getDocs(eventsQuery);
  return snapshot.docs
    .map((document) => {
      const event = document.data();
      const date = event.date?.toDate
        ? event.date.toDate()
        : event.date
          ? new Date(event.date)
          : null;
      const time = typeof event.time === "string" && event.time.trim()
        ? event.time
        : typeof event.selectedTime === "string" && event.selectedTime.trim()
          ? event.selectedTime
          : "";
      return {
        id: document.id,
        ...event,
        time,
        date: date && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat("en-GB").format(date) : "Date not set",
        _sortDate: date && !Number.isNaN(date.getTime()) ? date.getTime() : 0,
      };
    })
    .sort((a, b) => b._sortDate - a._sortDate)
    .map(({ _sortDate, ...event }) => event);
}

export async function getUpcomingMeetings(userEmail) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const timestampQuery = query(
    collection(db, "ScheduledMeeting"),
    where("meetingEmail", "==", userEmail),
    where("selectedDate", ">=", Timestamp.fromDate(today)),
    orderBy("selectedDate", "asc"),
    limit(100)
  );
  const isoQuery = query(
    collection(db, "ScheduledMeeting"),
    where("meetingEmail", "==", userEmail),
    where("selectedDate", ">=", today.toISOString()),
    orderBy("selectedDate", "asc"),
    limit(100)
  );
  const [timestampSnapshot, isoSnapshot] = await Promise.all([
    getDocs(timestampQuery),
    getDocs(isoQuery),
  ]);
  const bookings = [...timestampSnapshot.docs, ...isoSnapshot.docs]
    .map((document) => {
      const booking = document.data();
      const date = booking.selectedDate?.toDate
        ? booking.selectedDate.toDate()
        : booking.selectedDate
          ? new Date(booking.selectedDate)
          : null;
      const [time, period] = (booking.selectedTime || "").split(" ");
      const [hours, minutes] = time.split(":").map(Number);
      if (date && Number.isFinite(hours) && Number.isFinite(minutes)) {
        const normalizedHours = period === "PM" && hours !== 12
          ? hours + 12
          : period === "AM" && hours === 12
            ? 0
            : hours;
        date.setHours(normalizedHours, minutes, 0, 0);
      }
      return { id: document.id, ...booking, date, time: booking.selectedTime };
    })
    .filter((booking) => booking.date && !Number.isNaN(booking.date.getTime()) && booking.date >= now)
    .sort((a, b) => a.date - b.date);

  return bookings
    .filter((booking, index, all) => all.findIndex((item) => item.id === booking.id) === index)
    .slice(0, 10);
}
