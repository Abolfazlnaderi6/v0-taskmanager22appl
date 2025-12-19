"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { BookOpen } from "lucide-react"
import { toPersianNumber } from "@/lib/persian-utils"
import type { UserInfo } from "@/lib/user-schema"

interface ExamHeaderProps {
  userInfo: UserInfo | null
}

export function ExamHeader({ userInfo }: ExamHeaderProps) {
  const [remainingTime, setRemainingTime] = useState(3600) // 60 minutes in seconds
  const startTime = "60:00"
  const examDate = "1404/8/28"

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 0) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${toPersianNumber(String(mins).padStart(2, "0"))}:${toPersianNumber(String(secs).padStart(2, "0"))}`
  }

  return (
    <div className="bg-slate-900 p-4">
      <div className="grid grid-cols-4 gap-3 max-w-7xl mx-auto">
        {/* Exam Name Card */}
        <Card className="bg-slate-800 border-slate-700 p-4 flex items-center gap-3">
          <div className="bg-white p-2 rounded">
            <BookOpen className="w-6 h-6 text-slate-900" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium truncate">
              {userInfo ? `${userInfo.firstName} ${userInfo.lastName}` : "پزشک"}
            </div>
            {userInfo && (
              <div className="text-slate-400 text-xs">
                {userInfo.gender === "male" ? "مرد" : "زن"} - {toPersianNumber(userInfo.age)} سال
              </div>
            )}
          </div>
        </Card>

        {/* Date Card */}
        <Card className="bg-slate-800 border-slate-700 p-4 flex flex-col justify-center">
          <div className="text-slate-400 text-xs mb-1">تاریخ آزمون</div>
          <div className="text-white text-lg font-bold">{examDate}</div>
          <div className="text-slate-500 text-xs">11/2025/19</div>
        </Card>

        {/* Remaining Time Card */}
        <Card className="bg-slate-800 border-slate-700 p-4 flex flex-col justify-center">
          <div className="text-slate-400 text-xs mb-1">زمان باقی مانده</div>
          <div className={`text-2xl font-bold ${remainingTime < 300 ? "text-red-500" : "text-white"}`}>
            {formatTime(remainingTime)}
          </div>
        </Card>

        {/* Start Time Card */}
        <Card className="bg-slate-800 border-slate-700 p-4 flex flex-col justify-center">
          <div className="text-slate-400 text-xs mb-1">ساعت شروع</div>
          <div className="text-white text-lg font-bold">{startTime}</div>
        </Card>
      </div>

      {/* User Info Row */}
      {userInfo && (
        <div className="max-w-7xl mx-auto mt-3 flex gap-4 text-sm">
          <Card className="bg-slate-800 border-slate-700 px-4 py-2 flex items-center gap-2">
            <span className="text-slate-400">تلفن:</span>
            <span className="text-white" dir="ltr">
              {userInfo.phone}
            </span>
          </Card>
          <Card className="bg-slate-800 border-slate-700 px-4 py-2 flex items-center gap-2">
            <span className="text-slate-400">شهر:</span>
            <span className="text-white">{userInfo.city}</span>
          </Card>
        </div>
      )}
    </div>
  )
}
