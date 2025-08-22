import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Users, Shield, Camera, Zap, Award } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-bg">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-24">
          <div className="text-center text-white">
            <div className="animate-fade-in-up">
              <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                ExamPro
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
                Next-generation online examination platform with AI-powered face authentication and real-time monitoring
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row justify-center gap-6 mb-16 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <Link href="/student/register">
                <Button
                  size="lg"
                  className="rounded-2xl px-8 py-4 text-lg font-semibold bg-white text-blue-600 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
                >
                  <Users className="mr-3 h-6 w-6" />
                  Student Portal
                </Button>
              </Link>
              <Link href="/teacher/login">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-2xl px-8 py-4 text-lg font-semibold border-white text-white hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-300 bg-transparent"
                >
                  <GraduationCap className="mr-3 h-6 w-6" />
                  Teacher Portal
                </Button>
              </Link>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: "0s" }}>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center glass-effect">
                <Shield className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="absolute top-32 right-16 animate-float" style={{ animationDelay: "1s" }}>
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center glass-effect">
                <Camera className="h-10 w-10 text-white" />
              </div>
            </div>
            <div className="absolute bottom-20 left-20 animate-float" style={{ animationDelay: "2s" }}>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center glass-effect">
                <Zap className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Revolutionary Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of online examinations with cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="rounded-3xl shadow-xl card-hover border-0 bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <CardHeader className="p-8">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 animate-pulse-glow">
                  <Shield className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl mb-4">AI-Powered Security</CardTitle>
                <CardDescription className="text-blue-100 text-lg">
                  Advanced facial recognition and behavior analysis ensures complete exam integrity with real-time
                  monitoring
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="rounded-3xl shadow-xl card-hover border-0 bg-gradient-to-br from-green-500 to-teal-600 text-white">
              <CardHeader className="p-8">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 animate-pulse-glow">
                  <Camera className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl mb-4">Smart Monitoring</CardTitle>
                <CardDescription className="text-green-100 text-lg">
                  Real-time face detection with perfect position guides and intelligent alerts for optimal exam
                  conditions
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="rounded-3xl shadow-xl card-hover border-0 bg-gradient-to-br from-purple-500 to-pink-600 text-white">
              <CardHeader className="p-8">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 animate-pulse-glow">
                  <Award className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl mb-4">Comprehensive Analytics</CardTitle>
                <CardDescription className="text-purple-100 text-lg">
                  Detailed performance insights and AI-powered explanations help students learn and teachers assess
                  effectively
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">99.9%</div>
              <div className="text-gray-600 font-medium">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">50K+</div>
              <div className="text-gray-600 font-medium">Students</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">1M+</div>
              <div className="text-gray-600 font-medium">Exams Conducted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600 font-medium">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Transform Your Exams?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of educators and students who trust ExamPro for secure, reliable online examinations
          </p>
          <Link href="/student/register">
            <Button
              size="lg"
              className="rounded-2xl px-8 py-4 text-lg font-semibold bg-white text-blue-600 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
            >
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
