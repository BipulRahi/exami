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
import { StudentLayout } from "@/components/student-layout";
import {
  Clock,
  BookOpen,
  Trophy,
  Calendar,
  Search,
  Filter,
  Target,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function StudentExams() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        setLoading(true);
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const i = toast.loading("Fetching exams");
        const res = await fetch("/api/student/exams", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId: user?.id,
          }),
        });
        const data = await res.json();
        console.log(data)
        if (data.error) {
          toast.error("fetch failed", { description: data.error, id: i });
        } else {
          toast.success("fetched", {
            id: i,
          });
          
        
        setExams(data.exams)     
       }
      } catch (err) {
        console.error("Failed to load exams", err);
      } finally {
        setLoading(false);
      }
    };
    fetchExams();
  }, []);


  const filteredExams = exams.filter((exam) => {
    const matchesSearch =
      exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || exam.status === statusFilter;
    const matchesSubject =
      subjectFilter === "all" || exam.subject === subjectFilter;

    return matchesSearch && matchesStatus && matchesSubject;
  });

  const getStatusBadge = (status: string,state:string) => {
    switch (status) {
      case "upcoming":
        return (
          <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full">
            Upcoming
          </Badge>
        );
      case "submitted":
        return (
          <Badge className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-full">
            Completed
          </Badge>
        );
      case "disqualified":
        return (
          <Badge className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-full">
            disqualified
          </Badge>
        );
      case "in_progress":
        return (
          <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full">
            In Progress
          </Badge>
        );
        
      default:
        return (<div className="flex items-center justify-center gap-2">
          <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full">
            {state}
          </Badge>
          <Badge className="rounded-full">{status}</Badge>
          </div>)
    }
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return (
          <Badge
            variant="outline"
            className="border-green-300 text-green-700 bg-green-50 rounded-full"
          >
            Easy
          </Badge>
        );
      case "Medium":
        return (
          <Badge
            variant="outline"
            className="border-yellow-300 text-yellow-700 bg-yellow-50 rounded-full"
          >
            Medium
          </Badge>
        );
      case "Hard":
        return (
          <Badge
            variant="outline"
            className="border-red-300 text-red-700 bg-red-50 rounded-full"
          >
            Hard
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="rounded-full">
            {difficulty}
          </Badge>
        );
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const subjects = [...new Set(exams.map((exam) => exam.subject))];

  return (
    <StudentLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">My Exams</h1>
            <p className="text-gray-600 text-lg mt-2">
              Manage and track all your examinations
            </p>
          </div>
          <div className="text-sm text-gray-500">
            {filteredExams.length} of {exams.length} exams
          </div>
        </div>

        {/* Filters */}
        <Card className="rounded-3xl shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search exams, subjects, or instructors..."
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
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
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

        {/* Exams Grid */}

        {loading ? (
          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-gray-50 to-blue-50">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-20 w-20 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl flex items-center justify-center gap-2 font-semibold text-gray-700 mb-2">
              <div className="spinner" />
                Loading exams...
              </h3>
              <p className="text-gray-500">Please wait</p>
            </CardContent>
          </Card>
        ) : filteredExams.length === 0 ? (
          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-gray-50 to-blue-50">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-20 w-20 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No exams found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search or filter criteria.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {filteredExams.map((exam, index) => (
              <Card
                key={exam.id}
                className="rounded-3xl shadow-lg card-hover border-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <CardTitle className="text-2xl text-gray-900">
                          {exam.title}
                        </CardTitle>
                        {getStatusBadge(exam.status,exam.state)}
                        {getDifficultyBadge(exam.difficulty)}
                      </div>
                      <CardDescription className="text-gray-600 text-lg mb-2">
                        {exam.description}
                      </CardDescription>
                      <p className="text-sm text-gray-500">
                        Instructor: {exam.instructor}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <BookOpen className="h-5 w-5 mr-2 text-blue-500" />
                      <div>
                        <p className="text-sm font-medium">{exam.subject}</p>
                        <p className="text-xs text-gray-500">Subject</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-5 w-5 mr-2 text-green-500" />
                      <div>
                        <p className="text-sm font-medium">
                          {exam.duration} min
                        </p>
                        <p className="text-xs text-gray-500">Duration</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Target className="h-5 w-5 mr-2 text-purple-500" />
                      <div>
                        <p className="text-sm font-medium">
                          {exam.totalMarks} marks
                        </p>
                        <p className="text-xs text-gray-500">Total</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-5 w-5 mr-2 text-orange-500" />
                      <div>
                        <p className="text-sm font-medium">
                          {formatDateTime(exam.startTime).split(",")[0]}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDateTime(exam.startTime).split(",")[1]}
                        </p>
                      </div>
                    </div>
                    {exam.status === "completed" && (
                      <div className="flex items-center text-gray-600">
                        <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                        <div>
                          <p className="text-sm font-medium">
                            {exam.score}/{exam.totalMarks}
                          </p>
                          <p className="text-xs text-gray-500">Score</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      {exam.studentsEnrolled} students enrolled
                    </div>
                    <div className="flex gap-2">
                      {exam.status === "upcoming" && (
                        <Link href={`/student/exam/${exam.id}/waiting`}>
                          <Button className="rounded-2xl px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300">
                            Enter Exam
                          </Button>
                        </Link>
                      )}
                      {exam.status === "completed" && (
                        <Link href={`/student/results/${exam.id}`}>
                          <Button
                            variant="outline"
                            className="rounded-2xl border-2 hover:bg-blue-50 hover:border-blue-300 bg-transparent"
                          >
                            View Results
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
    </StudentLayout>
  );
}
