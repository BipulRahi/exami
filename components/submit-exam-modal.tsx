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
import { AlertTriangle, CheckCircle } from "lucide-react"

interface SubmitExamModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  answeredCount: number
  totalQuestions: number
}

export function SubmitExamModal({ open, onClose, onConfirm, answeredCount, totalQuestions }: SubmitExamModalProps) {
  const unansweredCount = totalQuestions - answeredCount

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            {unansweredCount > 0 ? (
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            ) : (
              <CheckCircle className="h-5 w-5 text-green-600" />
            )}
            <span>Submit Exam</span>
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to submit your exam? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-xl">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Answered:</span>
                <span className="ml-2 text-green-600">{answeredCount}</span>
              </div>
              <div>
                <span className="font-medium">Unanswered:</span>
                <span className="ml-2 text-red-600">{unansweredCount}</span>
              </div>
            </div>
          </div>

          {unansweredCount > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-800">
                    You have {unansweredCount} unanswered question{unansweredCount > 1 ? "s" : ""}
                  </p>
                  <p className="text-sm text-yellow-700 mt-1">Unanswered questions will be marked as incorrect.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="rounded-xl bg-transparent">
            Review Answers
          </Button>
          <Button onClick={onConfirm} className="rounded-xl">
            Submit Exam
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
