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
import { StudentLayout } from "@/components/student-layout";
import {
  Clock,
  BookOpen,
  Trophy,
  Calendar,
  TrendingUp,
  Award,
  Target,
  CalendarCheckIcon,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";



export default function StudentDashboard() {
  const [isloading, setIsLoading] = useState(true);
  const [upcomingExams, setUpcoming] = useState<any[]>([]);
  const [completedExams, setCompleted] = useState<any[]>([]);

  useEffect(() => {
    start();
  }, []);

  const start = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const i = toast.loading("Generating the test");
    setIsLoading(true);
    try {
      const res = await fetch("/api/student/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: user?.id,
        }),
      });

      const data = await res.json();
      // console.log(data);
      if (data.error) {
        toast.error("fetch failed", { description: data.error, id: i });
      } else {
        toast.success("fetched", {
          id: i,
        });
setCompleted(data.completed||[])
setUpcoming(data.upcoming||[])
      }
    } catch (err: any) {
      toast.error("Error happen", { description: err.message, id: i });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return (
          <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full px-3 py-1">
            Upcoming
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-full px-3 py-1">
            Completed
          </Badge>
        );
      default:
        return <Badge className="rounded-full">{status}</Badge>;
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
const formatDateTime = (date: Date) => {
  return new Date(date).toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};



  // console.log(upcomingExams)
  // console.log(completedExams)

  const averageScore =
    completedExams.length > 0
      ? Math.round(
          completedExams.reduce((acc, exam) => acc + (exam.score || 0), 0) /
            completedExams.length
        )
      : 0;

        if (isloading) {
    return (
      <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          getting the test details please hold !
        </div>
      </div>
    );
  }

  return (
    <StudentLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
          <div className="relative z-10">
            <h1 className="text-4xl font-bold mb-2">
              Welcome back, Student! 👋
            </h1>
            <p className="text-blue-100 text-lg">
              Ready to excel in your upcoming exams?
            </p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-3xl shadow-lg card-hover border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">
                    Upcoming Exams
                  </p>
                  <p className="text-3xl font-bold">{upcomingExams.length}</p>
                </div>
                <Calendar className="h-10 w-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg card-hover border-0 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">
                    Completed
                  </p>
                  <p className="text-3xl font-bold">{completedExams.length}</p>
                </div>
                <Trophy className="h-10 w-10 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg card-hover border-0 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">
                    Average Score
                  </p>
                  <p className="text-3xl font-bold">{averageScore}%</p>
                </div>
                <TrendingUp className="h-10 w-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg card-hover border-0 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">
                    Total Hours
                  </p>
                  <p className="text-3xl font-bold">24</p>
                </div>
                <Clock className="h-10 w-10 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Exams */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Upcoming Exams</h2>
            <Button className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              View All
            </Button>
          </div>

          {upcomingExams.length === 0 ? (
            <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-gray-50 to-blue-50">
              <CardContent className="p-12 text-center">
                <Calendar className="h-20 w-20 text-gray-400 mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No upcoming exams
                </h3>
                <p className="text-gray-500">
                  You're all caught up! Check back later for new exams.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {upcomingExams.map((exam, index) => (
                <Card
                  key={exam.id}
                  className="rounded-3xl shadow-lg card-hover border-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-2xl text-gray-900">
                            {exam.title}
                          </CardTitle>
                          {getStatusBadge(exam.status)}
                          {getDifficultyBadge(exam.difficulty)}
                        </div>
                        <CardDescription className="text-gray-600 text-lg">
                          {exam.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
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
                            {formatDateTime(exam.scheduledDate).split(",")[0]}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDateTime(exam.scheduledDate).split(",")[1]}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        {exam.count} students enrolled
                      </div>
                      <Link href={`/student/exam/${exam.id}/waiting`}>
                        <Button className="rounded-2xl px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300">
                          Enter Exam
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Recent Results */}
        {completedExams.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">
                Recent Results
              </h2>
              <Link href="/student/results">
                <Button
                  variant="outline"
                  className="rounded-2xl border-2 hover:bg-gray-50 bg-transparent"
                >
                  View All Results
                </Button>
              </Link>
            </div>
            <div className="grid gap-6">
              {completedExams.map((exam, index) => (
                <Card
                  key={exam.id}
                  className="rounded-3xl shadow-lg card-hover border-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-2xl text-gray-900">
                            {exam.title}
                          </CardTitle>
                          {getStatusBadge(exam.status)}
                        </div>
                        <CardDescription className="text-gray-600 text-lg">
                          {exam.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600">
                            {exam.score}
                          </div>
                          <div className="text-sm text-gray-500">Score</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-400">
                            /{exam.totalMarks}
                          </div>
                          <div className="text-sm text-gray-500">Total</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600">
                            {exam.Percent}%
                          </div>
                          <div className="text-sm text-gray-500">
                            Percentage
                          </div>
                        </div>
                        <div className="flex items-center text-gray-600">
                        <CalendarCheckIcon className="h-5 w-5 mr-2 text-green-500" />
                        <div>
                          <p className="text-sm font-medium">
                            {formatDateTime(exam.scheduledDate).split(",")[0]}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDateTime(exam.scheduledDate).split(",")[1]}
                          </p>
                        </div>
                      </div>
                      </div>
                      <Link href={`/student/results/${exam.id}`}>
                        <Button
                          variant="outline"
                          className="rounded-2xl border-2 hover:bg-blue-50 hover:border-blue-300 bg-transparent"
                        >
                          <Award className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
