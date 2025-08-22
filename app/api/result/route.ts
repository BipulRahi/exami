import { getCompletedAttempts } from "@/lib/api";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { studentId } = await req.json();
    const completed = await getCompletedAttempts(studentId);
    return NextResponse.json({ completed });
  } catch (err: any) {
    console.error("Error fetching results:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
