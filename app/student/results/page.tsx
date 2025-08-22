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
  Trophy,
  Award,
  Calendar,
  CalendarArrowUp,
  CalendarArrowDown,
  CalendarCheck,
  CalendarCheck2Icon,
  CalendarCheck2,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function ResultPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [completedExams, setCompletedExams] = useState<any[]>([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const toastId = toast.loading("Fetching your results...");
    setIsLoading(true);

    try {
      const res = await fetch("/api/result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: user?.id }),
      });

      const data = await res.json();

      if (data.error) {
        toast.error("Failed to fetch results", {
          description: data.error,
          id: toastId,
        });
      } else {
        setCompletedExams(data.completed || []);
        toast.success("Results fetched successfully", { id: toastId });
      }
    } catch (err: any) {
      toast.error("Error fetching results", {
        description: err.message,
        id: toastId,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => (
    <Badge
      className={`rounded-full ${
        status === "completed" ? "bg-green-500 text-white" : ""
      }`}
    >
      {status}
    </Badge>
  );

  const formatDateTime = (date: string) => {
    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="flex w-full h-[100vh] justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          Loading results, please wait...
        </div>
      </div>
    );
  }

  return (
    <StudentLayout>
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 to-teal-600 p-8 text-white">
          <h1 className="text-4xl font-bold mb-2">Your Exam Results</h1>
          <p className="text-green-100 text-lg">
            Review your completed exams and check detailed explanations.
          </p>
        </div>

        {completedExams.length === 0 ? (
          <Card className="rounded-3xl shadow-lg border-0 bg-gradient-to-br from-gray-50 to-green-50">
            <CardContent className="p-12 text-center">
              <Trophy className="h-20 w-20 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No results available
              </h3>
              <p className="text-gray-500">
                Complete exams first to see your results here.
              </p>
            </CardContent>
          </Card>
        ) : (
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
                          {Math.round((exam.score! / exam.totalMarks) * 100)}%
                        </div>
                        <div className="text-sm text-gray-500">Percentage</div>
                      </div>
                        <CalendarArrowUp className="h-5 w-5 mr-2 text-red-500" />
                      <div className="flex items-center text-gray-600">

                        <div>
                          <p> Exam on</p>

                          <p className="text-sm font-medium">
                            {formatDateTime(exam.examon).split(",")[0]}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDateTime(exam.examon).split(",")[1]}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <CalendarArrowDown className="h-5 w-5 mr-2 text-orange-500" />
                        <div>
                          <p> Exam off</p>
                          <p className="text-sm font-medium">
                            {formatDateTime(exam.examoff).split(",")[0]}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDateTime(exam.examoff).split(",")[1]}
                          </p>
                        </div>
                      </div>
                    
                    </div>
                    <div className="flex  flex-col-reverse items-center gap-3 justify-between ">
                        
                      <div className="flex items-center text-gray-600 justify-center gap-2">
                          <CalendarCheck className="h-5 w-5 mr-2 text-green-500" />
                        <div>

                          <p className="text-sm font-medium">
                            {formatDateTime(exam.sumbitt).split(",")[0]}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDateTime(exam.sumbitt).split(",")[1]}
                          </p>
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
