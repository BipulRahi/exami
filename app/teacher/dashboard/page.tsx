"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { TeacherLayout } from "@/components/teacher-layout"
import { Plus, BookOpen, Users, Clock, Eye, Settings } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

const mockTests = [
  {
    id: 1,
    title: "Mathematics Final Exam",
    subject: "Mathematics",
    duration: 120,
    totalMarks: 100,
    questionsCount: 25,
    studentsEnrolled: 45,
    status: "active",
    cheatingDetection: true,
    createdAt: "2024-01-10T10:00:00Z",
    scheduledAt: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    title: "Physics Midterm",
    subject: "Physics",
    duration: 90,
    totalMarks: 75,
    questionsCount: 20,
    studentsEnrolled: 38,
    status: "completed",
    cheatingDetection: true,
    createdAt: "2024-01-05T14:00:00Z",
    scheduledAt: "2024-01-12T14:00:00Z",
  },
  {
    id: 3,
    title: "Chemistry Quiz",
    subject: "Chemistry",
    duration: 45,
    totalMarks: 50,
    questionsCount: 15,
    studentsEnrolled: 32,
    status: "draft",
    cheatingDetection: false,
    createdAt: "2024-01-08T09:00:00Z",
    scheduledAt: null,
  },
]

export default function TeacherDashboard() {
   const [loading, setLoading] = useState(true)
  const [tests, setTests] = useState<any>([]);

  // Fetch tests from your API
    const mapStateToStatus = (status: string) => {
    switch (status) {
      case "upcoming":
        return "scheduled";
      case "in_progress":
        return "active";
      case "missed":
        return "completed";
      case "submitted":
        return "completed";
      default:
        return "draft";
    }
  };

   useEffect(() => {
    const fetchExams = async () => {
      try {
        setLoading(true);
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const i = toast.loading("Fetching exams");

        const res = await fetch(`/api/teacher/${user?.id}`);
        const data = await res.json();

        if (data.error) {
          toast.error("Fetch failed", { description: data.error, id: i });
        } else {
          toast.success("Fetched exams", { id: i });
          setTests(
            data.tests.map((t: any) => ({
              ...t,
              id: t._id, // normalize ID
              state: t.status, // keep backend status in a separate field
            }))
          ); // 👈 updated to 'tests'
        }
      } catch (err) {
        console.error("Failed to load exams", err);
      } finally {
        setLoading(false);
      }
    };
    fetchExams();
  }, []);
   const getStatusBadge = (state: string) => {
    const status = mapStateToStatus(state);

    switch (status) {
      case "active":
        return (
          <Badge className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-full">
            Active
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full">
            Completed
          </Badge>
        );
      case "draft":
        return (
          <Badge className="bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-full">
            Draft
          </Badge>
        );
      case "scheduled":
        return (
          <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full">
            Scheduled
          </Badge>
        );
      default:
        return <Badge className="rounded-full">{status}</Badge>;
    }
  };
  const toggleCheatingDetection = (testId: number) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId ? { ...test, cheatingDetection: !test.cheatingDetection } : test,
      ),
    )
  }

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return "Not scheduled"
    return new Date(dateString).toLocaleString()
  }

  const activeTests = tests.filter((t) => t.status === "active").length
  const completedTests = tests.filter((t) => t.status === "completed").length
  const totalStudents = tests.reduce((acc, t) => acc + t.studentsEnrolled, 0)

  if (loading) {
    return (
      <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          hello teacher , loading Dashboard hold tight !
        </div>
      </div>
    );
  }



  return (
    <TeacherLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your exams and monitor student progress</p>
          </div>
          <Link href="/teacher/create-test">
            <Button className="rounded-xl">
              <Plus className="h-4 w-4 mr-2" />
              Create New Test
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Tests</p>
                  <p className="text-2xl font-bold text-gray-900">{tests.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Tests</p>
                  <p className="text-2xl font-bold text-gray-900">{activeTests}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold text-gray-900">{totalStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{completedTests}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tests List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Tests</h2>
          <div className="grid gap-6">
            {tests.map((test) => (
              <Card key={test.id} className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">{test.title}</CardTitle>
                      <CardDescription className="mt-2">
                        {test.subject} • {test.questionsCount} questions • {test.duration} minutes
                      </CardDescription>
                    </div>
                    {getStatusBadge(test.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      {test.studentsEnrolled} students
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <BookOpen className="h-4 w-4 mr-2" />
                      {test.totalMarks} marks
                    </div>
                    <div className="flex flex-col items-center text-sm text-gray-600">
                       <p className="flex text-sm font-medium">
                      <Clock className="h-4 w-4 mr-2" />
                          {formatDateTime(test.scheduledDate).split(",")[0]}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDateTime(test.scheduledDate).split(",")[1]}
                        </p>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Settings className="h-4 w-4 mr-2" />
                      <span className={test.cheatingDetection ? "text-green-600" : "text-gray-500"}>
                        {test.cheatingDetection ? "Protected" : "Basic"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {test.status === "active" && (
                        <Link href={`/teacher/monitor/${test.id}`}>
                          <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                            <Eye className="h-4 w-4 mr-1" />
                            Monitor
                          </Button>
                        </Link>
                      )}
                      {test.status === "completed" && (
                        <Link href={`/teacher/reports/${test.id}`}>
                          <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                            View Reports
                          </Button>
                        </Link>
                      )}
                      
                      
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </TeacherLayout>
  )
}
