"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Smartphone, Monitor } from "lucide-react"

export function MobileNotSupportedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md rounded-3xl shadow-2xl animate-fade-in-up">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-6">
            <Smartphone className="h-10 w-10 text-purple-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-purple-800 mb-2">Mobile Not Supported</CardTitle>
          <CardDescription className="text-purple-600 text-lg">
            For the best exam experience, please use a desktop or laptop computer.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-purple-50 p-4 rounded-2xl">
            <div className="flex items-center mb-3">
              <Monitor className="h-6 w-6 text-purple-600 mr-2" />
              <h4 className="font-semibold text-purple-800">Recommended Devices:</h4>
            </div>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Desktop Computer</li>
              <li>• Laptop with Webcam</li>
              <li>• Chrome, Firefox, or Safari Browser</li>
              <li>• Stable Internet Connection</li>
            </ul>
          </div>
          <div className="text-center text-sm text-purple-600">
            <p>Mobile support is coming soon!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
