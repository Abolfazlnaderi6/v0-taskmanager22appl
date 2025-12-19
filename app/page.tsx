"use client"

import { useState } from "react"
import { ExamHeader } from "@/components/exam-header"
import { PDFViewer } from "@/components/pdf-viewer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import AnswerSheet from "@/components/answer-sheet"

export default function OnlineExamSystem() {
  const [userInfo, setUserInfo] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    phone: "",
    city: "",
  })

  return (
    <div className="min-h-screen bg-slate-50" dir="rtl">
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 p-4 border-b">
        <div className="container mx-auto">
          <ExamHeader />
        </div>
      </div>

      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <PDFViewer />
          </div>

          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-lg shadow-md p-3 border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-800 mb-2">اطلاعات فردی</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label htmlFor="firstName" className="text-xs">
                    نام
                  </Label>
                  <Input
                    id="firstName"
                    value={userInfo.firstName}
                    onChange={(e) => setUserInfo({ ...userInfo, firstName: e.target.value })}
                    placeholder="نام"
                    className="h-8 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="lastName" className="text-xs">
                    نام خانوادگی
                  </Label>
                  <Input
                    id="lastName"
                    value={userInfo.lastName}
                    onChange={(e) => setUserInfo({ ...userInfo, lastName: e.target.value })}
                    placeholder="نام خانوادگی"
                    className="h-8 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="age" className="text-xs">
                    سن
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    value={userInfo.age}
                    onChange={(e) => setUserInfo({ ...userInfo, age: e.target.value })}
                    placeholder="سن"
                    className="h-8 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <Label className="text-xs">جنسیت</Label>
                  <Select
                    value={userInfo.gender}
                    onValueChange={(value) => setUserInfo({ ...userInfo, gender: value })}
                  >
                    <SelectTrigger className="h-8 text-sm">
                      <SelectValue placeholder="جنسیت" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">مرد</SelectItem>
                      <SelectItem value="female">زن</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="phone" className="text-xs">
                    تلفن
                  </Label>
                  <Input
                    id="phone"
                    value={userInfo.phone}
                    onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
                    placeholder="تلفن"
                    className="h-8 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="city" className="text-xs">
                    شهر
                  </Label>
                  <Input
                    id="city"
                    value={userInfo.city}
                    onChange={(e) => setUserInfo({ ...userInfo, city: e.target.value })}
                    placeholder="شهر"
                    className="h-8 text-sm"
                  />
                </div>
              </div>
            </div>

            <AnswerSheet />
          </div>
        </div>
      </div>
    </div>
  )
}
