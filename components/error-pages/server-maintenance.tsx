"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Clock } from "lucide-react"

export function ServerMaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg rounded-3xl shadow-2xl animate-fade-in-up">
        <CardHeader className="text-center">
          <div className="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <Settings className="h-12 w-12 text-blue-600 animate-spin" style={{ animationDuration: "3s" }} />
          </div>
          <CardTitle className="text-3xl font-bold text-blue-800 mb-2">Under Maintenance</CardTitle>
          <CardDescription className="text-blue-600 text-lg">
            We're currently performing scheduled maintenance to improve your experience.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-2xl text-center">
            <Clock className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-blue-800 mb-2">Estimated Downtime</h4>
            <p className="text-blue-700">30 minutes - 2 hours</p>
          </div>
          <div className="text-center text-sm text-blue-600">
            <p>We apologize for any inconvenience. Please check back shortly.</p>
            <p className="mt-2">For urgent matters, contact support at support@exampro.com</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
