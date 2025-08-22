import { submitAttempt } from "@/lib/api";
import { NextRequest, NextResponse } from "next/server";


export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {

  try {
    const { studentId, answers } = await req.json();
    const { testId } = await context.params;  // ✅ await params

    if (!studentId || !answers) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const attempt = await submitAttempt(studentId, testId, answers);

    return NextResponse.json({ success: true, attempt });
  } catch (err: any) {
    console.error("Submit error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
