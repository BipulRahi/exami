import { getTeacherTests } from "@/lib/api";
import { NextRequest, NextResponse } from "next/server";


export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // Assuming teacherId comes from query or auth session
        const { id } = await context.params;  // ✅ await params

    const teacherId = id;
    if (!teacherId) return NextResponse.json({ error: "Missing teacherId" }, { status: 400 });

    const tests = await getTeacherTests(teacherId);

    return NextResponse.json({ success: true, tests });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
