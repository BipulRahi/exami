import { getTestReport } from "@/lib/api";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { teacherId } = body;

    if (!teacherId) return NextResponse.json({ error: "testId is required" }, { status: 400 });

    const report = await getTestReport(teacherId);
    return NextResponse.json(report);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
