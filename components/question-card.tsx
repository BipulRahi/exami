"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Play, Code } from "lucide-react"

interface Question {
  id: number
  type: "mcq" | "single" | "coding"
  question: string
  options?: string[]
  correctAnswer?: number | number[]
  marks: number
  starterCode?: string
  handleClearAnswer: () => void;

}

interface QuestionCardProps {
  question: Question
  answer?: any
  onAnswerChange: (answer: any) => void
  handleClearAnswer: () => void;

}

export function QuestionCard({ question, answer, onAnswerChange ,handleClearAnswer}: QuestionCardProps) {
  const [code, setCode] = useState(answer || question.starterCode || "")
  const [output, setOutput] = useState("")
  const [isRunning, setIsRunning] = useState(false)

  const handleRunCode = async () => {
    setIsRunning(true)
    // Simulate code execution
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setOutput("Code executed successfully!\nOutput: 120")
    setIsRunning(false)
  }

  const renderMCQ = () => (
    <div className="space-y-3">
      {question.options?.map((option, index) => (
        <div key={index} className="flex items-center space-x-3">
          <Checkbox
            id={`option-${index}`}
            checked={Array.isArray(answer) ? answer.includes(index) : false}
            onCheckedChange={(checked) => {
              const currentAnswers = Array.isArray(answer) ? answer : []
              if (checked) {
                onAnswerChange([...currentAnswers, index])
              } else {
                onAnswerChange(currentAnswers.filter((a: number) => a !== index))
              }
            }}
          />
          <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer p-3 rounded-lg border hover:bg-gray-50">
            {option}
          </Label>
        </div>
      ))}
    </div>
  )

  const renderSingleChoice = () => (
    <RadioGroup value={answer?.toString()} onValueChange={(value) => onAnswerChange(Number.parseInt(value))}>
      <div className="space-y-3">
        {question.options?.map((option, index) => (
          <div key={index} className="flex items-center space-x-3">
            <RadioGroupItem value={index.toString()} id={`single-${index}`} />
            <Label htmlFor={`single-${index}`} className="flex-1 cursor-pointer p-3 rounded-lg border hover:bg-gray-50">
              {option}
            </Label>
          </div>
        ))}
      </div>
    </RadioGroup>
  )

  const renderCoding = () => (
    <div className="space-y-4">
      <div className="relative">
        <Textarea
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            onAnswerChange(e.target.value)
          }}
          className="font-mono text-sm min-h-[300px] rounded-xl"
          placeholder="Write your code here..."
        />
        <div className="absolute top-2 right-2">
          <Button onClick={handleRunCode} disabled={isRunning} size="sm" className="rounded-lg">
            {isRunning ? (
              "Running..."
            ) : (
              <>
                <Play className="h-4 w-4 mr-1" />
                Run
              </>
            )}
          </Button>
        </div>
      </div>

      {output && (
        <div className="bg-gray-900 text-green-400 p-4 rounded-xl font-mono text-sm">
          <div className="flex items-center mb-2">
            <Code className="h-4 w-4 mr-2" />
            Output:
          </div>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  )

  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">Question {question.id}</CardTitle>
          <div className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
            {question.marks} marks
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-gray-900 text-base leading-relaxed">{question.question}</div>

        {question.type === "mcq" && renderMCQ()}
        {question.type === "single" && renderSingleChoice()}
        {question.type === "coding" && renderCoding()}
      </CardContent>
      <Button
  variant="outline"
  onClick={() => handleClearAnswer(question.id)}
>
  Clear Answer
</Button>

    </Card>
  )
}
