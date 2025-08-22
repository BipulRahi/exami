// lib/faceModels.ts
let modelsLoaded = false
let faceDetector: any = null
let faceapiInstance: any = null

export async function loadModels() {
  if (modelsLoaded) {
    return { faceDetector, faceapi: faceapiInstance }
  }

  // Lazy import to load on client only
  const [faceapiModule] = await Promise.all([
    import("face-api.js"),
  ])

  const faceapi = faceapiModule

  // Load Face API models
  await Promise.all([
    faceapi.nets.ssdMobilenetv1.loadFromUri("/models"),
    faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
    faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
  ])

  // Load Mediapipe from CDN
  const { FilesetResolver, FaceDetector } = await import("@mediapipe/tasks-vision")
  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
  )

  faceDetector = await FaceDetector.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
      delegate: "GPU",
    },
    runningMode: "IMAGE", // IMAGE for single photo checks
    minDetectionConfidence: 0.5,
  })

  faceapiInstance = faceapi
  modelsLoaded = true

  return { faceDetector, faceapi }
}
