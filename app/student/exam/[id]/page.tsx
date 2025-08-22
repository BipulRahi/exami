"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ExamTimer } from "@/components/exam-timer";
import { QuestionCard } from "@/components/question-card";
import { ExamSidebar } from "@/components/exam-sidebar";
import { FaceDetectionStatus } from "@/components/face-detection-status";
import { SubmitExamModal } from "@/components/submit-exam-modal";
import { CheatingModal } from "@/components/cheating-modal";
import { AlertTriangle } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

const mockQuestions = [
  {
    id: 1,
    type: "mcq",
    question: "What is the derivative of x²?",
    options: ["2x", "x²", "2", "x"],
    correctAnswer: 0,
    marks: 5,
  },
  {
    id: 2,
    type: "single",
    question: "Which of the following is a prime number?",
    options: ["4", "6", "7", "8"],
    correctAnswer: 2,
    marks: 3,
  },
  {
    id: 3,
    type: "coding",
    question: "Write a function to find the factorial of a number.",
    starterCode: "def factorial(n):\n    # Your code here\n    pass",
    marks: 10,
  },
];

export default function ExamPage() {
  const params = useParams();
  const router = useRouter();
  const [mockQuestions, setmockQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [timeRemaining, setTimeRemaining] = useState(7200); // 2 hours in seconds
  const [strikes, setStrikes] = useState(0);
  const [faceDetected, setFaceDetected] = useState(true);
  const [loading, setLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showCheatingModal, setShowCheatingModal] = useState(false);
  const [cheatingReason, setCheatingReason] = useState("");
  const [tabSwitchCount, setTabSwitchCount] = useState(0);

  useEffect(() => {
    // Handle tab switching detection
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((prev) => prev + 1);
        setCheatingReason("Tab switching detected");
        setShowCheatingModal(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // useEffect(() => {
  //   // Simulate face detection changes
  //   const interval = setInterval(() => {
  //     const detected = Math.random() > 0.1; // 90% chance of face being detected
  //     setFaceDetected(detected);

  //     if (!detected) {
  //       setCheatingReason("Face not detected");
  //       setShowCheatingModal(true);
  //     }
  //   }, 10000);

  //   return () => clearInterval(interval);
  // }, []);
  useEffect(() => {
  const savedAnswers = localStorage.getItem(`exam-${params.id}-answers`);
  if (savedAnswers) {
    setAnswers(JSON.parse(savedAnswers)); // restore answers
  }

  const savedIndex = localStorage.getItem(`exam-${params.id}-current`);
  if (savedIndex) {
    setCurrentQuestion(Number(savedIndex)); // restore last question
  }
}, []);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        // Load saved answers

        const res = await fetch(`/api/student/getQuestions/${params.id}`);

        const data = await res.json();
        if (data.success) {
          setmockQuestions(data.test.questions);
        } else {
          toast.error(data.error || "Something went wrong");
        }
      } catch (err: any) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTest();
  }, [params.id]);

  const handleClearAnswer = (questionId: string) => {
  setAnswers((prev) => {
    const updated = { ...prev };
    delete updated[questionId]; 
    localStorage.setItem(`exam-${params.id}-answers`, JSON.stringify(updated)); // update LS too
    return updated;
  });
};


  const handleAnswerChange = (questionId: string, answer: any) => {
    setAnswers((prev) => {
      const updated = { ...prev, [questionId]: answer };
      localStorage.setItem(
        `exam-${params.id}-answers`,
        JSON.stringify(updated)
      );
      return updated;
    });

    // Save current question index
    localStorage.setItem(
      `exam-${params.id}-current`,
      currentQuestion.toString()
    );
  };

  const handleStrike = () => {
    const newStrikes = strikes + 1;
    setStrikes(newStrikes);

    if (newStrikes >= 30) {
      // Auto-submit exam
      router.push(`/student/results/${params.id}`);
    }
  };

  const handleSubmitExam = () => {
    setShowSubmitModal(true);
  };

  const confirmSubmit = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    // const answersArray = Array.isArray(answers) ? answers : [answers];
    const payload = Object.entries(answers).map(([questionId, selected]) => ({
  questionId,
  selected,
  markedForReview: false, // or your real flag
}));

    try {
      const res = await fetch(`/api/student/sumbit/${params.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: user.id,
          testId: params.id,
          answers: payload,
        }),
      });

      const data = await res.json();
      if (data.error) {
        alert("Error submitting exam: " + data.error);
      } else {
        localStorage.removeItem( `exam-${params.id}-answers`);
        localStorage.removeItem(`exam-${params.id}-current`);
    
        // router.push(`/student/results/${data.attemptId}`);
      }
    } catch (err: any) {
      alert("Something went wrong: " + err.message);
    }
  };

  const getQuestionStatus = (index: number) => {
    return answers[mockQuestions[index].id] !== undefined
      ? "answered"
      : "unanswered";
  };

  if (loading) {
    return (
      <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          Getting your test
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold">Mathematics Final Exam</h1>
              <Badge variant="outline" className="rounded-full">
                Question {currentQuestion + 1} of {mockQuestions.length}
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <FaceDetectionStatus detected={faceDetected} strikes={strikes} />
              <ExamTimer
                timeRemaining={timeRemaining}
                onTimeUp={() => confirmSubmit()}
              />
              <Button onClick={handleSubmitExam} className="rounded-xl">
                Submit Exam
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          {tabSwitchCount > 0 && (
            <Alert className="mb-6 rounded-xl border-yellow-200 bg-yellow-50">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                <strong>Warning:</strong> Tab switching detected{" "}
                {tabSwitchCount} time(s). This behavior is being monitored.
              </AlertDescription>
            </Alert>
          )}

        <QuestionCard
  question={mockQuestions[currentQuestion]}
  answer={answers[mockQuestions[currentQuestion]._id]}
  onAnswerChange={(answer) =>
    handleAnswerChange(mockQuestions[currentQuestion]._id, answer)
  }
  handleClearAnswer={() =>
    handleClearAnswer(mockQuestions[currentQuestion]._id)
  }
/>


          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() =>
                setCurrentQuestion((prev) => Math.max(0, prev - 1))
              }
              disabled={currentQuestion === 0}
              className="rounded-xl"
            >
              Previous
            </Button>
            <Button
              onClick={() =>
                setCurrentQuestion((prev) =>
                  Math.min(mockQuestions.length - 1, prev + 1)
                )
              }
              disabled={currentQuestion === mockQuestions.length - 1}
              className="rounded-xl"
            >
              Next
            </Button>
          </div>
        </div>

        {/* Sidebar */}
        <ExamSidebar
          questions={mockQuestions}
          answers={answers}
          currentQuestion={currentQuestion}
          onQuestionSelect={setCurrentQuestion}
        />
      </div>

      {/* Modals */}
      <SubmitExamModal
        open={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        onConfirm={confirmSubmit}
        answeredCount={Object.keys(answers).length}
        totalQuestions={mockQuestions.length}
      />

      <CheatingModal
        open={showCheatingModal}
        onClose={() => setShowCheatingModal(false)}
        reason={cheatingReason}
        strikes={strikes}
        onStrike={handleStrike}
      />
    </div>
  );
}
