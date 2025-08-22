"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function TeacherLogin() {
  const [formData, setFormData] = useState({name:"", email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const i=toast.loading("Registering")
    

    try {
      const res = await fetch("/api/auth/register_teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name:formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (data.error) {
        toast.error("login failed",{description:data.error,id:i})
        if(data.error=="User already exists"){
          toast.warning("User already exists",{description:`${data.error} \n redirecct to login in 5sec`,id:i})
          setTimeout(() => {
            window.location.href = "/teacher/login"
          }, 5000);
        }
      } else {
        toast.success("Registered Successfully",{description:"welcome dear sir/maam "+data.user.name,id:i})
        // store token/session or redirect
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "/teacher/dashboard";
        
      }
    } catch (err: any) {
      toast.error("Error happen",{description:err.message,id:i})
    } finally {
      setIsLoading(false);
     
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md rounded-2xl shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <GraduationCap className="h-6 w-6 text-purple-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Teacher Login</CardTitle>
          <CardDescription>Sign in to manage your exams</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
             <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="rounded-xl"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="rounded-xl"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
                className="rounded-xl"
                placeholder="Enter your password"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full rounded-xl"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                href="/teacher/register"
                className="text-purple-600 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
