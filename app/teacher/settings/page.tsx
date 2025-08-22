"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TeacherLayout } from "@/components/teacher-layout"
import { Save, Bell, Shield, User, Camera } from "lucide-react"
import { toast } from "sonner"

export default function TeacherSettings() {
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    title: "",
    bio: "",
    institution: "",
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    examAlerts: true,
    studentSubmissions: true,
    securityAlerts: true,
    weeklyReports: false,
    marketingEmails: false,
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    sessionTimeout: "30",
    defaultCheatingDetection: true,
    autoLockExams: true,
    requireStrongPasswords: true,
  })

  const [examDefaults, setExamDefaults] = useState({
    defaultDuration: "60",
    defaultMarks: "100",
    showResults: true,
    allowRetake: false,
    randomizeQuestions: false,
    timeWarning: "10",
  })

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setProfileData((prev) => ({
          ...prev,
          name: parsed.name || "",
          email: parsed.email || "",
          id: parsed.id || "",
        }))
      } catch (err) {
        console.error("Error parsing user from localStorage", err)
      }
    }
  }, [])

  const handleFutureFeature = () => {
    toast.error("🚧 This feature will be available in future!")
  }

  return (
    <TeacherLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 text-lg mt-2">Manage your account preferences and configurations</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Settings */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <User className="h-6 w-6 mr-2" />
                  Profile Information
                </CardTitle>
                <CardDescription>Update your personal and professional details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="Id">Id</Label>
                    <Input
                      id="Id"
                      value={profileData._id}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, Id: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Input
                      id="department"
                      value={profileData.department}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, department: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="institution">Institution</Label>
                    <Input
                      id="institution"
                      value={profileData.institution}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, institution: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={profileData.bio}
                    onChange={(e) => setProfileData((prev) => ({ ...prev, bio: e.target.value }))}
                    className="rounded-2xl"
                    rows={4}
                  />
                </div>
                <Button
                  onClick={handleFutureFeature}
                  className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Profile
                </Button>
              </CardContent>
            </Card>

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
                      <Label>Exam Alerts</Label>
                      <p className="text-sm text-gray-500">Get notified about exam status changes</p>
                    </div>
                    <Switch
                      checked={notificationSettings.examAlerts}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, examAlerts: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Student Submissions</Label>
                      <p className="text-sm text-gray-500">Notify when students submit exams</p>
                    </div>
                    <Switch
                      checked={notificationSettings.studentSubmissions}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, studentSubmissions: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Security Alerts</Label>
                      <p className="text-sm text-gray-500">Important security and cheating alerts</p>
                    </div>
                    <Switch
                      checked={notificationSettings.securityAlerts}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, securityAlerts: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Weekly Reports</Label>
                      <p className="text-sm text-gray-500">Receive weekly performance summaries</p>
                    </div>
                    <Switch
                      checked={notificationSettings.weeklyReports}
                      onCheckedChange={(checked) =>
                        setNotificationSettings((prev) => ({ ...prev, weeklyReports: checked }))
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={handleFutureFeature}
                  className="rounded-2xl bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Notifications
                </Button>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <Shield className="h-6 w-6 mr-2" />
                  Security Settings
                </CardTitle>
                <CardDescription>Configure security and privacy options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Two-Factor Authentication</Label>
                      <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                    </div>
                    <Switch
                      checked={securitySettings.twoFactorAuth}
                      onCheckedChange={(checked) =>
                        setSecuritySettings((prev) => ({ ...prev, twoFactorAuth: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Default Cheating Detection</Label>
                      <p className="text-sm text-gray-500">Enable cheating detection for new exams by default</p>
                    </div>
                    <Switch
                      checked={securitySettings.defaultCheatingDetection}
                      onCheckedChange={(checked) =>
                        setSecuritySettings((prev) => ({ ...prev, defaultCheatingDetection: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Auto-Lock Exams</Label>
                      <p className="text-sm text-gray-500">Automatically lock exams after time expires</p>
                    </div>
                    <Switch
                      checked={securitySettings.autoLockExams}
                      onCheckedChange={(checked) =>
                        setSecuritySettings((prev) => ({ ...prev, autoLockExams: checked }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                    <Select
                      value={securitySettings.sessionTimeout}
                      onValueChange={(value) => setSecuritySettings((prev) => ({ ...prev, sessionTimeout: value }))}
                    >
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button
                  onClick={handleFutureFeature}
                  className="rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Security
                </Button>
              </CardContent>
            </Card>

            {/* Exam Defaults */}
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Exam Default Settings</CardTitle>
                <CardDescription>Set default values for new exams</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="defaultDuration">Default Duration (minutes)</Label>
                    <Input
                      id="defaultDuration"
                      type="number"
                      value={examDefaults.defaultDuration}
                      onChange={(e) => setExamDefaults((prev) => ({ ...prev, defaultDuration: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="defaultMarks">Default Total Marks</Label>
                    <Input
                      id="defaultMarks"
                      type="number"
                      value={examDefaults.defaultMarks}
                      onChange={(e) => setExamDefaults((prev) => ({ ...prev, defaultMarks: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeWarning">Time Warning (minutes before end)</Label>
                    <Input
                      id="timeWarning"
                      type="number"
                      value={examDefaults.timeWarning}
                      onChange={(e) => setExamDefaults((prev) => ({ ...prev, timeWarning: e.target.value }))}
                      className="rounded-2xl"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Show Results by Default</Label>
                      <p className="text-sm text-gray-500">Display results to students after submission</p>
                    </div>
                    <Switch
                      checked={examDefaults.showResults}
                      onCheckedChange={(checked) => setExamDefaults((prev) => ({ ...prev, showResults: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Allow Retake by Default</Label>
                      <p className="text-sm text-gray-500">Allow students to retake exams</p>
                    </div>
                    <Switch
                      checked={examDefaults.allowRetake}
                      onCheckedChange={(checked) => setExamDefaults((prev) => ({ ...prev, allowRetake: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Randomize Questions by Default</Label>
                      <p className="text-sm text-gray-500">Shuffle question order for each student</p>
                    </div>
                    <Switch
                      checked={examDefaults.randomizeQuestions}
                      onCheckedChange={(checked) =>
                        setExamDefaults((prev) => ({ ...prev, randomizeQuestions: checked }))
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={handleFutureFeature}
                  className="rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Defaults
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
                  <AvatarImage src="https://github.com/evilrabbit.png" alt="Profile" />
                  <AvatarFallback className="text-2xl bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                    {profileData.name ? profileData.name.split(" ").map((n) => n[0]).join("") : "U"}
                  </AvatarFallback>
                </Avatar>
                {/* <Button
                  onClick={handleFutureFeature}
                  variant="outline"
                  className="rounded-2xl border-2 bg-transparent"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Change Picture
                </Button> */}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </TeacherLayout>
  )
}
