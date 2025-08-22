import bcrypt from "bcryptjs";
import User from "@/models/User";
import connectMongo from "@/lib/mongodb";
import Test from "@/models/Test";
import Question from "@/models/Question";
import Attempt from "@/models/Attemps";
import { Types } from "mongoose";
import { Percent } from "lucide-react";

export async function createFace(userId: string, embedding: number[]) {
  // const res = await fetch("http://localhost:8000/create", {
  const res = await fetch("https://py-face-044x.onrender.com/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, embedding }),
  });
  return res.json();
}

export async function searchFace(embedding: number[]) {
  // const res = await fetch("http://localhost:8000/search", {
  const res = await fetch("https://py-face-044x.onrender.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embedding, top_k: 1 }),
  });
  // console.log(res)
  return res.json();
}

export async function demo(req: Request) {
  await connectMongo();
}

// ----------------- REGISTER -----------------
export async function register_teacher(req: Request) {
  try {
    await connectMongo();
    const { name, email, password } = await req.json();

    // check existing user
    const existing = await User.findOne({ email });
    if (existing) {
      return Response.json({ error: "User already exists" }, { status: 400 });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user with faceIds
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "teacher",
    });

    return Response.json({
      message: "User registered successfully",
      user,
    });
  } catch (err: any) {
    console.error(err);
    return Response.json(
      { error: "Registration failed", details: err.message },
      { status: 500 }
    );
  }
}

export async function registerController(req: Request) {
  try {
    await connectMongo();
    const { name, email, password, embedding } = await req.json();

    // check existing user
    const existing = await User.findOne({ email });
    if (existing) {
      return Response.json({ error: "User already exists" }, { status: 400 });
    }

    if (!embedding || !Array.isArray(embedding) || embedding.length === 0) {
      return Response.json(
        { error: "Face embedding is required" },
        { status: 400 }
      );
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create face in FAISS
    const faceRes = await createFace(email, embedding);
    console.log(faceRes);
    if (
      !faceRes?.index &&
      faceRes?.index != 0 &&
      faceRes?.status !== "exists"
    ) {
      console.log(faceRes?.index);
      console.log(!faceRes?.index);
      console.log(!faceRes?.status);
      return Response.json(
        { error: "Failed to create face ID" },
        { status: 500 }
      );
    }

    const faceIds = [String(faceRes.index)];

    // create user with faceIds
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
      faceIds,
    });

    return Response.json({
      message: "User registered successfully",
      user,
    });
  } catch (err: any) {
    console.error(err);
    return Response.json(
      { error: "Registration failed", details: err.message },
      { status: 500 }
    );
  }
}

