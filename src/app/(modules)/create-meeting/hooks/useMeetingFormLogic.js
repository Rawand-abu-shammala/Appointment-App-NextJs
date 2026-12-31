"use client"
import { useMemo, useState } from "react"
import { collection, doc, getDoc, getFirestore, setDoc, updateDoc } from "firebase/firestore"
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs"
import { app } from "@/lib/confing/FirebaseConfing" 
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export function useMeetingFormLogic() {
  const [program, setProgram] = useState()
  const [meetingName, setMeeting] = useState()
  const [duration, setDuration] = useState(30)
  const [programsURL, setProgramsURL] = useState()
  const [date, setDate] = useState()
  const [selectedTime, setSelectedTime] = useState()
  const [daysAvailable, setDaysAvailable] = useState({})
  const [isCreatingMeeting, setIsCreatingMeeting] = useState(false)

  const router = useRouter()
  const db = getFirestore(app)
  const { user } = useKindeBrowserClient()

  const formValue = useMemo(() => ({
    program,
    meetingName,
    duration,
    programsURL,
    date,
    selectedTime,
  }), [program, meetingName, duration, programsURL, date, selectedTime])

  const onDateChange = (selectedDate) => {
    setDate(selectedDate)
  }

  const onDurationChange = (nextDuration) => {
    setDuration(nextDuration)
    setSelectedTime(undefined)
  }

  const onAvailabilityChange = (day) => {
    setDaysAvailable((current) => ({ ...current, [day]: !current[day] }))
  }

  const buildDocData = (eventId, meetingRef) => {
    const raw = {
      id: eventId,
      date: date ?? new Date().toISOString(),
      selectedTime,
      program,
      meetingName,
      duration,
      programsURL,
      mettingId: meetingRef,
      createdBy: user.email,
    }
    return Object.fromEntries(Object.entries(raw).filter(([_, v]) => v !== undefined))
  }

  const onCreateMeeting = async () => {
    if (isCreatingMeeting) return
    try {
      if (!user?.email) {
        toast.error("Sign in before creating a meeting.")
        return
      }

      const meetingRef = doc(db, "Meeting", user.email)
      const meetingSnapshot = await getDoc(meetingRef)
      const meetingConfig = meetingSnapshot.exists() ? meetingSnapshot.data() : undefined
      const selectedDays = Object.fromEntries(
        ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
          .map((day) => [day, Boolean(daysAvailable[day])])
      )
      const hasAvailableDay = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
        .some((day) => selectedDays[day])

      if (
        !meetingConfig ||
        meetingConfig.email !== user.email ||
        !meetingConfig.meetingName ||
        !hasAvailableDay
      ) {
        toast.error("Select at least one available weekday and complete your meeting setup before creating a booking link.")
        return
      }

      setIsCreatingMeeting(true)
      await updateDoc(meetingRef, { daysAvailable: selectedDays })

      const eventRef = doc(collection(db, "Event"))
      const data = buildDocData(eventRef.id, meetingRef)
      await setDoc(eventRef, data)

      const bookingUrl = `${window.location.origin}/${encodeURIComponent(meetingName)}/${eventRef.id}`
      toast.success("New meeting added", {
        description: bookingUrl,
        action: {
          label: "Copy link",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(bookingUrl)
              toast.success("Booking link copied")
            } catch {
              toast.error("Could not copy the booking link.")
            }
          },
        },
      })
      router.push("/dashboard#meetings")
    } catch (err) {
      console.error("create meeting error:", err)
      toast.error("Could not save availability or create the meeting. Please try again.")
    } finally {
      setIsCreatingMeeting(false)
    }
  }

  return {
    program,
    setProgram,
    meetingName,
    setMeeting,
    duration,
    setDuration: onDurationChange,
    programsURL,
    setProgramsURL,
    date,
    setDate,
    onDateChange,
    setSelectedTime,
    daysAvailable,
    onAvailabilityChange,
    isCreatingMeeting,
    formValue,
    onCreateMeeting,
  }
}
