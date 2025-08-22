"use client";

import type React from "react";

import { useEffect, useState } from "react";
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, CheckCircle, Upload, X } from "lucide-react";
import Link from "next/link";
import { createFace } from "@/lib/api";

export default function StudentRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [modelsReady, setModelsReady] = useState(false);
  const [faceapiInstance, setFaceapiInstance] = useState<any>(null);
  const [mpDetector, setMpDetector] = useState<any>(null);
  const [embeddingData, setEmbeddingData] = useState<number[] | null>(null);
  const [faceimagecheck, setFaceImageCheck] = useState(false);
  const [faceImage, setFaceImage] = useState<File | null>(null);
  const [faceImagePreview, setFaceImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [embstart, setembstart] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [warnings, setWarnings] = useState<string[]>([]);

  useEffect(() => {
    async function loadModels() {
    
      const [{ FilesetResolver, FaceDetector }, faceapi] = await Promise.all([
        import("@mediapipe/tasks-vision"),
        import("face-api.js"),
      ]);

      // Load face-api models
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri("/models"),
        faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
        faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
      ]);

      // Init Mediapipe detector
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      const detector = await FaceDetector.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
        },
        runningMode: "IMAGE",
      });

      setFaceapiInstance(faceapi);
      setMpDetector(detector);
      setModelsReady(true);
    }

    loadModels();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  // const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0]
  //   if (file) {
  //     // Validate file type
  //     if (!file.type.startsWith("image/")) {
  //       setErrors((prev) => ({ ...prev, face: "Please upload a valid image file" }))
  //       return
  //     }

  //     // Validate file size (max 5MB)
  //     if (file.size > 5 * 1024 * 1024) {
  //       setErrors((prev) => ({ ...prev, face: "Image size should be less than 5MB" }))
  //       return
  //     }

  //     setFaceImage(file)
  //     setErrors((prev) => ({ ...prev, face: "" }))

  //     // Create preview
  //     const reader = new FileReader()
  //     reader.onload = (e) => {
  //       setFaceImagePreview(e.target?.result as string)
  //       analyzeImage(e.target?.result as string)
  //     }
  //     reader.readAsDataURL(file)
  //   }
  // }

  // const analyzeImage = (imageData: string) => {
  //   // Simulate image analysis for warnings
  //   const newWarnings: string[] = []

  //   // Simulate various checks
  //   const checks = [
  //     {
  //       condition: Math.random() > 0.7,
  //       message: "Image quality could be better. Consider using a higher resolution photo.",
  //     },
  //     {
  //       condition: Math.random() > 0.8,
  //       message: "Lighting appears dim. Ensure good lighting for better face detection.",
  //     },
  //     {
  //       condition: Math.random() > 0.9,
  //       message: "Face appears partially obscured. Make sure your full face is visible.",
  //     },
  //     {
  //       condition: Math.random() > 0.85,
  //       message: "Multiple faces detected. Please upload an image with only yourself.",
  //     },
  //   ]

  //   checks.forEach((check) => {
  //     if (check.condition) {
  //       newWarnings.push(check.message)
  //     }
  //   })

  //   setWarnings(newWarnings)
  // }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFaceImageCheck(true);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, face: "Please upload a valid image" }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        face: "Image size should be less than 5MB",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = async (ev) => {
      const imgData = ev.target?.result as string;
      setFaceImagePreview(imgData);
      await analyzeImage(imgData);
    };
    reader.readAsDataURL(file);
  };

  async function analyzeImage(imageData: string) {
    if (!mpDetector || !faceapiInstance) {
      alert("Models are still loading. Please wait.");
      return;
    }

    const img = new Image();
    img.src = imageData;

    // return new Promise<void>((resolve) => {
    //   img.onload = async () => {
    //     // Mediapipe detection
    //     const mpResult = await mpDetector.detect(img);
    //     console.log(mpResult);
    //     const detected = mpResult.detections.length > 0;
    //     const multipleFaces = mpResult.detections.length > 1;

    //     // Lighting check
    //     const canvas = document.createElement("canvas");
    //     canvas.width = img.width;
    //     canvas.height = img.height;
    //     const ctx = canvas.getContext("2d");
    //     ctx?.drawImage(img, 0, 0);
    //     const pixels = ctx?.getImageData(
    //       0,
    //       0,
    //       canvas.width,
    //       canvas.height
    //     ).data;
    //     let brightness = 0;
    //     if (pixels) {
    //       for (let i = 0; i < pixels.length; i += 4) {
    //         brightness += (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
    //       }
    //       brightness /= pixels.length / 4;
    //     }
    //     const lowLight = brightness < 50;

    //     // Set warnings
    //     const newWarnings: string[] = [];
    //     if (!detected) newWarnings.push("No face detected.");
    //     if (multipleFaces) newWarnings.push("Multiple faces detected.");
    //     if (lowLight) newWarnings.push("Low light detected.");
    //     setWarnings(newWarnings);

    //     // If all good → generate embedding
    //     if (detected && !multipleFaces && !lowLight) {
    //       const detections = await faceapiInstance
    //         .detectSingleFace(img)
    //         .withFaceLandmarks()
    //         .withFaceDescriptor();
    //       if (detections) {
    //         const embedding = Array.from(detections.descriptor) as number[];
    //         console.log(embedding)
    //         setEmbeddingData(embedding);
    //       }
    //     }
    //     resolve();
    //   };

    //   setFaceImageCheck(false);
    // });
    return new Promise<void>((resolve) => {
  img.onload = async () => {
    try {
      // Mediapipe detection
      const mpResult = await mpDetector.detect(img);
      const detected = mpResult.detections.length > 0;
      const multipleFaces = mpResult.detections.length > 1;

      // Lighting check
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0);
      const pixels = ctx?.getImageData(0, 0, canvas.width, canvas.height).data;
      let brightness = 0;
      if (pixels) {
        for (let i = 0; i < pixels.length; i += 4) {
          brightness += (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        }
        brightness /= pixels.length / 4;
      }
      const lowLight = brightness < 50;

      // Set warnings
      const newWarnings: string[] = [];
      if (!detected) newWarnings.push("No face detected.");
      if (multipleFaces) newWarnings.push("Multiple faces detected.");
      if (lowLight) newWarnings.push("Low light detected.");
      setWarnings(newWarnings);

      // Only generate embedding if everything is okay
      if (detected && !multipleFaces && !lowLight) {
        setembstart(true)
        const detections = await faceapiInstance
          .detectSingleFace(img)
          .withFaceLandmarks()
          .withFaceDescriptor();

        if (detections) {
          const embedding = Array.from(detections.descriptor) as number[];
          console.log("Embedding ready:", embedding);
          setEmbeddingData(embedding);
          setembstart(false)
        }
      }
    } catch (err) {
      console.error("Face detection error:", err);
      setWarnings(["Error during detection"]);
    } finally {
      // mark check as done after all async tasks
      setFaceImageCheck(false);
      resolve();
    }
  };
});

  }

  const removeImage = () => {
    setFaceImage(null);
    setFaceImagePreview(null);
    setWarnings([]);
    setErrors((prev) => ({ ...prev, face: "" }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!faceImagePreview) newErrors.face = "Face image is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (warnings.length > 0) {
      alert("Please fix the image issues before registering.");
      return;
    }
    if (!embeddingData) {
      alert("No embedding found. Please upload a valid image.");
      return;
    }

    setIsLoading(true);

    // this is local host ->

    // Get existing students or empty array
    // const existingStudents = JSON.parse(
    //   localStorage.getItem("students") || "[]"
    // );

    // Push new student
    // existingStudents.push({
    //   ...formData, embedding: embeddingData
    // });

    // Save back
    // localStorage.setItem("students", JSON.stringify(existingStudents));

    // localStorage.setItem(
    //   "studentData",
    //   JSON.stringify({ ...formData, embedding: embeddingData })
    // );

    // this is python

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        embedding: embeddingData, // send embedding directly
      }),
    });

    const data = await res.json();
    if (data.error) {
      alert("Registration failed ❌: " + data.error);
    } else {
      alert("User registered successfully ✅");
      // redirect if needed
      // window.location.href = "/student/login";
    }
  } catch (err: any) {
    alert("Error: " + err.message);
  }
  

    setIsLoading(false);

    // Redirect to login or dashboard
    // window.location.href = "/student/login";
  };

  return (
    <div className="min-h-screen gradient-bg   relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-float"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-white/10 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-20 h-20 bg-white/10 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative  flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-2xl bg-black/70 rounded-3xl shadow-2xl glass-effect border-white/20 animate-fade-in-up">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-white mb-2">
              Create Your Account
            </CardTitle>
            <CardDescription className="text-blue-100 text-lg">
              Join ExamPro and start your secure examination journey
            </CardDescription>
          </CardHeader>
          {!modelsReady ? (
            <div className="text-3xl w-full flex items-center gap-2 justify-center  font-bold text-white mb-2">
              {" "}
              <div className="spinner mr-2"></div>
              <h1>Loading the Model</h1>
            </div>
          ) : (
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-sm text-red-300">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white font-medium">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                      placeholder="Enter your email"
                    />
                    {errors.email && (
                      <p className="text-sm text-red-300">{errors.email}</p>
                    )}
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
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                      placeholder="Create a password"
                    />
                    {errors.password && (
                      <p className="text-sm text-red-300">{errors.password}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-white font-medium"
                    >
                      Confirm Password
                    </Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                      placeholder="Confirm your password"
                    />
                    {errors.confirmPassword && (
                      <p className="text-sm text-red-300">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-white font-medium">
                    Face Image for Authentication
                  </Label>

                  {faceimagecheck ? (
                    <div className="text-3xl w-full flex items-center gap-2 justify-center  font-bold text-white mb-2">
                      {" "}
                      <div className="spinner mr-2"></div>
                      <h1>{embstart ?"Embedding starts": "Image checking" }</h1>
                    </div>
                  ) : !faceImagePreview ? (
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        id="face-upload"
                      />
                      <div className="border-2 border-dashed border-white/30 rounded-3xl p-8 text-center bg-white/5 hover:bg-white/10 transition-all duration-300">
                        <Upload className="h-12 w-12 text-white/60 mx-auto mb-4" />
                        <p className="text-white/80 font-medium mb-2">
                          Upload Your Face Image
                        </p>
                        <p className="text-white/60 text-sm">
                          Click to browse or drag and drop your photo here
                        </p>
                        <p className="text-white/50 text-xs mt-2">
                          Supported formats: JPG, PNG, GIF (Max 5MB)
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="relative">
                        <img
                          src={faceImagePreview || "/placeholder.svg"}
                          alt="Face preview"
                          className="w-full h-64 object-cover rounded-3xl border-2 border-white/20"
                        />
                        <Button
                          type="button"
                          onClick={removeImage}
                          className="absolute top-2 right-2 w-8 h-8 p-0 rounded-full bg-red-500 hover:bg-red-600"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                        <div className="absolute bottom-2 right-2">
                          {warnings.length > 0 ? (
                            <h1>Error</h1>
                          ) : (
                            <CheckCircle className="h-6 w-6 text-green-400" />
                          )}
                        </div>
                      </div>

                      {/* Warnings */}
                      {warnings.length > 0 && (
                        <div className="space-y-2">
                          {warnings.map((warning, index) => (
                            <Alert
                              key={index}
                              className="rounded-2xl border-yellow-200 bg-yellow-50/90"
                            >
                              <AlertTriangle className="h-4 w-4 text-yellow-600" />
                              <AlertDescription className="text-yellow-800">
                                {warning}
                              </AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      )}

                      <Button
                        type="button"
                        onClick={removeImage}
                        variant="outline"
                        className="w-full rounded-2xl border-white/30 text-white hover:bg-white/10 bg-transparent"
                      >
                        Upload Different Image
                      </Button>
                    </div>
                  )}

                  {errors.face && (
                    <p className="text-sm text-red-300">{errors.face}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-2xl py-3 text-lg font-semibold bg-white text-blue-600 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="spinner mr-2"></div>
                      Creating Account...
                    </div>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </form>

              <div className="text-center">
                <p className="text-white/80">
                  Already have an account?{" "}
                  <Link
                    href="/student/login"
                    className="text-white font-semibold hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
