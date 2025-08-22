"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { StudentLayout } from "@/components/student-layout"
import { Clock, BookOpen, Trophy, AlertTriangle, CheckCircle } from "lucide-react"
import { useParams, useRouter } from "next/navigation"

const mockExam = {
  id: 1,
  title: "Mathematics Final Exam",
  subject: "Mathematics",
  duration: 120,
  totalMarks: 100,
  startTime: "2024-01-15T10:00:00Z",
  instructions: [
    "Ensure you have a stable internet connection",
    "Keep your face visible to the camera at all times",
    "Do not switch tabs or applications during the exam",
    "Any suspicious activity will be flagged as cheating",
    "You have 3 strikes before the exam is terminated",
  ],
  cheatingDetectionEnabled: true,
}

export default function ExamWaitingRoom() {
  const params = useParams()
  const router = useRouter()
  const [timeUntilStart, setTimeUntilStart] = useState(300) // 5 minutes in seconds
  const [canStart, setCanStart] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeUntilStart((prev) => {
        if (prev <= 1) {
          setCanStart(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleStartExam = () => {
    router.push(`/student/exam/${params.id}`)
  }

  return (
    <StudentLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">{mockExam.title}</h1>
          <p className="text-gray-600 mt-2">Please review the instructions before starting</p>
        </div>

        {/* Countdown Timer */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-8 text-center">
            {!canStart ? (
              <>
                <Clock className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Exam starts in</h2>
                <div className="text-6xl font-bold text-blue-600 mb-4">{formatTime(timeUntilStart)}</div>
                <p className="text-gray-600">Please wait for the exam to begin</p>
              </>
            ) : (
              <>
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Exam is ready to start!</h2>
                <Button onClick={handleStartExam} size="lg" className="rounded-xl">
                  Start Exam
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Exam Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle>Exam Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center">
                <BookOpen className="h-5 w-5 text-gray-500 mr-3" />
                <div>
                  <p className="font-medium">Subject</p>
                  <p className="text-gray-600">{mockExam.subject}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-gray-500 mr-3" />
                <div>
                  <p className="font-medium">Duration</p>
                  <p className="text-gray-600">{mockExam.duration} minutes</p>
                </div>
              </div>
              <div className="flex items-center">
                <Trophy className="h-5 w-5 text-gray-500 mr-3" />
                <div>
                  <p className="font-medium">Total Marks</p>
                  <p className="text-gray-600">{mockExam.totalMarks}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle>Security Features</CardTitle>
            </CardHeader>
            <CardContent>
              {mockExam.cheatingDetectionEnabled ? (
                <Alert className="rounded-xl border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Face detection and cheating prevention is enabled for this exam.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert className="rounded-xl border-gray-200 bg-gray-50">
                  <AlertTriangle className="h-4 w-4 text-gray-600" />
                  <AlertDescription className="text-gray-800">
                    This exam does not have cheating detection enabled.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="rounded-2xl shadow-lg">
          <CardHeader>
            <CardTitle>Important Instructions</CardTitle>
            <CardDescription>Please read carefully before starting the exam</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {mockExam.instructions.map((instruction, index) => (
                <li key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{instruction}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {mockExam.cheatingDetectionEnabled && (
          <Alert className="rounded-xl border-yellow-200 bg-yellow-50">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              <strong>Warning:</strong> This exam uses advanced cheating detection. Any suspicious activity will result
              in strikes. Three strikes will automatically terminate your exam.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </StudentLayout>
  )
}
