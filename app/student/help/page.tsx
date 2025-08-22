"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { StudentLayout } from "@/components/student-layout"

export default function HelpPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.email || !form.message) {
      toast.error("Email and message are required")
      return
    }

    // Later you can send this to API
    toast.success("Message sent to developer!")
    setForm({ name: "", email: "", message: "" })
  }

  return (
    <StudentLayout>

    
    <div className="max-w-2xl mx-auto p-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Help & Support</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600">
            Need help? You can reach out to the developer directly or use the form below.
          </p>

          <div className="bg-gray-100 p-4 rounded-lg">
            <p><strong>Developer Contact:</strong></p>
            <p>Email: <a href="mailto:developer@example.com" className="text-blue-600">developer@example.com</a></p>
            <p>GitHub: <a href="https://github.com/yourgithub" target="_blank" className="text-blue-600">yourgithub</a></p>
            <p>LinkedIn: <a href="https://linkedin.com/in/yourprofile" target="_blank" className="text-blue-600">yourprofile</a></p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              placeholder="Your Name (optional)"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <Input
              placeholder="Your Email *"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <Textarea
              placeholder="Write your issue or message *"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
            />
            <Button type="submit" className="w-full">Send Message</Button>
          </form>
        </CardContent>
      </Card>
    </div>
    </StudentLayout>
  )
}
