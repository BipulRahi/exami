"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Home, BookOpen, BarChart3, Settings, LogOut, Menu, X, Plus, Eye } from "lucide-react"

interface TeacherLayoutProps {
  children: React.ReactNode
}

export function TeacherLayout({ children }: TeacherLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
//     const [profileData, setProfileData] = useState({
//     name: "",
//     email: "",
//     id::"",
//   })
//  useEffect(() => {
//     const storedUser = localStorage.getItem("user")
//     if (storedUser) {
//       try {
//         const parsed = JSON.parse(storedUser)
//         setProfileData((prev) => ({
//           ...prev,
//           name: parsed.name || "",
//           email: parsed.email || "",
//           id: parsed.id || "",
//         }))
//       } catch (err) {
//         console.error("Error parsing user from localStorage", err)
//       }
//     }
//   }, [])
  const navigation = [
    { name: "Dashboard", href: "/teacher/dashboard", icon: Home },
    { name: "Create Test", href: "/teacher/create-test", icon: Plus },
    { name: "My Tests", href: "/teacher/tests", icon: BookOpen },
    { name: "Monitor", href: "/teacher/monitor", icon: Eye },
    { name: "Reports", href: "/teacher/reports", icon: BarChart3 },
    { name: "Settings", href: "/teacher/settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen flex flex-row bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div
  className={`fixed lg:static bg-white/80 inset-y-0 left-0 z-50 w-72 max-w-[18rem] backdrop-blur-xl shadow-2xl transform transition-transform duration-300 ease-in-out
  ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>

        <div className="flex items-center justify-between h-16 px-6 border-b">
          <Link href="/teacher/dashboard" className="text-xl font-bold text-purple-600">
            ExamPro Teacher
          </Link>
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="mt-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center px-6 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <div className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between h-16 px-6">
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)} className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center space-x-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://github.com/evilrabbit.png" alt="Teacher" />
                      <AvatarFallback>Teacher</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 rounded-xl" align="end">
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
