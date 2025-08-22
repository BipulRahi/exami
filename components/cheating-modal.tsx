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
import { AlertTriangle, Eye } from "lucide-react"

interface CheatingModalProps {
  open: boolean
  onClose: () => void
  reason: string
  strikes: number
  onStrike: () => void
}

export function CheatingModal({ open, onClose, reason, strikes, onStrike }: CheatingModalProps) {
  const handleContinue = () => {
    onStrike()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            <span>Suspicious Activity Detected</span>
          </DialogTitle>
          <DialogDescription>Our monitoring system has detected potential cheating behavior.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Alert className="rounded-xl border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong>Reason:</strong> {reason}
            </AlertDescription>
          </Alert>

          <div className="bg-gray-50 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="font-medium">Current Strikes:</span>
              <div className="flex items-center space-x-2">
                <span
                  className={`text-lg font-bold ${
                    strikes >= 2 ? "text-red-600" : strikes >= 1 ? "text-yellow-600" : "text-gray-600"
                  }`}
                >
                  {strikes + 1}/3
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  strikes >= 2 ? "bg-red-600" : strikes >= 1 ? "bg-yellow-600" : "bg-gray-400"
                }`}
                style={{ width: `${((strikes + 1) / 3) * 100}%` }}
              />
            </div>
          </div>

          {strikes >= 2 ? (
            <Alert className="rounded-xl border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                <strong>Final Warning:</strong> One more strike will result in automatic exam termination.
              </AlertDescription>
            </Alert>
          ) : (
            <Alert className="rounded-xl border-yellow-200 bg-yellow-50">
              <Eye className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                Please ensure your face is visible and avoid suspicious activities to continue the exam.
              </AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter>
          <Button onClick={handleContinue} className="w-full rounded-xl">
            I Understand - Continue Exam
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
