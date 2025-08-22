"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StudentLayout } from "@/components/student-layout";
import { CameraPreview } from "@/components/camera-preview";
import { User, Mail, Phone, Calendar, Camera, Save, Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function StudentProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showFaceUpdate, setShowFaceUpdate] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    id: "",
    department: "",
    year: "",
    address: "",
  });

 useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    try {
      const data = JSON.parse(storedUser);
      console.log(data)
      if (data) {
        setProfileData((prev) => ({
          ...prev,
          ...data, // merge fields so missing ones don’t break
        }));
      }
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
    }
  }
}, []);


  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to API
  };

  const handleFaceUpdate = (imageData: string) => {
    // Handle face image update
    setShowFaceUpdate(false);
  };

  return (
    <StudentLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-600 text-lg mt-2">
              Manage your personal information and settings
            </p>
          </div>
          <Button
            // onClick={() => setIsEditing(!isEditing)}
            className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            <Edit className="h-4 w-4 mr-2" />
            {isEditing ? "Cancel" : "Edit Profile "} <Badge>resticted</Badge>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Picture Section */}
          <div className="lg:col-span-1">
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Profile Picture</CardTitle>
                <CardDescription>
                  Your face is used for secure authentication
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <Avatar className="w-32 h-32 mx-auto">
 <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />                  <AvatarFallback className="text-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    STUDENT
                  </AvatarFallback>
                </Avatar>

                {!showFaceUpdate ? (
                  <Button
                    onClick={() => setShowFaceUpdate(true)}
                    variant="outline"
                    className="rounded-2xl border-2"
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Update Face Image
                    <Badge>resticted</Badge>
                  </Button>
                ) : (
                  <div className="space-y-4">
                    {/* <CameraPreview onCapture={handleFaceUpdate} showPerfectPositionGuide /> */}
                    <Button
                      onClick={() => setShowFaceUpdate(false)}
                      variant="outline"
                      className="rounded-2xl"
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Personal Information */}
          <div className="lg:col-span-2">
            <Card className="rounded-3xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Personal Information</CardTitle>
                <CardDescription>
                  Your basic details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      disabled={!isEditing}
                      className="rounded-2xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      disabled={!isEditing}
                      className="rounded-2xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      disabled={!isEditing}
                      className="rounded-2xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dob" className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      Date of Birth
                    </Label>
                    <Input
                      id="dob"
                      type="date"
                      value={profileData.dateOfBirth}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          dateOfBirth: e.target.value,
                        }))
                      }
                      disabled={!isEditing}
                      className="rounded-2xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input
                      id="studentId"
                      value={profileData.id}
                      disabled
                      className="rounded-2xl bg-gray-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Input
                      id="department"
                      value={profileData.department}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          department: e.target.value,
                        }))
                      }
                      disabled={!isEditing}
                      className="rounded-2xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="year">Academic Year</Label>
                    <Input
                      id="year"
                      value={profileData.year}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          year: e.target.value,
                        }))
                      }
                      disabled={!isEditing}
                      className="rounded-2xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={profileData.address}
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    disabled={!isEditing}
                    className="rounded-2xl"
                  />
                </div>

                {isEditing && (
                  <div className="flex justify-end space-x-4">
                    <Button
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                      className="rounded-2xl"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSave}
                      className="rounded-2xl bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}
