"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CameraPreview } from "@/components/camera-preview";
import {
  FaceNotDetectedModal,
  LowLightModal,
  MultipleFacesModal,
  FaceDetectionServiceUnavailableModal,
} from "@/components/modals/face-detection-modals";
import { NetworkFailurePage } from "@/components/error-pages/network-failure";
import { MobileNotSupportedPage } from "@/components/error-pages/mobile-not-supported";
import {
  AlertTriangle,
  AtomIcon,
  Bird,
  Braces,
  Camera,
  Mail,
  Sparkles,
  SquareLibrary,
  User,
  UserRoundSearch,
  Users,
  UserX,
} from "lucide-react";
import Link from "next/link";
import Webcam from "react-webcam";
import { searchFace } from "@/lib/api";

export default function StudentLogin() {
  const [emailLogin, setEmailLogin] = useState({ email: "", password: "" });
  const [faceDetected, setFaceDetected] = useState(false);
  const [lowLight, setLowLight] = useState(false);
  const [multipleFaces, setMultipleFaces] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [faceAuthError, setFaceAuthError] = useState("");
  const [showFaceAuth, setShowFaceAuth] = useState(false);
  const [activei, setactive] = useState("face");
  const [capturedFrame, setCapturedFrame] = useState<string | null>(null);
  const cameraRef = useRef<Webcam>(null); // pass to CameraPreview
  const [authResult, setAuthResult] = useState<string>("");

  const [networkError, setNetworkError] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [serviceUnavailable, setServiceUnavailable] = useState(false);
  const [modelsready, setmodelsready] = useState(false);
  const faceMatcherRef = useRef<any>(null);
  const faceApiRef = useRef<any>(null);

  useEffect(() => {
    async function loadFaceApi() {
      const faceapi = await import("face-api.js");
      faceApiRef.current = faceapi; // <-- store reference

      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri("/models"),
        faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
        faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
      ]);

      // Initialize FaceMatcher
      // const students = JSON.parse(localStorage.getItem("students") || "[]");
      // if (students.length) {
      //   const labeledDescriptors = students.map(
      //     (s: { name: string; embedding: number[] }) =>
      //       new faceapi.LabeledFaceDescriptors(s.name, [
      //         new Float32Array(s.embedding),
      //       ])
      //   );
      //   faceMatcherRef.current = new faceapi.FaceMatcher(
      //     labeledDescriptors,
      //     0.6
      //   );
      // }
      setmodelsready(true);
      setactive("email");
    }

    loadFaceApi();
  }, []);
  // console.log(faceMatcherRef)
  // function matchFace(liveDescriptor: Float32Array) {
  //   if (!faceMatcher) return null;
  //   return faceMatcher.findBestMatch(liveDescriptor);
  // }

  // Modals state
  const [showFaceNotDetectedModal, setShowFaceNotDetectedModal] =
    useState(false);
  const [showLowLightModal, setShowLowLightModal] = useState(false);
  const [showMultipleFacesModal, setShowMultipleFacesModal] = useState(false);
  const [showServiceUnavailableModal, setShowServiceUnavailableModal] =
    useState(false);

  // const warmup = async () => {
  //   const canvas = document.createElement("canvas");
  //   canvas.width = 10;
  //   canvas.height = 10;
  //   await faceApiRef.current!.detectSingleFace(canvas);
  // };

  // useEffect(() => {
  //   if (modelsready) warmup();
  // }, [modelsready]);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Simulate network check
    const checkNetwork = () => {
      if (!navigator.onLine) {
        setNetworkError(true);
      }
    };
    checkNetwork();
    window.addEventListener("online", () => setNetworkError(false));
    window.addEventListener("offline", () => setNetworkError(true));
  }, []);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailLogin.email,
          password: emailLogin.password,
        }),
      });

      const data = await res.json();
      if (data.error) {
        alert("Login failed ❌: " + data.error);
      } else {
        alert("Login successful ✅ Welcome " + data.user.name);
        // store token/session or redirect
        localStorage.setItem("user", JSON.stringify(data.user));
        // window.location.href = "/dashboard";
      }
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFaceLogin = async () => {
    if (!faceDetected) {
      setShowFaceNotDetectedModal(true);
      return;
    }

    if (lowLight) {
      setShowLowLightModal(true);
      return;
    }

    if (multipleFaces) {
      setShowMultipleFacesModal(true);
      return;
    }

    setIsLoading(true);

    try {
      // Simulate face authentication
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          const random = Math.random();
          if (random > 0.8) {
            reject(new Error("Service unavailable"));
          } else if (random > 0.3) {
            resolve(true);
          } else {
            reject(new Error("Face not recognized"));
          }
        }, 3000);
      });

      window.location.href = "/student/dashboard";
    } catch (error: any) {
      if (error.message === "Service unavailable") {
        setServiceUnavailable(true);
        setShowServiceUnavailableModal(true);
      } else {
        setFaceAuthError(
          "Face not recognized. Please try again or use email login."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleFaceDetectionChange = (detected: boolean) => {
    setFaceDetected(detected);
    if (!detected && showFaceAuth) {
      // Auto-show modal after 3 seconds of no face detection
      setTimeout(() => {
        if (!faceDetected) {
          setShowFaceNotDetectedModal(true);
        }
      }, 3000);
    }
  };

  if (networkError) {
    return <NetworkFailurePage />;
  }

  if (isMobile) {
    return <MobileNotSupportedPage />;
  }

  const handleLogin = async (descriptor: Float32Array) => {
    const embedding = Array.from(descriptor);
    if (!embedding) {
      alert("No embedding found. Please scan your face first.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login-face", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embedding: embedding,
        }),
      });

      const data = await res.json();
      if (data.error) {
        alert("Face login failed ❌: " + data.error);
        setShowFaceAuth(false);
        setAuthResult("");

        setFaceAuthError("");
      } else {
        alert("Face login successful ✅ Welcome " + data.user.name);
        // store token/session or redirect
        localStorage.setItem("user", JSON.stringify(data.user));
        setAuthResult(data.user.name);
        // window.location.href = "/dashboard";
      }
    } catch (err: any) {
      alert("Error: " + err.message);
      setShowFaceAuth(false);
      setAuthResult("");

      setFaceAuthError("");
    } finally {
      setIsLoading(false);
    }
  };

  // Function to authenticate captured frame
  const handleFaceAuthenticate = async () => {
    if (!faceDetected || lowLight || multipleFaces) {
      alert("position yourself or just Refresh the page");
      return;
    }
    const faceapi = faceApiRef.current;
    setAuthResult("");
    setFaceAuthError("");
    if (!faceapi || !cameraRef.current) return;
    setAuthResult("Framing the Face . . .");

    const frame = cameraRef.current.captureFrame();
    // console.log(frame);
    if (!frame) {
      window.alert("No frame captured");
      setAuthResult("No frames . . .");
      return;
    }
    try {
      // Convert captured frame to HTMLImageElement
      setIsLoading(true);

      const img = await faceapi.fetchImage(frame);

      setAuthResult("converting img to data . . .");
      // Detect face and get descriptor
      const detection = await faceapi
        .detectSingleFace(img)
        .withFaceLandmarks()
        .withFaceDescriptor();

      setAuthResult("detection of quality of Data . . .");
      if (!detection) {
        setFaceAuthError("No face detected. Please try again.");
        setIsLoading(false);
        return;
      }
      if (
        detection.detection.box.width < 80 ||
        detection.detection.box.height < 80
      ) {
        setFaceAuthError("Face too small or blurry, please move closer");
        return;
      }
      setAuthResult("detecting the user . . .");
      handleLogin(detection.descriptor);
      // Match with FaceMatcher
      // const bestMatch = faceMatcherRef.current.findBestMatch(
      //   detection.descriptor
      // );
      setIsLoading(false);
      // console.log("best", bestMatch);
      // if (bestMatch.label === "unknown") {
      //   setAuthResult("Unknown");
      //   setFaceAuthError("Face not recognized. Please try again.");
      // } else {
      //   console.log("Authenticated:", bestMatch.label);
      //   window.alert(bestMatch.label);
      //   setAuthResult(bestMatch.label);
      //   // window.location.href = "/student/dashboard";
      // }
    } catch (error) {
      console.error(error);
      setAuthResult("");
      setFaceAuthError("Authentication failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Animated background elements */} 
      {/* <div className="absolute inset-0">
        <div
          className={`absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full ${
            modelsready ? "animate-float" : ""
          }`}
          style={{ animationDelay: "0s", willChange: "transform" }}
        />
        <div
          className={`absolute top-40 right-20 w-24 h-24 bg-white/10 rounded-full ${
            modelsready ? "animate-float" : ""
          }`}
          style={{ animationDelay: "1s", willChange: "transform" }}
        />
        <div
          className={`absolute bottom-20 left-1/4 w-20 h-20 bg-white/10 rounded-full ${
            modelsready ? "animate-float" : ""
          }`}
          style={{ animationDelay: "2s", willChange: "transform" }}
        />
      </div> */}

      <div className="absolute inset-0">
  {/* Animated Gradient */}
  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-blue-500/20 animate-gradient" />

  {/* Optional Glow Overlay */}
  <div className="absolute inset-0 backdrop-blur-3xl bg-black/10" />
</div>


      <div className="relative flex items-center justify-center min-h-screen p-4">

        <Card className="w-full max-w-lg rounded-3xl bg-black/70 shadow-2xl glass-effect border-white/20 animate-fade-in-up">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 animate-pulse-glow">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold text-white mb-2">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-blue-100 text-lg">
              Sign in to access your exams with advanced security
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              defaultValue={activei}
              onValueChange={setactive}
              className="space-y-6 "
            >
              <TabsList className="grid w-full grid-cols-2 rounded-2xl bg-white/10 p-1">
                <TabsTrigger
                  value="email"
                  className="cursor-pointer rounded-xl text-white data-[state=active]:bg-white data-[state=active]:text-blue-600"
                >
                  <Mail className="h-4 w-4 mr-2 " />
                  Email Login
                </TabsTrigger>
                <TabsTrigger
                  value="face"
                  className="cursor-pointer rounded-xl text-white data-[state=active]:bg-white data-[state=active]:text-blue-600"
                >
                  <Camera className="h-4 w-4 mr-2 " />
                  Face Login
                </TabsTrigger>
              </TabsList>

              <TabsContent value="email" className="space-y-4">
                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white font-medium">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={emailLogin.email}
                      onChange={(e) =>
                        setEmailLogin((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="password"
                      className="text-white font-medium"
                    >
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={emailLogin.password}
                      onChange={(e) =>
                        setEmailLogin((prev) => ({
                          ...prev,
                          password: e.target.value,
                        }))
                      }
                      className="rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full rounded-2xl py-3 text-lg font-semibold bg-white text-blue-600 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="spinner mr-2"></div>
                        Signing in...
                      </div>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="face" className="space-y-4">
                {modelsready ? (
                  !showFaceAuth ? (
                    <div className="text-center space-y-6">
                      <div className="p-8 border-2 border-dashed border-white/30 rounded-3xl bg-white/5">
                        <Camera className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />
                        <h3 className="text-xl font-semibold text-white mb-4">
                          AI-Powered Face Authentication
                        </h3>
                        <p className="text-white/80 mb-6">
                          Position your face within the camera view for secure
                          biometric login
                        </p>
                        <Button
                          onClick={() => setShowFaceAuth(true)}
                          className="rounded-2xl px-8 py-3 bg-white text-blue-600 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
                        >
                          Start Face Authentication
                        </Button>
                      </div>
                    </div>
                  ) : authResult == "" ? (
                    <div className="space-y-4">
                      <CameraPreview
                        onCapture={setCapturedFrame} // <- pass setter here
                        modelready={setmodelsready}
                        onFaceDetected={handleFaceDetectionChange}
                        onLowLight={setLowLight}
                        onMultipleFaces={setMultipleFaces}
                        cameraRef={cameraRef}
                        showPerfectPositionGuide
                        enableContinuousDetection
                      />

                      {faceAuthError && (
                        <Alert className="rounded-2xl border-red-200 bg-red-50/90 animate-fade-in-up">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          <AlertDescription className="text-red-800">
                            {faceAuthError}
                          </AlertDescription>
                        </Alert>
                      )}

                      <div className="flex gap-3">
                        <Button
                          onClick={() => {
                            handleFaceAuthenticate();
                          }}
                          disabled={
                            isLoading ||
                            !faceDetected ||
                            lowLight ||
                            multipleFaces
                          }
                          className="flex-1 rounded-2xl py-3 bg-white text-blue-600 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
                        >
                          {isLoading ? (
                            <div className="flex justify-center items-center">
                              <div className="size-6 spinner mr-2"></div>
                              Authenticating...
                            </div>
                          ) : (
                            "Authenticate"
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setShowFaceAuth(false);
                            setFaceAuthError("");
                          }}
                          className="rounded-2xl py-4 border-white/30  hover:bg-white/80"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-6">
                      <div className="p-8 border-2 border-dashed border-white/30 rounded-3xl bg-white/5">
                        {authResult == "Unknown" && (
                          <UserX className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />
                        )}
                        {authResult == "converting img to data . . ." && (
                          <Braces className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />
                        )}
                        {authResult == "detection of quality of Data . . ." && (
                          <Bird className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />
                        )}
                        {authResult == "detecting the user . . ." && (
                          <UserRoundSearch className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />
                        )}
                        {authResult == "Framing the Face . . ." && (
                          <SquareLibrary className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />
                        )}
                        {authResult !== "Framing the Face . . ." &&
                          authResult !== "detecting the user . . ." &&
                          authResult != "Unknown" &&
                          authResult != "converting img to data . . ." &&
                          authResult !=
                            "detection of quality of Data . . ." && (
                            <User className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />
                          )}
                        <h3 className="text-xl font-semibold text-white mb-4">
                          {authResult}{" "}
                        </h3>
                        <p className="text-white/80 mb-6"></p>
                        <div className="flex items-center justify-center flex-col gap-3">
                          {authResult !== "Framing the Face . . ." &&
                            authResult != "converting img to data . . ." &&
                            authResult !=
                              "detection of quality of Data . . ." && (
                              <Button
                                onClick={() => {
                                  if (authResult == "Unknown") {
                                    window.location.reload();
                                  } else if (
                                    authResult !== "Framing the Face . . ." &&
                                    authResult !== "detecting the user . . ."
                                  ) {
                                    setAuthResult("");
                                    setFaceAuthError("");
                                    setIsLoading(false), setShowFaceAuth(false);
                                  }
                                }}
                                className="rounded-2xl px-8 py-3 bg-white text-blue-600 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
                              >
                                {authResult == "Unknown" && "retry with email"}
                                {authResult !== "Framing the Face . . ." &&
                                  authResult !== "detecting the user . . ." &&
                                  authResult != "Unknown" &&
                                  authResult !=
                                    "converting img to data . . ." &&
                                  authResult !=
                                    "detection of quality of Data . . ." && (
                                    <div className="flex items-center justify-center">
                                      <Users className="mx-auto text-blue mr-2   animate-pulse" />
                                      <div>Retry with different face</div>
                                    </div>
                                  )}
                                {authResult == "detecting the user . . ." && (
                                  <h1 className="animate-pulse text-xl  py-3 flex gap-3 items-center justify-center font-semibold text-blue ">
                                    <div className="size-6 spinner mr-2"></div>
                                    <div>Authenticating</div>
                                  </h1>
                                )}
                              </Button>
                            )}
                          {faceAuthError && (
                            <Button
                              onClick={() => {
                                setAuthResult("");
                                setFaceAuthError("");
                              }}
                              className="rounded-2xl mb-4 w-full py-3 bg-red-600 text-white hover:bg-red-400 transform hover:scale-105 transition-all duration-300"
                            >
                              Retry
                            </Button>
                          )}
                          {authResult !== "Framing the Face . . ." &&
                            authResult !== "detecting the user . . ." &&
                            authResult != "Unknown" &&
                            authResult != "converting img to data . . ." &&
                            authResult !=
                              "detection of quality of Data . . ." && (
                              <div>
                                <Button
                                  onClick={() =>
                                    window.location.replace(
                                      "/student/dashboard"
                                    )
                                  }
                                  className="rounded-2xl px-9 py-3 bg-blue-600 text-white hover:bg-blue-500 transform hover:scale-105 transition-all duration-300"
                                >
                                  login
                                </Button>
                              </div>
                            )}
                        </div>
                        {faceAuthError && (
                          <Alert className="rounded-2xl border-red-200 bg-red-50/90 animate-fade-in-up">
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                            <AlertDescription className="text-red-800">
                              {faceAuthError}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>
                    </div>
                  )
                ) : (
                  <div className="text-center space-y-6">
                    <div className="p-8 border-2 border-dashed border-white/30 rounded-3xl bg-white/5">
                      <AtomIcon className="h-20 w-20 mx-auto text-white/80 mb-6 animate-pulse" />

                      <h1 className="text-xl flex gap-3 items-center justify-center font-semibold text-white mb-4">
                        <div className="spinner mr-2"></div>
                        Loading the Modeles
                      </h1>
                      <p className="text-white/80 mb-6">
                        models and weights are loading hold tight
                      </p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            <div className="text-center mt-8">
              <p className="text-white/80">
                Don't have an account?{" "}
                <Link
                  href="/student/register"
                  className="text-white font-semibold hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
        
      </div>

      {/* Modals */}
      {/* <FaceNotDetectedModal
        open={showFaceNotDetectedModal}
        onClose={() => setShowFaceNotDetectedModal(false)}
        strikes={strikes}
        onContinue={() => {
          setStrikes((prev) => prev + 1)
          setShowFaceNotDetectedModal(false)
        }}
      /> */}

      <LowLightModal
        open={showLowLightModal}
        onClose={() => setShowLowLightModal(false)}
        onContinue={() => setShowLowLightModal(false)}
      />

      <MultipleFacesModal
        open={showMultipleFacesModal}
        onClose={() => setShowMultipleFacesModal(false)}
        onContinue={() => setShowMultipleFacesModal(false)}
      />

      <FaceDetectionServiceUnavailableModal
        open={showServiceUnavailableModal}
        onClose={() => {
          setShowServiceUnavailableModal(false);
          setServiceUnavailable(false);
        }}
        onRetry={() => {
          setShowServiceUnavailableModal(false);
          setServiceUnavailable(false);
          handleFaceLogin();
        }}
      />
    </div>
  );
}
