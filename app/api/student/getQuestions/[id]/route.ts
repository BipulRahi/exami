import { getTestWithQuestions } from "@/lib/api";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;  // ✅ await params
    const test = await getTestWithQuestions(id);
    if (!test) return NextResponse.json({ error: "Test not found" }, { status: 404 });

    return NextResponse.json({ success: true, test });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
