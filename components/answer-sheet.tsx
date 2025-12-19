"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

type Answer = "A" | "B" | "C" | "D" | "E" | null

interface ExamState {
  [questionNumber: number]: Answer
}

export default function AnswerSheet() {
  const [answers, setAnswers] = useState<ExamState>({})

  // Generate 80 questions
  const questions = Array.from({ length: 80 }, (_, i) => i + 1)

  const handleAnswerSelect = (questionNumber: number, answer: Answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionNumber]: answer,
    }))
  }

  const handleClearAnswer = (questionNumber: number) => {
    setAnswers((prev) => {
      const newAnswers = { ...prev }
      delete newAnswers[questionNumber]
      return newAnswers
    })
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Right Section - Questions (1/3) */}
      <div className="w-[1000px] bg-white border-l border-gray-200 overflow-y-auto">
        <div className="p-4">
          {/* Header with letters */}
          <div className="sticky top-0 bg-white pb-4 mb-4 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className="flex gap-3">
                <div className="w-8"></div>
                {["E", "D", "C", "B", "A"].map((letter) => (
                  <div key={letter} className="w-6 text-center text-sm font-medium text-gray-700">
                    {letter}
                  </div>
                ))}
              </div>
              <div className="w-8"></div>
              <div className="w-8"></div>
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-0">
            {questions.map((questionNumber) => (
              <div key={questionNumber} className="flex items-center py-1">
                {/* Radio Buttons - 5 per line (A to E) */}
                <div className="flex gap-3">
                  <div className="w-8"></div>
                  {(["E", "D", "C", "B", "A"] as const).map((option) => (
                    <button
                      key={option}
                      className={`w-6 h-6 rounded-full border-2 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                        answers[questionNumber] === option
                          ? "bg-black border-black"
                          : "bg-white border-gray-400 hover:border-gray-600"
                      }`}
                      onClick={() => handleAnswerSelect(questionNumber, option)}
                      aria-label={`سوال ${questionNumber} گزینه ${option}`}
                    >
                      {answers[questionNumber] === option && <div className="w-2 h-2 rounded-full bg-white"></div>}
                    </button>
                  ))}
                </div>

                {/* Clear Button with Circle Inside */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-8 h-8 p-0 mx-2 hover:bg-red-100 hover:text-red-600 transition-colors relative"
                  onClick={() => handleClearAnswer(questionNumber)}
                  disabled={!answers[questionNumber]}
                >
                  <div className="w-6 h-6 rounded-full border border-gray-400 flex items-center justify-center">
                    <X className="w-3 h-3" />
                  </div>
                </Button>

                {/* Question Number */}
                <div className="w-8 text-sm font-medium text-gray-700 text-center">.{questionNumber}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}