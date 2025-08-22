"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Webcam from "react-webcam"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Camera, CameraOff, AlertTriangle, CheckCircle, Users, Lightbulb } from "lucide-react"


interface CameraPreviewProps {
  onCapture?: (imageData: string) => void
  modelready:any
  onFaceDetected?: (detected: boolean) => void
  onLowLight?: (lowLight: boolean) => void
  onMultipleFaces?: (multiple: boolean) => void
  showPerfectPositionGuide?: boolean
  cameraRef:any
  enableContinuousDetection?: boolean
}

export function CameraPreview({
  onCapture,
  onFaceDetected,
  modelready,
  onLowLight,
  onMultipleFaces,
  cameraRef,
  showPerfectPositionGuide = false,
  enableContinuousDetection = false,
}: CameraPreviewProps) {
  const webcamRef = useRef<Webcam>(null)
  const lastVideoTimeRef = useRef<number>(-1);
  const FACE_CONFIDENCE_THRESHOLD = 0.78993; // 0.0 - 1.0, adjust as needed

 const [isFrozen, setIsFrozen] = useState(false)
  const freezeCanvasRef = useRef<HTMLCanvasElement>(null)

  const [hasPermission, setHasPermission] = useState<boolean | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [faceDetected, setFaceDetected] = useState(false)
  const [lowLight, setLowLight] = useState(false)
  const [multipleFaces, setMultipleFaces] = useState(false)
  const [perfectPosition, setPerfectPosition] = useState(false)
  const detectorRef = useRef<any>(null)

  const [cameraError, setCameraError] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
 useEffect(() => {
  modelready(false)
    async function loadModels() {
      const [{ FilesetResolver, FaceDetector }] = await Promise.all([
        import("@mediapipe/tasks-vision"),

      ]);

      // Load face-api models
    
      // Init Mediapipe detector
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      detectorRef.current  = await FaceDetector.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
        },
  runningMode: "VIDEO",
      });

      
    }

    loadModels();
    modelready(true)
    if (hasPermission) {
  requestAnimationFrame(detectLive);
}
  }, []);



  const detectLive = useCallback(async () => {
  if (!webcamRef.current || !detectorRef.current) return;

  const video = webcamRef.current.video as HTMLVideoElement;
  if (!video.videoWidth || !video.videoHeight) {
    requestAnimationFrame(detectLive);
    return;
  }

  // Only run when video frame changes
  if (video.currentTime === lastVideoTimeRef.current) {
    requestAnimationFrame(detectLive);
    return;
  }
  lastVideoTimeRef.current = video.currentTime;

  const detections = await detectorRef.current.detectForVideo(video, Date.now());
  const highConfidenceDetections = detections.detections.filter(
    (det) => det.categories?.[0]?.score !== undefined && det.categories[0].score >= FACE_CONFIDENCE_THRESHOLD
  );
  // console.log(highConfidenceDetections)
  const faceCount = highConfidenceDetections.length;



  





  // Draw bounding boxes
// const overlay = canvasRef.current;
// if (overlay) {
//   const ctx = overlay.getContext("2d");
//   overlay.width = video.videoWidth;
//   overlay.height = video.videoHeight;

//   if (ctx) {
//     ctx.clearRect(0, 0, overlay.width, overlay.height);
//     ctx.lineWidth = 3;
//     ctx.strokeStyle = "lime";
//     ctx.font = "16px Arial";
//     ctx.fillStyle = "lime";

//     detections.detections.forEach((det, idx) => {
//       const { originX, originY, width, height } = det.boundingBox;
//       ctx.strokeRect(originX, originY, width, height);
//       // ctx.fillText(`Face ${idx + 1}`, originX, originY - 5);
//     });
//   }
// }



  // Low light check
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(video, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let sum = 0;
  for (let i = 0; i < imageData.data.length; i += 4) {
    sum += (imageData.data[i] + imageData.data[i + 1] + imageData.data[i + 2]) / 3;
  }
  const brightness = sum / (imageData.data.length / 4);
  const isLowLight = brightness < 90;
  // console.log(brightness)

  // Update state
  setFaceDetected(faceCount === 1);
  setMultipleFaces(faceCount > 1);
  setLowLight(isLowLight);
  // setPerfectPosition(faceCount === 1 && !isLowLight);

  onFaceDetected?.(faceCount === 1);
  onLowLight?.(isLowLight);
  onMultipleFaces?.(faceCount > 1);

  requestAnimationFrame(detectLive);
}, [onFaceDetected, onLowLight, onMultipleFaces]);




  // Simulate face detection analysis
const analyzeFace = useCallback(async () => {
  if (!webcamRef.current || !hasPermission || !detectorRef.current) return;

  setIsAnalyzing(true);

  const video = webcamRef.current.video as HTMLVideoElement;
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(video, 0, 0);

  // Get brightness for low-light check
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let sum = 0;
  for (let i = 0; i < imageData.data.length; i += 4) {
    sum += (imageData.data[i] + imageData.data[i + 1] + imageData.data[i + 2]) / 3;
  }
  const brightness = sum / (imageData.data.length / 4);
  const isLowLight = brightness < 90; // threshold

  // Run MediaPipe detection
  const detections = await detectorRef.current.detect(canvas);
  const highConfidenceDetections = detections.detections.filter(
    (det) => det.categories?.[0]?.score !== undefined && det.categories[0].score >= FACE_CONFIDENCE_THRESHOLD
  );
  // console.log(highConfidenceDetections)
  const faceCount = highConfidenceDetections.length;
  // const faceCount = detections.detections.length;

  setFaceDetected(faceCount === 1);
  setMultipleFaces(faceCount > 1);
  setLowLight(isLowLight);
  setPerfectPosition(faceCount === 1 && !isLowLight);

  onFaceDetected?.(faceCount === 1);
  onLowLight?.(isLowLight);
  onMultipleFaces?.(faceCount > 1);

  setIsAnalyzing(false);
}, [hasPermission, onFaceDetected, onLowLight, onMultipleFaces]);


  useEffect(() => {
    // Check camera permissions
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then(() => {
        setHasPermission(true)
        setCameraError("")
      })
      .catch((error) => {
        setHasPermission(false)
        if (error.name === "NotAllowedError") {
          setCameraError("Camera access denied. Please enable camera permissions.")
        } else if (error.name === "NotFoundError") {
          setCameraError("No camera found. Please connect a camera device.")
        } else {
          setCameraError("Unable to access camera. Please check your device settings.")
        }
      })
  }, [])

useEffect(() => {
  if (hasPermission) {
    requestAnimationFrame(detectLive);
  }
}, [hasPermission, detectLive]);


  const captureImage = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot()
      if (imageSrc) {
        onCapture?.(imageSrc)
      }
    }
  }, [onCapture])

  const retryCamera = () => {
    setHasPermission(null)
    setCameraError("")
    window.location.reload()
  }

  const captureForAuthentication = useCallback(() => {
  if (webcamRef.current) {
    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      // Send this frame to parent login for authentication
      onCapture?.(imageSrc);
    }
  }
}, [onCapture]);