// ----------------- LOGIN -----------------
export async function loginController(req: Request) {
  try {
    await connectMongo();
    const { email, password } = await req.json();

    const user = await User.findOne({ email });
    if (!user) {
      return Response.json({ error: "User Not Found " }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return Response.json({ error: "Invalid credentials " }, { status: 401 });
    }

    return Response.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err: any) {
    console.error(err);
    return Response.json(
      { error: "Login failed", details: err.message },
      { status: 500 }
    );
  }
}

// ----------------- LOGIN USING FACE -----------------
export async function loginUsingFaceController(req: Request) {
  try {
    await connectMongo();
    const { embedding } = await req.json();
    // return Response.json({ error: "User not found for this face" }, { status: 404 });
    if (!embedding || !Array.isArray(embedding) || embedding.length === 0) {
      return Response.json(
        { error: "Face embedding is required" },
        { status: 400 }
      );
    }

    const searchRes = await searchFace(embedding);
    console.log(searchRes);

    if (!searchRes.results || searchRes.results.length === 0) {
      return Response.json({
        error: "Face not found in faces" + searchRes.error,
      });
    }
    const bestMatch = searchRes.results[0];
    if (bestMatch.confidence < 0.598) {
      return Response.json(
        { error: "Face not recognized low confidence" },
        { status: 401 }
      );
    }

    // find user by FAISS index in MongoDB
    const user = await User.findOne({ email: String(bestMatch.user_id) });
    if (!user) {
      return Response.json(
        { error: "User not found for this face in data db " },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err: any) {
    console.error(err);
    return Response.json(
      { error: "Face login failed", details: err.message },
      { status: 500 }
    );
  }
}

/**
 * Create a new Test with Questions
 */
export async function createTestWithQuestions(data: any, teacherId: string) {
  await connectMongo();

  const { testData, questions } = data;

  // Build start/end times using scheduledDate + scheduledTime + duration
  const scheduledDate = new Date(testData.scheduledDate);
  const startTime = new Date(
    scheduledDate.toISOString().split("T")[0] +
      "T" +
      (testData.scheduledTime || "00:00:00")
  );
  const endTime = new Date(startTime.getTime() + testData.duration * 60000);

  // Create the Test document

  const newTest = await Test.create({
    title: testData.title,
    subject: testData.subject,
    description: testData.description,
    duration: testData.duration,
    totalMarks: testData.totalMarks,
    instructions: testData.instructions,

    scheduledDate,
    scheduledTime: testData.scheduledTime,
    startTime,
    endTime,

    cheatingDetection: testData.cheatingDetection,
    randomizeQuestions: testData.randomizeQuestions,
    showResults: testData.showResults,
    allowRetake: testData.allowRetake,

    settings: {
      shuffle: testData.randomizeQuestions,
      allowReview: testData.showResults,
      negMarking: false, // optional, update if frontend sends this
    },

    teacherId,
  });

  // Prepare questions for bulk insert
  const formattedQuestions = questions.map((q: any) => ({
    testId: newTest._id,
    type: q.type === "single" ? "single" : q.type, // map "single" -> "mcq"
    text: q.question,
    options: q.options,
    answerKey: Array.isArray(q.correctAnswer)
      ? q.correctAnswer.join(",") // save multi-answers as "0,3"
      : String(q.correctAnswer),
    reason: q.explanation,
    marks: q.marks,
  }));

  await Question.insertMany(formattedQuestions);

  return newTest;
}

/**
 * Fetch all tests (without questions)
 */
export async function getAllTests() {
  await connectMongo();
  return await Test.find().populate("teacherId", "name email");
}

/**
 * Fetch one test with its questions
 */
// export async function getTestWithQuestions(testId: string) {
//   await connectMongo();
//   const test = await Test.findById(testId).populate("teacherId", "name email");
//   const questions = await Question.find({ testId });
//   return { test, questions };
// }

/**
 * Fetch tests of a particular teacher
 */
export async function getTestsByTeacher(teacherId: string) {
  await connectMongo();
  return await Test.find({ teacherId }).populate("teacherId", "name email");
}

export async function getStudentExams(studentId: string) {
  try {
    if (!studentId) {
      return { error: "Student ID is required" };
    }
    await connectMongo();

    const now = new Date();

    // Fetch all tests
    const tests = await Test.find({}).lean();

    if (!tests || tests.length === 0) {
      return { error: "No tests found" };
    }

    // Fetch student's attempts
    const attempts = await Attempt.find({
      studentId: new Types.ObjectId(studentId),
    }).lean();
    console.log("hi");
    // Map attempts by testId for quick lookup
    const attemptMap = new Map(attempts.map((a) => [a.testId.toString(), a]));

    const upcoming: any[] = [];
    const completed: any[] = [];

    for (const test of tests) {
      const attempt = attemptMap.get(test._id.toString());
      const count = await Attempt.countDocuments({ testId: test._id });

      const testInfo = {
        id: test._id,
        title: test.title,
        subject: test.subject,
        duration: test.duration,
        totalMarks: test.totalMarks,
        scheduledDate: test.scheduledDate,
        status: attempt ? attempt.status : "not_attempted",
        score: attempt ? attempt.obtainedMarks : null,
        Percent:attempt ? attempt.percentage : 0,
        description: test.description,
        count: count || 0,
      };

      if (test.scheduledDate > now && attempt?.status != "submitted") {
        upcoming.push(testInfo);
      } else {
        completed.push(testInfo);
      }
    }

    return { upcoming, completed };
  } catch (err: any) {
    console.error("getStudentExams error:", err);
    return { error: "Something went wrong while fetching student exams" };
  }
}
// Simple score calculator (you can expand with negative marking)
function calcScore(attempt: any) {
  if (!attempt.answers) return 0;
  return attempt.answers.filter((a: any) => a.isCorrect).length; // <- adapt based on your answer schema
}

interface AnswerInput {
  questionId: string;
  selected: any;
  markedForReview?: boolean;
}

export async function submitAttempt(
  studentId: string,
  testId: string,
  answers: any
) {

  

  // ✅ Check if attempt already exists
  let attempt = await Attempt.findOne({ studentId, testId });
  if (!attempt) {
    attempt = await Attempt.create({
      studentId,
      testId,
      answers: [],
    });
  }
  // ✅ Fetch questions for validation + scoring
  const questionIds = answers.map((a) => a.questionId);
  const questions = await Question.find({ _id: { $in: questionIds }, testId });

  // ✅ Map answers with scoring
  const updatedAnswers = answers
    .map((a) => {
      const q = questions.find((q) => q._id.toString() === a.questionId);
      if (!q) return null;

      let marks = 0;

      if (q.answerKey) {
        if (q.type === "single" || q.type === "text" || q.type === "num") {
          if (a.selected?.toString().trim() === q.answerKey.toString().trim()) {
            marks = q.marks;
          }
        }
        if (q.type === "mcq") {
          const correct = new Set(q.answerKey.split(",").map(String));
          const given = new Set(a.selected.map(String));
       
          if (
            [...correct].every((c) => given.has(c)) &&
            correct.size === given.size
          ) {
            marks = q.marks;
          }
        }
      }
     
      return {
        questionId: a.questionId,
        selected: a.selected,
        markedForReview: a.markedForReview || false,
        ts: new Date(),
        marks,
      };
    })
    .filter(Boolean);
 
  const obtainedMarks = updatedAnswers.reduce((sum, ans) => sum + ans.marks, 0);
  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);
  const percentage = totalMarks > 0 ? (obtainedMarks / totalMarks) * 100 : 0;

  // ✅ Update attempt

  attempt.obtainedMarks = obtainedMarks;
  attempt.percentage = percentage;
  await attempt.save();
  attempt.answers = updatedAnswers;
  attempt.status = "submitted";
  await attempt.save();

  return attempt;
}

export async function getTestWithQuestions(testId: string) {
  await connectMongo();
  const test = await Test.findById(testId).lean();
  if (!test) return null;

  const questions = await Question.find({ testId }).lean();

  return {
    ...test,
    questions,
  };
}



interface AnswerInput {
  questionId: string;
  selected: any;
  markedForReview?: boolean;
  marks?: number;
}



export async function getCompletedAttempts(studentId: string) {
  if (!studentId) throw new Error("Student ID is required");

  await connectMongo();

  // Fetch all attempts by this student with status "completed"
  const attempts = await Attempt.find({ studentId: new Types.ObjectId(studentId), status: "submitted" })
    .sort({ submittedAt: -1 }).populate("testId") // newest first

  // Format response
  const formattedAttempts = attempts.map((a) => ({
    id: a._id,
    examId: a.testId,
    title: a.testId.Title,
    description: a.testId.description || "",
    score: a.obtainedMarks,
    totalMarks: a.testId.totalMarks,
    status: a.status,
    examon: a.testId.scheduledDate,
    examoff:a.testId.endTime,
    sumbitt:a.updateAt ?? a.createdAt 
  }));

  return formattedAttempts;
}


export async function formatAttemptResult(attemptId: string) {
  await connectMongo();

  // 1️⃣ Fetch attempt
  const attempt = await Attempt.findById(attemptId).lean();
  if (!attempt) return null;

  // 2️⃣ Fetch test
  const test = await Test.findById(attempt.testId).lean();
  if (!test) return null;

  // 3️⃣ Fetch questions
  const questions = await Question.find({ testId: test._id }).lean();

  // 4️⃣ Map questions with attempt answers
  const detailedQuestions = questions.map((q) => {
    const a = attempt.answers.find(
      (ans: any) => ans.questionId.toString() === q._id.toString()
    );

    let obtainedMarks = 0;
    let isCorrect = false;
    let answered = false;

    if (a) {
      answered = true;
      obtainedMarks = a.marks || 0;
      isCorrect = a.marks === q.marks;
    }

    console.log(q)
    console.log("....................................")
    console.log(a)

    return {
      id: q._id,
      question: q.text,
      type: q.type === "mcq" ? "multiple" : "single",
      marks: q.marks,
      obtainedMarks: obtainedMarks == a.marks ? obtainedMarks : a.marks,
      userAnswer: a ? a.selected : null,
      correctAnswer: q.answerKey || null,
      isCorrect,
      options:q.options,
      answered, // true if attempted, false if skipped
      explanation: q.reason || "",
    };
  });

  // 5️⃣ Calculate total obtained marks
  const totalObtained = detailedQuestions.reduce(
    (sum, q) => sum + (q.obtainedMarks || 0),
    0
  );

  const totalMarks = detailedQuestions.reduce((sum, q) => sum + q.marks, 0);

  // console.log(detailedQuestions)
  // 6️⃣ Build final result
  const result = {
    examId: test._id,
    title: test.title,
    subject: test.subject,
    totalMarks,
    obtainedMarks: totalObtained,
    percentage: Math.round((totalObtained / totalMarks) * 100),
    grade: calculateGrade(totalObtained, totalMarks),
    duration: test.duration || null,
    timeTaken: attempt.timeTaken || null,
    submittedAt: attempt.updatedAt || attempt.createdAt,
    questions: detailedQuestions,
  };

  return result;
}


export async function examss(studentId: string) {
  const now = new Date();

  // 1. Fetch all tests
  const tests = await Test.find({}).populate("teacherId").lean();

  // 2. Fetch student's attempts with population
  const attempts = await Attempt.find({ studentId: new Types.ObjectId(studentId) })
    .populate("testId")
    .populate("studentId")
    .populate({
      path: "answers.questionId",
      model: "Question",
    })
    .lean();


  // 3. Map attempts for quick lookup
const attemptMap = new Map(
  attempts.map((a) => [a.testId._id.toString(), a])
);


 const exams = await Promise.all(
    tests.map(async (test) => {
      const attempt = attemptMap.get(test._id.toString());
      let state: "upcoming" | "in_progress" | "missed" | "submitted";

      if (attempt?.status === "submitted") {
        state = "submitted";
      } else if (now < new Date(test.startTime)) {
        state = "upcoming";
      } else if (now >= new Date(test.startTime) && now <= new Date(test.endTime)) {
        state = "in_progress";
      } else {
        state = "missed";
      }

      // ✅ Count students who attempted this test
      const studentsAttemptedCount = await Attempt.countDocuments({ testId: test._id });

      return {
        id: test._id,
        title: test.title || "Untitled",
        subject: test.subject || "General",
        duration: test.duration || 0,
        totalMarks: test.totalMarks || 0,
        startTime: test.startTime || new Date(),
        status: attempt ? attempt.status : "not_attempted",
        score: attempt ? attempt.obtainedMarks : null,
        description: test.description || "",
        difficulty: test.difficulty || "Medium",
        studentsEnrolled: studentsAttemptedCount || 0, // 👈 added
        instructor: test.teacherId.name || "Unknown",
        answers: attempt ? attempt.answers : [],
        state,
      };
    })
  );
  return exams;
}



// Helper to calculate grade (example)
function calculateGrade(obtained: number, total: number) {
  const percent = (obtained / total) * 100;
  if (percent >= 90) return "A+";
  if (percent >= 80) return "A";
  if (percent >= 70) return "B+";
  if (percent >= 60) return "B";
  if (percent >= 50) return "C";
  return "F";
}


export async function getTeacherTests(teacherId: string) {
  const now = new Date();

  // 1. Fetch all tests by this teacher
  const tests = await Test.find({ teacherId: new Types.ObjectId(teacherId) })
    .lean();

  // 2. Fetch attempts related to these tests
  const attempts = await Attempt.find({ testId: { $in: tests.map(t => t._id) } })
    .lean();

  // 3. Count attempts per test
  const attemptMap = new Map<string, number>();
  attempts.forEach(a => {
    const key = a.testId.toString();
    attemptMap.set(key, (attemptMap.get(key) || 0) + 1);
  });

  // 4. Format tests with additional info
  const formattedTests = tests.map(test => {
    let status: "upcoming" | "in_progress" | "missed" | "submitted" = "upcoming";

    if (now < new Date(test.startTime)) status = "upcoming";
    else if (now >= new Date(test.startTime) && now <= new Date(test.endTime)) status = "in_progress";
    else if (now > new Date(test.endTime)) status = "missed";

    return {
      ...test,
      studentsEnrolled: attemptMap.get(test._id.toString()) || 0,
      completedBy: attempts.filter(a => a.testId.toString() === test._id.toString() && a.status === "submitted").length,
      status,
    };
  });

  return formattedTests;
}



export interface TestReport {
  id: string;
  title: string;
  completedStudents: number;
  mockScoreDistribution: { range: string; count: number; percentage: number }[];
  mockPerformanceData: { question: string; correct: number; incorrect: number; difficulty: string }[];
  mockCheatingData: { type: string; count: number; color: string }[];
}

// export const getTestReport = async (teacherId: string): Promise<TestReport> => {
//   await connectMongo();

//   const test = await Test.find({teacherId}).lean();
//   if (!tests || tests.length === 0) throw new Error("No tests found");

//   const attempts = await Attempt.find({ teacherId }).lean();
//   const completedStudents = attempts.filter(a => a.status === "submitted").length;

//   // Score distribution
//   console.log(test)
  
//   const totalMarks = test.totalMarks;
//   const scoreBuckets = [
//     { range: "90-100", min: 90, max: 100 },
//     { range: "80-89", min: 80, max: 89 },
//     { range: "70-79", min: 70, max: 79 },
//     { range: "60-69", min: 60, max: 69 },
//     { range: "50-59", min: 50, max: 59 },
//     { range: "0-49", min: 0, max: 49 },
//   ];

//   const mockScoreDistribution = scoreBuckets.map(bucket => {
//     const count = attempts.filter(a => {
//       const percentage = a.percentage ?? 0;
//       return percentage >= bucket.min && percentage <= bucket.max;
//     }).length;
//     const percentage = completedStudents ? Math.round((count / completedStudents) * 100) : 0;
//     return { range: bucket.range, count, percentage };
//   });

//   // Question performance
//   const questions = await Question.find({ teacherId }).lean();
//   const mockPerformanceData = questions.map(q => {
//     let correct = 0;
//     let incorrect = 0;

//     attempts.forEach(a => {
//       const ans = a.answers.find(x => x.questionId.toString() === q._id.toString());
//       if (ans) {
//         if (ans.marks && ans.marks > 0) correct++;
//         else incorrect++;
//       }
//     });

//     return {
//       question: q.text,
//       correct,
//       incorrect,
//       difficulty: q.type === "mcq" ? "Medium" : "Hard",
//     };
//   });

//   // Cheating signals
//   const mockCheatingData = [
//     { type: "Face Not Detected", count: 0, color: "#ef4444" },
//     { type: "Multiple Faces", count: 0, color: "#f97316" },
//     { type: "Tab Switching", count: 0, color: "#eab308" },
//     { type: "Low Light", count: 0, color: "#06b6d4" },
//   ];
  

//   attempts.forEach(a => {
//     if (a.cheatSignals) {
//       mockCheatingData[0].count += a.cheatSignals.focusLostMs ? 1 : 0;
//       mockCheatingData[1].count += a.cheatSignals.multiFaces ?? 0;
//       mockCheatingData[2].count += a.cheatSignals.tabSwitches ?? 0;
//     }
//   });

//   return {
//     id: test._id,
//     title: test.title,
//     completedStudents,
//     mockScoreDistribution,
//     mockPerformanceData,
//     mockCheatingData,
//   };
// };

export const getTestReport = async (teacherId: string) => {
  await connectMongo();

  // Get all tests created by this teacher
  const tests = await Test.find({ teacherId }).lean();
  if (!tests || tests.length === 0) throw new Error("No tests found");

  // Get all attempts & questions for ALL tests of this teacher
  const testIds = tests.map(t => t._id);
  const attempts = await Attempt.find({ testId: { $in: testIds } }).lean();
  const questions = await Question.find({ testId: { $in: testIds } }).lean();

  // Score buckets
  const scoreBuckets = [
    { range: "90-100", min: 90, max: 100 },
    { range: "80-89", min: 80, max: 89 },
    { range: "70-79", min: 70, max: 79 },
    { range: "60-69", min: 60, max: 69 },
    { range: "50-59", min: 50, max: 59 },
    { range: "0-49", min: 0, max: 49 },
  ];

  // Loop through all tests
  const reports = tests.map(test => {
    const testAttempts = attempts.filter(a => a.testId.toString() === test._id.toString());
    const testQuestions = questions.filter(q => q.testId.toString() === test._id.toString());

    const completedStudents = testAttempts.filter(a => a.status === "submitted").length;

    // Score distribution
    const mockScoreDistribution = scoreBuckets.map(bucket => {
      const count = testAttempts.filter(a => {
        const percentage = a.percentage ?? 0;
        return percentage >= bucket.min && percentage <= bucket.max;
      }).length;
      const percentage = completedStudents ? Math.round((count / completedStudents) * 100) : 0;
      return { range: bucket.range, count, percentage };
    });

    // Question performance
    const mockPerformanceData = testQuestions.map(q => {
      let correct = 0;
      let incorrect = 0;

      testAttempts.forEach(a => {
        const ans = a.answers.find(x => x.questionId.toString() === q._id.toString());
        if (ans) {
          if (ans.marks && ans.marks > 0) correct++;
          else incorrect++;
        }
      });

      return {
        question: q.text,
        correct,
        incorrect,
        difficulty: q.type === "mcq" ? "Medium" : "Easy",
      };
    });

    // Cheating data
    const mockCheatingData = [
      { type: "Face Not Detected", count: 0, color: "#ef4444" },
      { type: "Multiple Faces", count: 0, color: "#f97316" },
      { type: "Tab Switching", count: 0, color: "#eab308" },
      { type: "Low Light", count: 0, color: "#06b6d4" },
    ];

    testAttempts.forEach(a => {
      if (a.cheatSignals) {
        mockCheatingData[0].count += a.cheatSignals.focusLostMs ? 1 : 0;
        mockCheatingData[1].count += a.cheatSignals.multiFaces ?? 0;
        mockCheatingData[2].count += a.cheatSignals.tabSwitches ?? 0;
      }
    });

    return {
      id: test._id,
      title: test.title,
      completedStudents,
      mockScoreDistribution,
      mockPerformanceData,
      mockCheatingData,
    };
  });

  return reports;
};

