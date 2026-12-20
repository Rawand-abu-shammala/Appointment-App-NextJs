"use client"
import React from "react"
import MeetingFormUI from "./_components/MeetingFormUI"
import PreviewMeetingUI from "./_components/PreviewMeetingUI"
import { useMeetingFormLogic } from "./hooks/useMeetingFormLogic"
import { usePreviewMeetingLogic } from "./hooks/usePreviewMeetingLogic"

export default function CreateMeeting() {
  const meeting = useMeetingFormLogic()
  const preview = usePreviewMeetingLogic({ formValue: meeting.formValue })

  return (
    <div className="grid md:grid-cols-3 grid-cols-1">
      <div className="p-3 shadow-md border border-slate-300 h-screen">
        <MeetingFormUI {...meeting} />
      </div>

      <div className="col-span-2">
        <PreviewMeetingUI {...preview} onDateChange={meeting.onDateChange} onTimeChange={meeting.setSelectedTime} />
      </div>
    </div>
  )
}
