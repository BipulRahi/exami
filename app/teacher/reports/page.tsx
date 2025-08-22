"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TeacherLayout } from "@/components/teacher-layout"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Download, TrendingUp, Users, Award, AlertTriangle } from "lucide-react"
import { toast } from "sonner"

export default function TeacherReports() {
  const [report, setReport] = useState<any[]>([])
  const [selectedTest, setSelectedTest] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // ✅ fetch reports from backend
  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true)
      try {
        if (typeof window !== "undefined") {
          const user = JSON.parse(localStorage.getItem("user") || "{}")
          const teacherId = user?.id

          if (!teacherId) throw new Error("Teacher ID not found in localStorage")

          const res = await fetch("/api/teacher", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ teacherId }),
          })

          if (!res.ok) {
            const err = await res.json()
            throw new Error(err.error || "Failed to fetch test report")
          }

          const data = await res.json()
          setReport(data)
          if (data.length > 0) setSelectedTest(data[0].id.toString())
        }
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchReport()
  }, [])

  if (loading) {
    return (
      <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          getting the report details please hold !
        </div>
      </div>
    );
  }

  if (error) return  (
     <TeacherLayout>
       <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          error  !
        </div>
      </div>
      </TeacherLayout>
    );
  if (!report || report.length === 0) return (<TeacherLayout>
     <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          no respond found 
        </div>
      </div>
  </TeacherLayout>)

  // ✅ pick selected test data
  const selectedTestData = report.find((t) => t.id.toString() === selectedTest)
  const scoreDistribution = selectedTestData?.mockScoreDistribution || []
  const performanceData = selectedTestData?.mockPerformanceData || []
  const cheatingData = selectedTestData?.mockCheatingData || []

  const exportReport = () => {
    toast.error("Report exported successfully!")
  }

  return (
    <TeacherLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 text-lg mt-2">Comprehensive exam performance analysis</p>
          </div>
          <div className="flex items-center gap-4">
            <Select value={selectedTest} onValueChange={setSelectedTest}>
              <SelectTrigger className="w-64 rounded-2xl">
                <SelectValue placeholder="Select test" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                {report.map((test) => (
                  <SelectItem key={test.id} value={test.id.toString()}>
                    {test.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              onClick={exportReport}
              className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Students</p>
                  <p className="text-3xl font-bold">{selectedTestData?.completedStudents || 0}</p>
                </div>
                <Users className="h-10 w-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Average Score</p>
                  <p className="text-3xl font-bold">
                    {/* fallback to 0 */}
                    {Math.round(
                      scoreDistribution.reduce((acc, s) => acc + s.count * ((s.min + s.max) / 2), 0) /
                        (selectedTestData?.completedStudents || 1)
                    ) || 0}
                    %
                  </p>
                </div>
                <Award className="h-10 w-10 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Pass Rate</p>
                  <p className="text-3xl font-bold">
                    {scoreDistribution
                      ? Math.round(
                          ((scoreDistribution.find((s) => s.range === "50-59")?.count || 0) +
                            scoreDistribution
                              .filter((s) => !s.range.startsWith("0-"))
                              .reduce((acc, s) => acc + s.count, 0)) /
                            (selectedTestData?.completedStudents || 1) *
                            100
                        )
                      : 0}
                    %
                  </p>
                </div>
                <TrendingUp className="h-10 w-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-red-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Violations</p>
                  <p className="text-3xl font-bold">
                    {cheatingData.reduce((acc, c) => acc + c.count, 0)}
                  </p>
                </div>
                <AlertTriangle className="h-10 w-10 text-red-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Score Distribution */}
          <Card className="rounded-3xl shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Score Distribution</CardTitle>
              <CardDescription>Distribution of student scores across grade ranges</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={scoreDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Question Performance */}
          <Card className="rounded-3xl shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Question Performance</CardTitle>
              <CardDescription>Correct vs incorrect answers by question</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="question" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="correct" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="incorrect" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Cheating Detection */}
          <Card className="rounded-3xl shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Security Violations</CardTitle>
              <CardDescription>Types and frequency of detected violations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={cheatingData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {cheatingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Detailed Question Analysis */}
          <Card className="rounded-3xl shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Question Difficulty Analysis</CardTitle>
              <CardDescription>Performance breakdown by question difficulty</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {performanceData.map((question: any, index: number) => (
                  <div key={index} className="p-4 rounded-2xl bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold">{question.question}</span>
                        <Badge
                          variant="outline"
                          className={`rounded-full ${
                            question.difficulty === "Easy"
                              ? "border-green-300 text-green-700 bg-green-50"
                              : question.difficulty === "Medium"
                              ? "border-yellow-300 text-yellow-700 bg-yellow-50"
                              : "border-red-300 text-red-700 bg-red-50"
                          }`}
                        >
                          {question.difficulty}
                        </Badge>
                      </div>
                      <span className="text-sm text-gray-500">
                        {Math.round(
                          (question.correct / (question.correct + question.incorrect || 1)) * 100
                        )}
                        % correct
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${(question.correct / (question.correct + question.incorrect || 1)) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>{question.correct} correct</span>
                      <span>{question.incorrect} incorrect</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </TeacherLayout>
  )
}
