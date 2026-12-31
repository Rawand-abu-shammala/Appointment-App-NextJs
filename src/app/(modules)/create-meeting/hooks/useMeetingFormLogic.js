"use client"
import { useMemo, useState } from "react"
import { collection, doc, getDoc, getFirestore, setDoc } from "firebase/firestore"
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
    try {
      if (!user?.email) {
        toast.error("Sign in before creating a meeting.")
        return
      }

      const meetingRef = doc(db, "Meeting", user.email)
      const meetingSnapshot = await getDoc(meetingRef)
      const meetingConfig = meetingSnapshot.exists() ? meetingSnapshot.data() : undefined
      const hasSignedInEmail = Boolean(user.email)
      const meetingDocumentExists = meetingSnapshot.exists()
      const storedEmailMatches = meetingConfig?.email === user.email
      const meetingNamePresent = Boolean(
        typeof meetingConfig?.meetingName === "string" && meetingConfig.meetingName.trim()
      )
      console.info("Meeting setup validation", {
        hasSignedInEmail,
        meetingDocumentExists,
        storedEmailMatches,
        meetingNamePresent,
      })

      if (
        !meetingConfig ||
        !storedEmailMatches ||
        !meetingNamePresent
      ) {
        if (!meetingDocumentExists) {
          toast.error("Your meeting setup was not found. Complete meeting setup before creating a booking link.")
        } else if (!storedEmailMatches) {
          toast.error("Your meeting setup does not match your signed-in account. Please complete meeting setup again.")
        } else {
          toast.error("Your meeting setup is missing a meeting name. Please complete meeting setup again.")
        }
        return
      }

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
      toast.error("Failed to create meeting")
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
    formValue,
    onCreateMeeting,
  }
}
