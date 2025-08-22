"use client"

import { useEffect, useState } from "react"
import { Clock, AlertTriangle } from "lucide-react"

interface ExamTimerProps {
  timeRemaining: number
  onTimeUp: () => void
}

export function ExamTimer({ timeRemaining, onTimeUp }: ExamTimerProps) {
  const [time, setTime] = useState(timeRemaining)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          onTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [onTimeUp])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`
  }

  const isLowTime = time < 300 // Less than 5 minutes
  const isCriticalTime = time < 60 // Less than 1 minute

  return (
    <div
      className={`flex items-center px-4 py-2 rounded-xl font-mono text-lg font-bold ${
        isCriticalTime
          ? "bg-red-100 text-red-800"
          : isLowTime
            ? "bg-yellow-100 text-yellow-800"
            : "bg-blue-100 text-blue-800"
      }`}
    >
      {isCriticalTime ? <AlertTriangle className="h-5 w-5 mr-2 animate-pulse" /> : <Clock className="h-5 w-5 mr-2" />}
      {formatTime(time)}
    </div>
  )
}
