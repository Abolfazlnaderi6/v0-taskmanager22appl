"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown, ZoomIn, ZoomOut, CheckCircle, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function PDFViewer() {
  const [zoom, setZoom] = useState(100)
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 1
  const { toast } = useToast()

  const handleZoomIn = () => {
    if (zoom < 200) {
      setZoom((prev) => prev + 10)
      toast({
        title: "بزرگنمایی افزایش یافت",
        description: `${zoom + 10}%`,
      })
    }
  }

  const handleZoomOut = () => {
    if (zoom > 50) {
      setZoom((prev) => prev - 10)
      toast({
        title: "بزرگنمایی کاهش یافت",
        description: `${zoom - 10}%`,
      })
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handleSubmit = () => {
    toast({
      title: "ارسال آزمون",
      description: "آیا مطمئن هستید که می‌خواهید آزمون را ارسال کنید؟",
    })
  }

  const handleSaveAnswer = () => {
    toast({
      title: "پاسخ ثبت شد",
      description: "پاسخ شما با موفقیت ذخیره شد",
    })
  }

  return (
    <div className="relative h-[calc(100vh-180px)]">
      {/* PDF Content */}
      <div className="h-full overflow-auto bg-slate-100 p-8">
        <div
          className="max-w-4xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden"
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}
        >
          <img src="/images/photo-5839066734395067274-y.jpg" alt="سوالات آزمون" className="w-full" />
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        {/* Submit Exam Button */}
        <Button
          onClick={handleSubmit}
          className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-lg hover:shadow-xl transition-all"
          title="ارسال آزمون"
        >
          <Send className="w-6 h-6" />
        </Button>

        {/* Page Up Button */}
        <Button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className="w-14 h-14 rounded-full bg-slate-700 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          title="صفحه قبل"
        >
          <ChevronUp className="w-6 h-6" />
        </Button>

        {/* Page Down Button */}
        <Button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="w-14 h-14 rounded-full bg-slate-700 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          title="صفحه بعد"
        >
          <ChevronDown className="w-6 h-6" />
        </Button>

        {/* Zoom In Button */}
        <Button
          onClick={handleZoomIn}
          disabled={zoom >= 200}
          className="w-14 h-14 rounded-full bg-slate-700 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          title="بزرگنمایی"
        >
          <ZoomIn className="w-6 h-6" />
        </Button>

        {/* Zoom Out Button */}
        <Button
          onClick={handleZoomOut}
          disabled={zoom <= 50}
          className="w-14 h-14 rounded-full bg-slate-700 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          title="کوچکنمایی"
        >
          <ZoomOut className="w-6 h-6" />
        </Button>

        {/* Save Answer Button */}
        <Button
          onClick={handleSaveAnswer}
          className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-lg hover:shadow-xl transition-all"
          title="ثبت پاسخ"
        >
          <CheckCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
