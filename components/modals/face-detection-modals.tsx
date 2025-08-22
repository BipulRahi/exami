"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, EyeOff, Users, Lightbulb, Wifi } from "lucide-react"

interface FaceNotDetectedModalProps {
  open: boolean
  onClose: () => void
  strikes: number
  onContinue: () => void
}

export function FaceNotDetectedModal({ open, onClose, strikes, onContinue }: FaceNotDetectedModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="rounded-3xl max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-red-600 text-xl">
            <EyeOff className="h-6 w-6" />
            <span>Face Not Detected</span>
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Our monitoring system cannot detect your face. Please adjust your position.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Alert className="rounded-2xl border-red-200 bg-red-50">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong>Strike {strikes + 1}/3:</strong> Face detection is required during the exam.
            </AlertDescription>
          </Alert>

          <div className="bg-gray-50 p-4 rounded-2xl">
            <h4 className="font-semibold text-gray-800 mb-2">Quick Fixes:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Position your face in the center of the camera</li>
              <li>• Ensure adequate lighting</li>
              <li>• Remove any obstructions</li>
              <li>• Sit closer to the camera</li>
            </ul>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                strikes >= 2 ? "bg-red-600" : strikes >= 1 ? "bg-yellow-600" : "bg-gray-400"
              }`}
              style={{ width: `${((strikes + 1) / 3) * 100}%` }}
            />
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onContinue} className="w-full rounded-2xl">
            I'm Ready - Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface LowLightModalProps {
  open: boolean
  onClose: () => void
  onContinue: () => void
}

export function LowLightModal({ open, onClose, onContinue }: LowLightModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="rounded-3xl max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-yellow-600 text-xl">
            <Lightbulb className="h-6 w-6" />
            <span>Low Light Detected</span>
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            The lighting conditions are not optimal for face detection.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Alert className="rounded-2xl border-yellow-200 bg-yellow-50">
            <Lightbulb className="h-5 w-5 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Poor lighting may affect face detection accuracy during your exam.
            </AlertDescription>
          </Alert>

          <div className="bg-yellow-50 p-4 rounded-2xl">
            <h4 className="font-semibold text-yellow-800 mb-2">Improve Lighting:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Move to a well-lit area</li>
              <li>• Turn on room lights</li>
              <li>• Face a window for natural light</li>
              <li>• Avoid backlighting</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1 rounded-2xl bg-transparent">
            Adjust Lighting
          </Button>
          <Button onClick={onContinue} className="flex-1 rounded-2xl">
            Continue Anyway
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface MultipleFacesModalProps {
  open: boolean
  onClose: () => void
  onContinue: () => void
}

export function MultipleFacesModal({ open, onClose, onContinue }: MultipleFacesModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="rounded-3xl max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-orange-600 text-xl">
            <Users className="h-6 w-6" />
            <span>Multiple Faces Detected</span>
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            More than one person has been detected in the camera frame.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Alert className="rounded-2xl border-orange-200 bg-orange-50">
            <Users className="h-5 w-5 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <strong>Security Alert:</strong> Only the registered student should be visible during the exam.
            </AlertDescription>
          </Alert>

          <div className="bg-orange-50 p-4 rounded-2xl">
            <h4 className="font-semibold text-orange-800 mb-2">Required Actions:</h4>
            <ul className="text-sm text-orange-700 space-y-1">
              <li>• Ensure you are alone in the room</li>
              <li>• Remove any reflective surfaces</li>
              <li>• Check for people in the background</li>
              <li>• Adjust camera angle if needed</li>
            </ul>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onContinue} className="w-full rounded-2xl">
            I'm Alone - Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface FaceDetectionServiceUnavailableModalProps {
  open: boolean
  onClose: () => void
  onRetry: () => void
}

export function FaceDetectionServiceUnavailableModal({
  open,
  onClose,
  onRetry,
}: FaceDetectionServiceUnavailableModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="rounded-3xl max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-red-600 text-xl">
            <Wifi className="h-6 w-6" />
            <span>Service Unavailable</span>
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Face detection service is temporarily unavailable.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Alert className="rounded-2xl border-red-200 bg-red-50">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <AlertDescription className="text-red-800">
              Unable to connect to face detection service. This may affect exam security.
            </AlertDescription>
          </Alert>

          <div className="bg-gray-50 p-4 rounded-2xl">
            <h4 className="font-semibold text-gray-800 mb-2">What you can do:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Check your internet connection</li>
              <li>• Try refreshing the page</li>
              <li>• Contact technical support</li>
              <li>• Wait a few minutes and retry</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1 rounded-2xl bg-transparent">
            Cancel Exam
          </Button>
          <Button onClick={onRetry} className="flex-1 rounded-2xl">
            Retry Service
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
