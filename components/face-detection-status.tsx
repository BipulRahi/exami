"use client"

import { Badge } from "@/components/ui/badge"
import { Eye, EyeOff, AlertTriangle } from "lucide-react"

interface FaceDetectionStatusProps {
  detected: boolean
  strikes: number
}

export function FaceDetectionStatus({ detected, strikes }: FaceDetectionStatusProps) {
  const getStatusColor = () => {
    if (strikes >= 2) return "bg-red-100 text-red-800"
    if (strikes >= 1) return "bg-yellow-100 text-yellow-800"
    if (detected) return "bg-green-100 text-green-800"
    return "bg-red-100 text-red-800"
  }

  const getIcon = () => {
    if (strikes >= 2) return <AlertTriangle className="h-4 w-4" />
    if (detected) return <Eye className="h-4 w-4" />
    return <EyeOff className="h-4 w-4" />
  }

  const getStatusText = () => {
    if (strikes >= 2) return "Critical"
    if (strikes >= 1) return "Warning"
    if (detected) return "Face Detected"
    return "No Face"
  }

  return (
    <div className="flex items-center space-x-2">
      <Badge className={`rounded-full ${getStatusColor()}`}>
        <div className="flex items-center space-x-1">
          {getIcon()}
          <span>{getStatusText()}</span>
        </div>
      </Badge>
      {strikes > 0 && (
        <Badge variant="outline" className="rounded-full">
          Strikes: {strikes}/3
        </Badge>
      )}
    </div>
  )
}
