"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { TeacherLayout } from "@/components/teacher-layout";
import { Plus, Trash2, Shield, Save, Eye } from "lucide-react";
import { toast } from "sonner";

interface Question {
  id: string;
  type: "mcq" | "single" | "text" | "coding";
  question: string;
  options?: string[];
  correctAnswer?: string | number;
  marks: number;
  explanation?: string;
}

export default function CreateTest() {
  const [testData, setTestData] = useState({
    title: "",
    subject: "",
    description: "",
    duration: 60,
    totalMarks: 0,
    instructions: "",
    scheduledDate: "",
    scheduledTime: "",
    cheatingDetection: true,
    randomizeQuestions: false,
    showResults: true,
    allowRetake: false,
  });

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<Question>({
    id: "",
    type: "mcq",
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    marks: 1,
    explanation: "",
  });
  const [loading, setIsLoading] = useState(false);

  const addQuestion = () => {
    if (!currentQuestion.question.trim()) return;

   const { question, options, correctAnswer, marks, type } = currentQuestion;

  // Check question text
  if (!question.trim()) {
    toast.error("Please enter the question text.");
    return;
  }

  // Check marks
  if (!marks || marks <= 0) {
    toast.error("Please enter valid marks.");
    return;
  }

  // For MCQ: check all options filled and at least one correct answer
  if (type === "mcq") {
    if (!options || options.some((opt) => !opt.trim())) {
      toast.error("Please fill all options for MCQ.");
      return;
    }
    if (!Array.isArray(correctAnswer) || correctAnswer.length === 0) {
      toast.error("Please select at least one correct answer for MCQ.");
      return;
    }
  }

  // For Single Choice: check all options filled and correctAnswer selected
  if (type === "single") {
    if (!options || options.some((opt) => !opt.trim())) {
      toast.error("Please fill all options for single choice question.");
      return;
    }
    if (correctAnswer === null || correctAnswer === undefined) {
      toast.error("Please select the correct answer.");
      return;
    }
  }

  // For Text / Coding: optional to check sample answer if required
  if ((type === "text" || type === "coding") && !question.trim()) {
    toast.error("Question cannot be empty.");
    return;
  }


    const newQuestion = {
      ...currentQuestion,
      id: Date.now().toString(),
    };

    setQuestions([...questions, newQuestion]);
    setCurrentQuestion({
      id: "",
      type: "mcq",
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      marks: 1,
      explanation: "",
    });

    // Update total marks
    setTestData((prev) => ({
      ...prev,
      totalMarks: prev.totalMarks + newQuestion.marks,
    }));
  };

  const removeQuestion = (id: string) => {
    const questionToRemove = questions.find((q) => q.id === id);
    if (questionToRemove) {
      setQuestions(questions.filter((q) => q.id !== id));
      setTestData((prev) => ({
        ...prev,
        totalMarks: prev.totalMarks - questionToRemove.marks,
      }));
    }
  };
  const handleSaveTest = async () => {
    console.log("hi")
    if (!testData.title || !testData.subject || questions.length === 0) {
      alert(
        "Please fill in all required fields and add at least one question."
      );
      return;
    }
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const i = toast.loading("Generating the test");
    console.log(questions)
    
    setIsLoading(true);
    try {
      const res = await fetch("/api/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testData,
          questions,
          teacherId: user?.id,
        }),
      });

      const data = await res.json();
      console.log(data);
      if (data.error) {
        toast.error("generation failed", { description: data.error, id: i });
      } else {
        toast.success("Test generated ", {
          description: `Your ${data.title} test for ${data.subject} created succesfully`,
          id: i,
        });
        window.location.href = "/teacher/tests";
      }
    } catch (err: any) {
      toast.error("Error happen", { description: err.message, id: i });
    } finally {
      setIsLoading(false);
    }
  };
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value;
    const today = new Date().toISOString().split("T")[0];

    if (selectedDate < today) {
      toast.warning(" Scheduled date cannot be in the past!");
    }

    setTestData((prev) => ({
      ...prev,
      scheduledDate: selectedDate <today ? "":selectedDate,
    }));
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedTime = e.target.value;
    const today = new Date().toISOString().split("T")[0];
    const now = new Date().toTimeString().slice(0, 5);

    if (testData.scheduledDate === today && selectedTime < now) {
      toast.warning("⚠️ Scheduled time cannot be in the past!");
      return;
    }

    setTestData((prev) => ({
      ...prev,
      scheduledTime: (testData.scheduledDate === today && selectedTime < now) ? "":selectedTime,
    }));
  };

  const handlePreview = () => {
    // Here you would open preview modal
    console.log("Preview test:", { testData, questions });
  };

  if (loading) {
    return (
      <div className="flex w-full h-[100vh]  justify-center items-center">
        <div className="text-center flex items-center gap-2 space-y-6">
          <div className="spinner mr-2"></div>
          Generating the test hold tight !
        </div>
      </div>
    );
  }

  return (
    <TeacherLayout>
      <div className="space-y-8">
        {/* Header */}

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Create New Test
            </h1>
            <p className="text-gray-600 text-lg mt-2">
              Design and configure your examination
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handlePreview}
              variant="outline"
              className="rounded-2xl border-2 bg-transparent"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button
              onClick={handleSaveTest}
              className="rounded-2xl bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Test
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Test Configuration */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl">Test Configuration</CardTitle>
                <CardDescription>
                  Basic test settings and information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Test Title *</Label>
                  <Input
                    id="title"
                    value={testData.title}
                    onChange={(e) =>
                      setTestData((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    className="rounded-2xl"
                    placeholder="Enter test title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Select
                    value={testData.subject}
                    onValueChange={(value) =>
                      setTestData((prev) => ({ ...prev, subject: value }))
                    }
                  >
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      <SelectItem value="mathematics">Mathematics</SelectItem>
                      <SelectItem value="physics">Physics</SelectItem>
                      <SelectItem value="chemistry">Chemistry</SelectItem>
                      <SelectItem value="computer-science">
                        Computer Science
                      </SelectItem>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="biology">Biology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={testData.description}
                    onChange={(e) =>
                      setTestData((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className="rounded-2xl"
                    placeholder="Brief description of the test"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={testData.duration}
                      onChange={(e) =>
                        setTestData((prev) => ({
                          ...prev,
                          duration: Number.parseInt(e.target.value),
                        }))
                      }
                      className="rounded-2xl"
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Total Marks</Label>
                    <Input
                      value={testData.totalMarks}
                      disabled
                      className="rounded-2xl bg-gray-50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scheduledDate">Scheduled Date</Label>
                  <Input
                    id="scheduledDate"
                    type="date"
                    value={testData.scheduledDate}
                    onChange={handleDateChange}
                    className="rounded-2xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scheduledTime">Scheduled Time</Label>
                  <Input
                    id="scheduledTime"
                    type="time"
                    value={testData.scheduledTime}
                    onChange={handleTimeChange}
                    className="rounded-2xl"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl">Security Settings</CardTitle>
                <CardDescription>
                  Configure exam security and monitoring
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="flex items-center">
                      <Shield className="h-4 w-4 mr-2" />
                      Cheating Detection
                    </Label>
                    <p className="text-sm text-gray-500">
                      Enable AI-powered monitoring
                    </p>
                  </div>
                  <Switch
                    checked={testData.cheatingDetection}
                    onCheckedChange={(checked) =>
                      setTestData((prev) => ({
                        ...prev,
                        cheatingDetection: checked,
                      }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Randomize Questions</Label>
                    <p className="text-sm text-gray-500">
                      Shuffle question order
                    </p>
                  </div>
                  <Switch
                    checked={testData.randomizeQuestions}
                    onCheckedChange={(checked) =>
                      setTestData((prev) => ({
                        ...prev,
                        randomizeQuestions: checked,
                      }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Show Results</Label>
                    <p className="text-sm text-gray-500">
                      Display results after submission
                    </p>
                  </div>
                  <Switch
                    checked={testData.showResults}
                    onCheckedChange={(checked) =>
                      setTestData((prev) => ({
                        ...prev,
                        showResults: checked,
                      }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Allow Retake</Label>
                    <p className="text-sm text-gray-500">
                      Students can retake the exam
                    </p>
                  </div>
                  <Switch
                    checked={testData.allowRetake}
                    onCheckedChange={(checked) =>
                      setTestData((prev) => ({
                        ...prev,
                        allowRetake: checked,
                      }))
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Builder */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl">Add Question</CardTitle>
                <CardDescription>
                  Create questions for your test
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Question Type</Label>
                    <Select
                      value={currentQuestion.type}
                      onValueChange={(value: any) =>
                        setCurrentQuestion((prev) => ({
                          ...prev,
                          type: value,
                        }))
                      }
                    >
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="mcq">
                          Multiple Choice (Multiple Answers)
                        </SelectItem>
                        <SelectItem value="single">Single Choice</SelectItem>
                        <SelectItem value="text">Text Answer</SelectItem>
                        <SelectItem value="coding">Coding Question</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Marks</Label>
                    <Input
                      type="number"
                      value={currentQuestion.marks}
                      onChange={(e) =>
                        setCurrentQuestion((prev) => ({
                          ...prev,
                          marks: Number.parseInt(e.target.value) || 1,
                        }))
                      }
                      className="rounded-2xl"
                      min="1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Question *</Label>
                  <Textarea
                    value={currentQuestion.question}
                    onChange={(e) =>
                      setCurrentQuestion((prev) => ({
                        ...prev,
                        question: e.target.value,
                      }))
                    }
                    className="rounded-2xl"
                    placeholder="Enter your question here..."
                    rows={3}
                  />
                </div>

                {(currentQuestion.type === "mcq" ||
                  currentQuestion.type === "single") && (
                  <div className="space-y-3">
                    <Label>Options</Label>
                    {currentQuestion.options?.map((option, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="flex items-center">
                          <input
                            type={
                              currentQuestion.type === "single"
                                ? "radio"
                                : "checkbox"
                            }
                            name="correct-answer"
                            checked={
                              currentQuestion.type === "single"
                                ? currentQuestion.correctAnswer === index
                                : Array.isArray(
                                    currentQuestion.correctAnswer
                                  ) &&
                                  currentQuestion.correctAnswer.includes(index)
                            }
                            onChange={() => {
                              if (currentQuestion.type === "single") {
                                setCurrentQuestion((prev) => ({
                                  ...prev,
                                  correctAnswer: index,
                                }));
                              } else {
                                const current = Array.isArray(
                                  currentQuestion.correctAnswer
                                )
                                  ? currentQuestion.correctAnswer
                                  : [];
                                const updated = current.includes(index)
                                  ? current.filter((i) => i !== index)
                                  : [...current, index];
                                setCurrentQuestion((prev) => ({
                                  ...prev,
                                  correctAnswer: updated,
                                }));
                              }
                            }}
                            className="mr-2"
                          />
                        </div>
                        <Input
                          value={option}
                          onChange={(e) => {
                            const newOptions = [
                              ...(currentQuestion.options || []),
                            ];
                            newOptions[index] = e.target.value;
                            setCurrentQuestion((prev) => ({
                              ...prev,
                              options: newOptions,
                            }));
                          }}
                          className="rounded-2xl"
                          placeholder={`Option ${index + 1}`}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {currentQuestion.type === "text" && (
                  <div className="space-y-2">
                    <Label>Sample Answer (Optional)</Label>
                    <Textarea
                      value={currentQuestion.correctAnswer as string}
                      onChange={(e) =>
                        setCurrentQuestion((prev) => ({
                          ...prev,
                          correctAnswer: e.target.value,
                        }))
                      }
                      className="rounded-2xl"
                      placeholder="Provide a sample answer for reference..."
                      rows={2}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Explanation (Optional)</Label>
                  <Textarea
                    value={currentQuestion.explanation}
                    onChange={(e) =>
                      setCurrentQuestion((prev) => ({
                        ...prev,
                        explanation: e.target.value,
                      }))
                    }
                    className="rounded-2xl"
                    placeholder="Explain the correct answer..."
                    rows={2}
                  />
                </div>

                <Button
                  onClick={addQuestion}
                  className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Question
                </Button>
              </CardContent>
            </Card>

            {/* Questions List */}
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl flex items-center justify-between">
                  Questions ({questions.length})
                  <Badge className="bg-blue-100 text-blue-800">
                    {testData.totalMarks} marks total
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {questions.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Plus className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>
                      No questions added yet. Create your first question above.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {questions.map((question, index) => (
                      <div
                        key={question.id}
                        className="border rounded-2xl p-4 bg-gray-50"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="rounded-full">
                                Q{index + 1}
                              </Badge>
                              <Badge
                                variant="outline"
                                className="rounded-full capitalize"
                              >
                                {question.type}
                              </Badge>
                              <Badge className="bg-green-100 text-green-800 rounded-full">
                                {question.marks} marks
                              </Badge>
                            </div>
                            <p className="text-gray-900 font-medium">
                              {question.question}
                            </p>
                            {question.options && (
                              <div className="mt-2 space-y-1">
                                {question.options.map((option, optIndex) => (
                                  <div
                                    key={optIndex}
                                    className="text-sm text-gray-600 flex items-center"
                                  >
                                    <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs mr-2">
                                      {String.fromCharCode(65 + optIndex)}
                                    </span>
                                    {option}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          <Button
                            onClick={() => removeQuestion(question.id)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:bg-red-50 rounded-xl"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </TeacherLayout>
  );
}