// Expose capture function via prop ref
useEffect(() => {
  if (cameraRef) {
    cameraRef.current = {
      captureFrame: () => {
        if (webcamRef.current) {
          return webcamRef.current.getScreenshot(); // returns base64 frame
        }
        return null;
      }
    };
  }
}, [cameraRef]);


  if (hasPermission === null) {
    return (
      <div className="relative w-full h-80 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Initializing camera...</p>
        </div>
      </div>
    )
  }

  if (hasPermission === false || cameraError) {
    return (
      <div className="relative w-full h-80 bg-gradient-to-br from-red-50 to-pink-100 rounded-3xl flex items-center justify-center">
        <div className="text-center p-8">
          <CameraOff className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-red-800 mb-2">Camera Access Required</h3>
          <p className="text-red-600 mb-6 max-w-md">{cameraError}</p>
          <Button onClick={retryCamera} className="rounded-xl bg-red-600 hover:bg-red-700">
            <Camera className="h-4 w-4 mr-2" />
            Retry Camera Access
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full">
      <div className="relative w-full h-80 bg-black rounded-3xl overflow-hidden shadow-2xl">
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          className="w-full h-full object-cover"
          videoConstraints={{
            width: 640,
            height: 480,
            facingMode: "user",
          }}
        />
<canvas
  ref={canvasRef}
  className="absolute top-0 left-0 w-full h-full pointer-events-none"
/>

        {/* Perfect Position Guide Overlay */}
        {showPerfectPositionGuide && (
          <div className={`perfect-position-guide ${faceDetected ? "detected" : "not-detected"}`} />
        )}

        {/* Face Detection Overlay */}
        {enableContinuousDetection && (
          <div
            className={`face-detection-overlay ${
              multipleFaces ? "error" : lowLight ? "warning" : faceDetected ? "" : "error"
            }`}
          />
        )}

        {/* Status Indicators */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <Badge className={`${faceDetected ? "bg-green-500" : "bg-red-500"} text-white rounded-full px-3 py-1`}>
            <div className="flex items-center gap-2">
              {!multipleFaces&&(faceDetected ? <CheckCircle className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />)}
              {!multipleFaces &&(faceDetected  ? "Face Detected" : "No Face")}
            </div>
          </Badge>

          {lowLight && (
            <Badge className="bg-yellow-500 text-white rounded-full px-3 py-1">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                Low Light
              </div>
            </Badge>
          )}

          {multipleFaces && (
            <Badge className="bg-orange-500 text-white rounded-full px-3 py-1">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Multiple Faces
              </div>
            </Badge>
          )}

          {perfectPosition && (
            <Badge className="bg-blue-500 text-white rounded-full px-3 py-1 animate-pulse">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Perfect Position
              </div>
            </Badge>
          )}
        </div>

        {/* Analysis Indicator */}
        {isAnalyzing && (
          <div className="absolute top-4 right-4">
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Alerts */}
      <div className="mt-4 space-y-3">
        {lowLight && (
          <Alert className="rounded-2xl border-yellow-200 bg-yellow-50 animate-fade-in-up">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            <AlertDescription className="text-yellow-800 font-medium">
              <strong>Low Light Detected:</strong> Please move to a brighter area or adjust your lighting for better
              face detection.
            </AlertDescription>
          </Alert>
        )}

        {!faceDetected && !lowLight && (
          <Alert className="rounded-2xl border-red-200 bg-red-50 animate-fade-in-up">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <AlertDescription className="text-red-800 font-medium">
              <strong>Face Not Visible:</strong> Please position your face within the guide outline and ensure good
              lighting.
            </AlertDescription>
          </Alert>
        )}

        {multipleFaces && (
          <Alert className="rounded-2xl border-orange-200 bg-orange-50 animate-fade-in-up">
            <AlertTriangle className="h-5 w-5 text-orange-600" />
            <AlertDescription className="text-orange-800 font-medium">
              <strong>Multiple Faces Detected:</strong> Please ensure only one person is visible in the camera frame.
            </AlertDescription>
          </Alert>
        )}
      </div>

      {/* Action Buttons */}
      {/* {onCapture && (
        <div className="mt-6 text-center">
          <Button
            onClick={captureImage}
            disabled={!faceDetected || lowLight || multipleFaces}
            className="rounded-2xl px-8 py-3 text-lg font-semibold transform hover:scale-105 transition-all duration-300"
          >
            <Camera className="h-5 w-5 mr-2" />
            Capture Photo
          </Button>
          {!enableContinuousDetection && (
            <Button
              onClick={analyzeFace}
              variant="outline"
              className="ml-4 rounded-2xl px-6 py-3 bg-transparent"
              disabled={isAnalyzing}
            >
              {isAnalyzing ? "Analyzing..." : "Check Position"}
            </Button>
          )}
        </div>
      )} */}
    </div>
  )
}
