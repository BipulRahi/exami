"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { StudentLayout } from "@/components/student-layout"
import { Save, Bell, Shield, Camera, Eye, Volume2 } from "lucide-react"
import { toast } from "sonner"

export default function StudentSettings() {
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    examReminders: true,
    resultNotifications: true,
    systemUpdates: false,
    marketingEmails: false,
  })

  const [privacySettings, setPrivacySettings] = useState({
    shareProgress: false,
    allowDataCollection: true,
    showOnlineStatus: true,
  })

  const [examPreferences, setExamPreferences] = useState({
    fontSize: "medium",
    theme: "light",
    soundEffects: true,
    autoSave: true,
    confirmSubmission: true,
    timeWarnings: true,
  })

  const [accessibilitySettings, setAccessibilitySettings] = useState({
    highContrast: false,
    largeText: false,
    screenReader: false,
    keyboardNavigation: false,
  })

const handleSaveNotifications = () => {
  toast.error("Not allowed right now. This feature is coming in the future.")
}

const handleSavePrivacy = () => {
  toast.error("Not allowed right now. This feature is coming in the future.")
}

const handleSaveExamPreferences = () => {
  toast.error("Not allowed right now. This feature is coming in the future.")
}

const handleSaveAccessibility = () => {
  toast.error("Not allowed right now. This feature is coming in the future.")
}

  return (
    <StudentLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 text-lg mt-2">Customize your exam experience and preferences</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Settings */}
          <div className="lg:col-span-2 space-y-8">
            {/* Notification Settings */}
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <Bell className="h-6 w-6 mr-2" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Choose what notifications you want to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-500">Receive general email notifications</p>
                    </div>
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, emailNotifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Exam Reminders</Label>
                      <p className="text-sm text-gray-500">Get reminded about upcoming exams</p>
                    </div>
                    <Switch
                      checked={notificationSettings.examReminders}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, examReminders: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Result Notifications</Label>
                      <p className="text-sm text-gray-500">Notify when exam results are available</p>
                    </div>
                    <Switch
                      checked={notificationSettings.resultNotifications}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, resultNotifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>System Updates</Label>
                      <p className="text-sm text-gray-500">Updates about platform features and maintenance</p>
                    </div>
                    <Switch
                      checked={notificationSettings.systemUpdates}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, systemUpdates: checked }))
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSaveNotifications}
                  className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Notifications
                </Button>
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <Shield className="h-6 w-6 mr-2" />
                  Privacy Settings
                </CardTitle>
                <CardDescription>Control your privacy and data sharing preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Share Progress</Label>
                      <p className="text-sm text-gray-500">Allow teachers to see your detailed progress</p>
                    </div>
                    <Switch
                      checked={privacySettings.shareProgress}
                      onCheckedChange={(checked) => setPrivacySettings((prev) => ({ ...prev, shareProgress: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Data Collection</Label>
                      <p className="text-sm text-gray-500">Allow anonymous data collection for platform improvement</p>
                    </div>
                    <Switch
                      checked={privacySettings.allowDataCollection}
                      onCheckedChange={(checked) =>
                        setPrivacySettings((prev) => ({ ...prev, allowDataCollection: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Show Online Status</Label>
                      <p className="text-sm text-gray-500">Display when you're online to teachers</p>
                    </div>
                    <Switch
                      checked={privacySettings.showOnlineStatus}
                      onCheckedChange={(checked) =>
                        setPrivacySettings((prev) => ({ ...prev, showOnlineStatus: checked }))
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSavePrivacy}
                  className="rounded-2xl bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Privacy
                </Button>
              </CardContent>
            </Card>

            {/* Exam Preferences */}
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <Eye className="h-6 w-6 mr-2" />
                  Exam Preferences
                </CardTitle>
                <CardDescription>Customize your exam-taking experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fontSize">Font Size</Label>
                    <Select
                      value={examPreferences.fontSize}
                      onValueChange={(value) => setExamPreferences((prev) => ({ ...prev, fontSize: value }))}
                    >
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                        <SelectItem value="extra-large">Extra Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="theme">Theme</Label>
                    <Select
                      value={examPreferences.theme}
                      onValueChange={(value) => setExamPreferences((prev) => ({ ...prev, theme: value }))}
                    >
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="auto">Auto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="flex items-center">
                        <Volume2 className="h-4 w-4 mr-2" />
                        Sound Effects
                      </Label>
                      <p className="text-sm text-gray-500">Play sounds for notifications and warnings</p>
                    </div>
                    <Switch
                      checked={examPreferences.soundEffects}
                      onCheckedChange={(checked) => setExamPreferences((prev) => ({ ...prev, soundEffects: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Auto-Save</Label>
                      <p className="text-sm text-gray-500">Automatically save your answers as you type</p>
                    </div>
                    <Switch
                      checked={examPreferences.autoSave}
                      onCheckedChange={(checked) => setExamPreferences((prev) => ({ ...prev, autoSave: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Confirm Submission</Label>
                      <p className="text-sm text-gray-500">Show confirmation dialog before submitting</p>
                    </div>
                    <Switch
                      checked={examPreferences.confirmSubmission}
                      onCheckedChange={(checked) =>
                        setExamPreferences((prev) => ({ ...prev, confirmSubmission: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Time Warnings</Label>
                      <p className="text-sm text-gray-500">Show warnings when time is running low</p>
                    </div>
                    <Switch
                      checked={examPreferences.timeWarnings}
                      onCheckedChange={(checked) => setExamPreferences((prev) => ({ ...prev, timeWarnings: checked }))}
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSaveExamPreferences}
                  className="rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>

            {/* Accessibility Settings */}
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Accessibility Options</CardTitle>
                <CardDescription>Configure accessibility features for better usability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>High Contrast Mode</Label>
                      <p className="text-sm text-gray-500">Increase contrast for better visibility</p>
                    </div>
                    <Switch
                      checked={accessibilitySettings.highContrast}
                      onCheckedChange={(checked) =>
                        setAccessibilitySettings((prev) => ({ ...prev, highContrast: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Large Text</Label>
                      <p className="text-sm text-gray-500">Use larger text throughout the interface</p>
                    </div>
                    <Switch
                      checked={accessibilitySettings.largeText}
                      onCheckedChange={(checked) =>
                        setAccessibilitySettings((prev) => ({ ...prev, largeText: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Screen Reader Support</Label>
                      <p className="text-sm text-gray-500">Optimize interface for screen readers</p>
                    </div>
                    <Switch
                      checked={accessibilitySettings.screenReader}
                      onCheckedChange={(checked) =>
                        setAccessibilitySettings((prev) => ({ ...prev, screenReader: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Keyboard Navigation</Label>
                      <p className="text-sm text-gray-500">Enhanced keyboard navigation support</p>
                    </div>
                    <Switch
                      checked={accessibilitySettings.keyboardNavigation}
                      onCheckedChange={(checked) =>
                        setAccessibilitySettings((prev) => ({ ...prev, keyboardNavigation: checked }))
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSaveAccessibility}
                  className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Accessibility
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Profile Picture */}
          <div className="lg:col-span-1">
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl">Profile Picture</CardTitle>
                <CardDescription>Update your profile image</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <Avatar className="w-32 h-32 mx-auto">
                   <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="student"
                />
                  <AvatarFallback className="text-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    STUDENT
                  </AvatarFallback>
                </Avatar>
                {/* <Button variant="outline" className="rounded-2xl border-2 bg-transparent">
                  <Camera className="h-4 w-4 mr-2" />
                  Change Picture
                </Button> */}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </StudentLayout>
  )
}
