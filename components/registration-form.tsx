"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { userInfoSchema, type UserInfo } from "@/lib/user-schema"
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"

interface RegistrationFormProps {
  onComplete: (userInfo: UserInfo) => void
}

const iranCities = [
  "تهران",
  "اصفهان",
  "شیراز",
  "مشهد",
  "تبریز",
  "کرج",
  "اهواز",
  "قم",
  "کرمانشاه",
  "رشت",
  "یزد",
  "کرمان",
]

export function RegistrationForm({ onComplete }: RegistrationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<UserInfo>({
    resolver: zodResolver(userInfoSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      age: 18,
      gender: undefined,
      phone: "",
      city: "",
    },
  })

  const onSubmit = async (data: UserInfo) => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    toast.success("اطلاعات شما با موفقیت ثبت شد")
    onComplete(data)
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold text-right">فرم ثبت نام آزمون</CardTitle>
          <CardDescription className="text-base text-right">لطفا اطلاعات خود را با دقت وارد کنید</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem className="text-right">
                      <FormLabel>نام</FormLabel>
                      <Input placeholder="علی" {...field} className="text-right" />
                      <FormMessage className="text-right" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem className="text-right">
                      <FormLabel>نام خانوادگی</FormLabel>
                      <Input placeholder="احمدی" {...field} className="text-right" />
                      <FormMessage className="text-right" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem className="text-right">
                      <FormLabel>سن</FormLabel>
                      <Input
                        type="number"
                        placeholder="25"
                        {...field}
                        onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                        className="text-right"
                      />
                      <FormMessage className="text-right" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem className="text-right space-y-3">
                      <FormLabel>جنسیت</FormLabel>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-row-reverse gap-6"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="male" id="male" />
                          <label htmlFor="male" className="text-sm font-medium cursor-pointer">
                            مرد
                          </label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="female" id="female" />
                          <label htmlFor="female" className="text-sm font-medium cursor-pointer">
                            زن
                          </label>
                        </div>
                      </RadioGroup>
                      <FormMessage className="text-right" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="text-right">
                      <FormLabel>شماره تلفن</FormLabel>
                      <Input type="tel" placeholder="09123456789" {...field} className="text-right" dir="ltr" />
                      <FormMessage className="text-right" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem className="text-right">
                      <FormLabel>شهر</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger className="text-right">
                          <SelectValue placeholder="انتخاب کنید" />
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {iranCities.map((city) => (
                            <SelectItem key={city} value={city} className="text-right">
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-right" />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" className="w-full h-12 text-lg" disabled={isSubmitting}>
                {isSubmitting ? "در حال ثبت..." : "ورود به آزمون"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
