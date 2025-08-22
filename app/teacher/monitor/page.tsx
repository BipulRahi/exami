"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TeacherLayout } from "@/components/teacher-layout"
import { Eye, EyeOff, AlertTriangle, Users, Clock, RefreshCw } from "lucide-react"

const mockActiveTests = [
  {
    id: 1,
    title: "Advanced Mathematics Final",
    studentsActive: 42,
    totalStudents: 45,
    timeRemaining: 3600, // seconds
    flaggedStudents: 3,
  },
  {
    id: 2,
    title: "Physics Quantum Mechanics",
    studentsActive: 28,
    totalStudents: 32,
    timeRemaining: 2400,
    flaggedStudents: 1,
  },
]

const mockStudents = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    status: "active",
    faceDetected: true,
    strikes: 0,
    progress: 75,
    lastActivity: "2 minutes ago",
    flagged: false,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    status: "active",
    faceDetected: false,
    strikes: 2,
    progress: 60,
    lastActivity: "30 seconds ago",
    flagged: true,
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    status: "active",
    faceDetected: true,
    strikes: 1,
    progress: 85,
    lastActivity: "1 minute ago",
    flagged: true,
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    status: "completed",
    faceDetected: true,
    strikes: 0,
    progress: 100,
    lastActivity: "5 minutes ago",
    flagged: false,
  },
]

export default function TeacherMonitor() {
  const [selectedTest, setSelectedTest] = useState(mockActiveTests[0])
  const [students, setStudents] = useState(mockStudents)
  const [autoRefresh, setAutoRefresh] = useState(true)

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        // Simulate real-time updates
        setStudents((prev) =>
          prev.map((student) => ({
            ...student,
            faceDetected: Math.random() > 0.2, // 80% chance
            progress: Math.min(100, student.progress + Math.random() * 2),
            lastActivity: "Just now",
          })),
        )
      }, 5000)

      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`
  }

  const getStatusBadge = (status: string, flagged: boolean) => {
    if (flagged) {
      return <Badge className="bg-red-500 text-white rounded-full">Flagged</Badge>
    }
    switch (status) {
      case "active":
        return <Badge className="bg-green-500 text-white rounded-full">Active</Badge>
      case "completed":
        return <Badge className="bg-blue-500 text-white rounded-full">Completed</Badge>
      case "disconnected":
        return <Badge className="bg-gray-500 text-white rounded-full">Disconnected</Badge>
      default:
        return <Badge className="rounded-full">{status}</Badge>
    }
  }

  const activeStudents = students.filter((s) => s.status === "active")
  const flaggedStudents = students.filter((s) => s.flagged)
  

  return (
    <TeacherLayout>
      <div className="space-y-8 animate-spin w-full">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Live Monitoring</h1>
            <p className="text-gray-600 text-lg mt-2">Real-time exam monitoring and security</p>
          </div>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setAutoRefresh(!autoRefresh)}
              variant="outline"
              className={`rounded-2xl ${autoRefresh ? "bg-green-50 border-green-300" : ""}`}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? "animate-spin" : ""}`} />
              Auto Refresh {autoRefresh ? "On" : "Off"}
            </Button>
          </div>
        </div>

        {/* Test Selection */}
        <div className="grid md:grid-cols-2 gap-6">
          {mockActiveTests.map((test) => (
            <Card
              key={test.id}
              className={`rounded-3xl shadow-lg border-2 cursor-pointer transition-all duration-300 ${
                selectedTest.id === test.id ? "border-blue-500 bg-blue-50" : "border-transparent hover:border-blue-300"
              }`}
              onClick={() => setSelectedTest(test)}
            >
              <CardHeader>
                <CardTitle className="text-xl">{test.title}</CardTitle>
                <CardDescription>Active examination in progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{test.studentsActive}</div>
                    <div className="text-sm text-gray-500">Active</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{formatTime(test.timeRemaining)}</div>
                    <div className="text-sm text-gray-500">Remaining</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{test.flaggedStudents}</div>
                    <div className="text-sm text-gray-500">Flagged</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Students</p>
                  <p className="text-3xl font-bold">{selectedTest.totalStudents}</p>
                </div>
                <Users className="h-10 w-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Active Now</p>
                  <p className="text-3xl font-bold">{activeStudents.length}</p>
                </div>
                <Eye className="h-10 w-10 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-red-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Flagged</p>
                  <p className="text-3xl font-bold">{flaggedStudents.length}</p>
                </div>
                <AlertTriangle className="h-10 w-10 text-red-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Time Left</p>
                  <p className="text-3xl font-bold">{formatTime(selectedTest.timeRemaining)}</p>
                </div>
                <Clock className="h-10 w-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Students Monitoring */}
        <Card className="rounded-3xl shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-2xl">Student Monitoring</CardTitle>
            <CardDescription>Real-time status of all students taking the exam</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {students.map((student) => (
                <div
                  key={student.id}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                    student.flagged
                      ? "border-red-200 bg-red-50"
                      : student.status === "active"
                        ? "border-green-200 bg-green-50"
                        : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={`/generic-placeholder-icon.png?height=48&width=48`} alt={student.name} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                          {student.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-gray-900">{student.name}</h3>
                        <p className="text-sm text-gray-500">{student.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="flex items-center space-x-2">
                          {student.faceDetected ? (
                            <Eye className="h-5 w-5 text-green-600" />
                          ) : (
                            <EyeOff className="h-5 w-5 text-red-600" />
                          )}
                          <span className="text-sm font-medium">
                            {student.faceDetected ? "Face Detected" : "No Face"}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">Detection Status</p>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{student.strikes}/3</div>
                        <p className="text-xs text-gray-500">Strikes</p>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">{student.progress}%</div>
                        <p className="text-xs text-gray-500">Progress</p>
                      </div>

                      <div className="text-center">
                        <div className="text-sm font-medium text-gray-900">{student.lastActivity}</div>
                        <p className="text-xs text-gray-500">Last Activity</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        {getStatusBadge(student.status, student.flagged)}
                        {student.strikes >= 2 && (
                          <Badge className="bg-orange-500 text-white rounded-full">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Warning
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          student.flagged ? "bg-red-500" : "bg-blue-500"
                        }`}
                        style={{ width: `${student.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </TeacherLayout>
  )
}
