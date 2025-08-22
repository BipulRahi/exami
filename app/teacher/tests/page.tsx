"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { TeacherLayout } from "@/components/teacher-layout";
import {
  Plus,
  BookOpen,
  Users,
  Clock,
  Eye,
  Settings,
  Search,
  Filter,
  Edit,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const mockTests = [
  {
    id: 1,
    title: "Advanced Mathematics Final",
    subject: "Mathematics",
    duration: 120,
    totalMarks: 100,
    questionsCount: 25,
    studentsEnrolled: 45,
    status: "active",
    cheatingDetection: true,
    createdAt: "2024-01-10T10:00:00Z",
    scheduledAt: "2024-01-15T10:00:00Z",
    completedBy: 0,
  },
  {
    id: 2,
    title: "Physics Quantum Mechanics",
    subject: "Physics",
    duration: 90,
    totalMarks: 75,
    questionsCount: 20,
    studentsEnrolled: 38,
    status: "completed",
    cheatingDetection: true,
    createdAt: "2024-01-05T14:00:00Z",
    scheduledAt: "2024-01-12T14:00:00Z",
    completedBy: 35,
  },
  {
    id: 3,
    title: "Organic Chemistry Quiz",
    subject: "Chemistry",
    duration: 45,
    totalMarks: 50,
    questionsCount: 15,
    studentsEnrolled: 32,
    status: "draft",
    cheatingDetection: false,
    createdAt: "2024-01-08T09:00:00Z",
    scheduledAt: null,
    completedBy: 0,
  },
  {
    id: 4,
    title: "Computer Science Algorithms",
    subject: "Computer Science",
    duration: 150,
    totalMarks: 120,
    questionsCount: 30,
    studentsEnrolled: 52,
    status: "scheduled",
    cheatingDetection: true,
    createdAt: "2024-01-09T11:00:00Z",
    scheduledAt: "2024-01-18T11:00:00Z",
    completedBy: 0,
  },
];

export default function TeacherTests() {
  const [tests, setTests] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [loading, setLoading] = useState(true);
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

 const filteredTests = tests.filter((test) => {
  const matchesSearch =
    test.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.subject?.toLowerCase().includes(searchTerm.toLowerCase());

  const status = mapStateToStatus(test.state); // map backend status to frontend badge/status

  const matchesStatus = statusFilter === "all" || status === statusFilter;
  const matchesSubject = subjectFilter === "all" || test.subject === subjectFilter;

  return matchesSearch && matchesStatus && matchesSubject;
});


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

  const toggleCheatingDetection = (testId: string) => {
  setTests((prev) =>
    prev.map((test) =>
      test.id === testId
        ? { ...test, cheatingDetection: !test.cheatingDetection }
        : test
    )
  );
};

const deleteTest = (testId: string) => {
  if (confirm("Are you sure you want to delete this test?")) {
    setTests((prev) => prev.filter((test) => test.id !== testId));
  }
};


  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return "Not scheduled";
    return new Date(dateString).toLocaleString();
  };

const subjects = [...new Set(tests.map((test) => test.subject || ""))];
 if (loading) {
    return (
      <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          hello teacher , loading your exmas  hold tight !
        </div>
      </div>
    );
  }

  return (
    <TeacherLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">My Tests</h1>
            <p className="text-gray-600 text-lg mt-2">
              Manage and monitor all your examinations
            </p>
          </div>
          <Link href="/teacher/create-test">
            <Button className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              Create New Test
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">
                    Total Tests
                  </p>
                  <p className="text-3xl font-bold">{tests.length}</p>
                </div>
                <BookOpen className="h-10 w-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">
                    Active Tests
                  </p>
                  <p className="text-3xl font-bold">
                    {
                      tests.filter(
                        (t) => mapStateToStatus(t.status) === "active"
                      ).length
                    }
                  </p>
                </div>
                <Clock className="h-10 w-10 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">
                    Total Students
                  </p>
                  <p className="text-3xl font-bold">
                    {tests.reduce(
                      (acc, test) => acc + test.studentsEnrolled,
                      0
                    )}
                  </p>
                </div>
                <Users className="h-10 w-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">
                    Completed
                  </p>
                  <p className="text-3xl font-bold">
                    {
                      tests.filter(
                        (t) => mapStateToStatus(t.status) === "completed"
                      ).length
                    }
                  </p>
                </div>
                <Eye className="h-10 w-10 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="rounded-3xl shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search tests by title or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-2xl border-gray-200 focus:border-blue-500"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48 rounded-2xl">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                <SelectTrigger className="w-full md:w-48 rounded-2xl">
                  <BookOpen className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by subject" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="all">All Subjects</SelectItem>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tests Grid */}
        {filteredTests.length === 0 ? (
          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-gray-50 to-blue-50">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-20 w-20 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No tests found
              </h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search or filter criteria.
              </p>
              <Link href="/teacher/create-test">
                <Button className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Test
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {filteredTests.map((test, index) => (
              <Card
                key={test.id}
                className="rounded-3xl shadow-lg card-hover border-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <CardTitle className="text-2xl text-gray-900">
                          {test.title}
                        </CardTitle>
                        {(getStatusBadge(test.status))}
                      </div>
                      <CardDescription className="text-gray-600 text-lg">
                        {test.subject} • {test.questionsCount} questions •{" "}
                        {test.duration} minutes
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Users className="h-5 w-5 mr-2 text-blue-500" />
                      <div>
                        <p className="text-sm font-medium">
                          {test.studentsEnrolled} enrolled
                        </p>
                        <p className="text-xs text-gray-500">Students</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <BookOpen className="h-5 w-5 mr-2 text-green-500" />
                      <div>
                        <p className="text-sm font-medium">
                          {test.totalMarks} marks
                        </p>
                        <p className="text-xs text-gray-500">Total</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-5 w-5 mr-2 text-purple-500" />
                      <div>
                        <p className="text-sm font-medium">
                          {formatDateTime(test.scheduledDate).split(",")[0]}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDateTime(test.scheduledDate).split(",")[1]}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Settings className="h-5 w-5 mr-2 text-orange-500" />
                      <div>
                        <p className="text-sm font-medium">
                          {test.cheatingDetection ? "Protected" : "Basic"}
                        </p>
                        <p className="text-xs text-gray-500">Security</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                       
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {mapStateToStatus(test.status) === "active" && (
                        <Link href={`/teacher/monitor/${test.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-xl bg-transparent"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Monitor
                          </Button>
                        </Link>
                      )}
                      {mapStateToStatus(test.status) === "completed" && (
                        <Link href={`/teacher/reports/${test.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-xl bg-transparent"
                          >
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
        )}
      </div>
    </TeacherLayout>
  );
}
