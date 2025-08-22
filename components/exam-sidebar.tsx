"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Circle, Code, List } from "lucide-react"

interface Question {
  id: number
  type: "mcq" | "single" | "coding"
  question: string
  marks: number
}

interface ExamSidebarProps {
  questions: Question[]
  answers: Record<number, any>
  currentQuestion: number
  onQuestionSelect: (index: number) => void
}

export function ExamSidebar({ questions, answers, currentQuestion, onQuestionSelect }: ExamSidebarProps) {
  const getQuestionIcon = (type: string) => {
    switch (type) {
      case "mcq":
        return <List className="h-4 w-4" />
      case "single":
        return <Circle className="h-4 w-4" />
      case "coding":
        return <Code className="h-4 w-4" />
      default:
        return <Circle className="h-4 w-4" />
    }
  }

  const getQuestionStatus = (questionId: number) => {
    // console.log(questionId)
    return answers[questionId] !== undefined ? "answered" : "unanswered"
  }

  const answeredCount = Object.keys(answers).length
  const totalQuestions = questions.length

  return (
    <div className="w-80 bg-white border-l shadow-sm p-6 space-y-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-blue-600">
              {answeredCount}/{totalQuestions}
            </div>
            <p className="text-sm text-gray-600">Questions Answered</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {questions.map((question, index) => {
              const status = getQuestionStatus(question._id)
              const isCurrent = index === currentQuestion

              return (
                <Button
                  key={question._id}
                  variant={isCurrent ? "default" : "ghost"}
                  onClick={() => onQuestionSelect(index)}
                  className={`w-full justify-start rounded-xl h-auto p-3 ${isCurrent ? "bg-blue-600 text-white" : ""}`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      {getQuestionIcon(question.type)}
                      <div className="text-left">
                        <div className="font-medium">Q{index + 1}</div>
                        <div className="text-xs opacity-75">{question.marks} marks</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {status === "answered" ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Circle className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </div>
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Legend</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-sm">Answered</span>
          </div>
          <div className="flex items-center space-x-2">
            <Circle className="h-4 w-4 text-gray-400" />
            <span className="text-sm">Not Answered</span>
          </div>
          <div className="flex items-center space-x-2">
            <List className="h-4 w-4" />
            <span className="text-sm">Multiple Choice</span>
          </div>
          <div className="flex items-center space-x-2">
            <Circle className="h-4 w-4" />
            <span className="text-sm">Single Choice</span>
          </div>
          <div className="flex items-center space-x-2">
            <Code className="h-4 w-4" />
            <span className="text-sm">Coding</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
