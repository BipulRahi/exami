"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StudentLayout } from "@/components/student-layout";
import {
  Trophy,
  Clock,
  Download,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { useParams } from "next/navigation";
import Link from "next/link";

const mockResult = {
  examId: 1,
  title: "Mathematics Final Exam",
  subject: "Mathematics",
  totalMarks: 100,
  obtainedMarks: 78,
  percentage: 78,
  grade: "B+",
  duration: 120,
  timeTaken: 105,
  submittedAt: "2024-01-15T12:45:00Z",
  questions: [
    {
      id: 1,
      question: "What is the derivative of x²?",
      type: "single",
      marks: 5,
      obtainedMarks: 5,
      userAnswer: "2x",
      correctAnswer: "2x",
      isCorrect: true,
      explanation:
        "The derivative of x² is 2x using the power rule: d/dx(x^n) = nx^(n-1)",
    },
    {
      id: 2,
      question: "Which of the following is a prime number?",
      type: "single",
      marks: 3,
      obtainedMarks: 0,
      userAnswer: "4",
      correctAnswer: "7",
      isCorrect: false,
      explanation:
        "A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. 7 is prime because it's only divisible by 1 and 7.",
    },
    {
      id: 3,
      question: "Write a function to find the factorial of a number.",
      type: "coding",
      marks: 10,
      obtainedMarks: 8,
      userAnswer:
        "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n-1)",
      correctAnswer: "Recursive or iterative solution",
      isCorrect: true,
      explanation:
        "Good recursive implementation. Minor points deducted for not handling edge cases like negative numbers.",
    },
  ],
};

export default function ExamResults() {
  const params = useParams();
  // const [result] = useState(mockResult)
  const [result, setmockResult] = useState({
    title: "",
    subject: "",
    totalMarks: 0,
    obtainedMarks: 0,
    percentage: 0,
    grade: "",
    duration: 0,
    timeTaken: 0,
    submittedAt: "",
    questions: [], // 👈 important
  });
  const id = params.id as string; // 👈 id from URL

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600 bg-green-100";
    if (percentage >= 80) return "text-blue-600 bg-blue-100";
    if (percentage >= 70) return "text-yellow-600 bg-yellow-100";
    if (percentage >= 60) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  // Example usage in React
  async function fetchResult(attemptId: string) {
    try {
      const res = await fetch(`/api/result/${attemptId}`);

      if (!res.ok) throw new Error("Failed to fetch result");

      const data = await res.json();
      setmockResult(data.result);
      return data;
    } catch (err) {
      console.error(err);
      return null;
    }
  }

  useEffect(() => {
    const loadResult = async () => {
      const data = await fetchResult(id);
      console.log(data);
    };
    loadResult();
  }, []);

  const correctAnswers = result.questions.filter((q) => q.isCorrect).length;
  const wrongAnswers = result.questions.length - correctAnswers;

  return (
    <StudentLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">{result.title}</h1>
          <p className="text-gray-600 mt-2">Exam Results</p>
        </div>

        {/* Score Overview */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold text-blue-600">
                {result.percentage}%
              </div>
              <Badge
                className={`text-lg px-4 py-2 rounded-full ${getGradeColor(
                  result.percentage
                )}`}
              >
                Grade: {result.grade}
              </Badge>
              <p className="text-gray-600">
                {result.obtainedMarks} out of {result.totalMarks} marks
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Trophy className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Score</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {result.obtainedMarks}/{result.totalMarks}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Correct</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {correctAnswers}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <XCircle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Wrong</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {wrongAnswers}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    Time Taken
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatDuration(result.timeTaken)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Results */}
        <Tabs defaultValue="questions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 rounded-xl">
            <TabsTrigger value="questions" className="rounded-lg">
              Question Analysis
            </TabsTrigger>
            <TabsTrigger value="summary" className="rounded-lg">
              Summary
            </TabsTrigger>
          </TabsList>

          <TabsContent value="questions" className="space-y-6">
            {result.questions.map((question, index) => (
              <Card key={question.id} className="rounded-2xl shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">
                      Question {index + 1}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      {question.isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                      <Badge variant="outline" className="rounded-full">
                        {question.obtainedMarks}/{question.marks} marks
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-medium text-gray-900 mb-2">
                      {question.question}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-600">
                        Your Answer:
                      </p>
                      <div
                        className={`p-3 rounded-lg ${
                          question.isCorrect
                            ? "bg-green-50 border border-green-200"
                            : "bg-red-50 border border-red-200"
                        }`}
                      >
                        <pre className="text-sm whitespace-pre-wrap">
                          <div>
                            {Array.isArray(question.userAnswer) ? (
                              question.userAnswer.map((index: number) => (
                                <div key={index} className="text-sm">
                                  {question.options[index]}
                                </div>
                              ))
                            ) : (
                              <div className="text-sm">
                                {question.options[question.userAnswer]}
                              </div>
                            )}
                          </div>
                        </pre>
                      </div>
                    </div>

                    {!question.isCorrect && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-600">
                          Correct Answer:
                        </p>
                        <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                          {question.correctAnswer
                            .toString() // in case it's a number
                            .split(",") // split comma-separated values
                            .map((index) => (
                              <div
                                key={index}
                                className="text-sm whitespace-pre-wrap"
                              >
                                {question.options[Number(index)]}
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-800 mb-1">
                          Explanation By Mentor
                        </p>
                        <p className="text-sm text-blue-700">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="summary" className="space-y-6">
            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle>Exam Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Subject</p>
                    <p className="text-lg">{result.subject}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Duration
                    </p>
                    <p className="text-lg">{formatDuration(result.duration)}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Submitted At
                    </p>
                    <p className="text-lg">
                      {formatDateTime(result.submittedAt)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Time Taken
                    </p>
                    <p className="text-lg">
                      {formatDuration(result.timeTaken)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle>Performance Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">
                        Overall Performance
                      </span>
                      <span className="text-sm text-gray-600">
                        {result.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${result.percentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {correctAnswers}
                      </div>
                      <div className="text-sm text-green-700">
                        Correct Answers
                      </div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {wrongAnswers}
                      </div>
                      <div className="text-sm text-red-700">Wrong Answers</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <Button className="rounded-xl">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
          <Link href="/student/dashboard">
            <Button variant="outline" className="rounded-xl bg-transparent">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </StudentLayout>
  );
}
