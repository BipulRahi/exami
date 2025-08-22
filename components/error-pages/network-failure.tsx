"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { WifiOff, RefreshCw } from "lucide-react"

export function NetworkFailurePage() {
  const handleRetry = () => {
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md rounded-3xl shadow-2xl animate-fade-in-up">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <WifiOff className="h-10 w-10 text-orange-600" />
          </div>
          <CardTitle className="text-3xl font-bold text-orange-800 mb-2">Network Error</CardTitle>
          <CardDescription className="text-orange-600 text-lg">
            Unable to connect to our servers. Please check your internet connection.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-orange-50 p-4 rounded-2xl">
            <h4 className="font-semibold text-orange-800 mb-2">Troubleshooting Steps:</h4>
            <ul className="text-sm text-orange-700 space-y-1">
              <li>• Check your internet connection</li>
              <li>• Try refreshing the page</li>
              <li>• Disable VPN if active</li>
              <li>• Contact support if issue persists</li>
            </ul>
          </div>
          <Button
            onClick={handleRetry}
            className="w-full rounded-2xl py-3 text-lg font-semibold bg-orange-600 hover:bg-orange-700 transform hover:scale-105 transition-all duration-300"
          >
            <RefreshCw className="h-5 w-5 mr-2" />
            Retry Connection
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
