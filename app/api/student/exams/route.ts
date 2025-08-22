import { examss } from "@/lib/api";
import { NextResponse } from "next/server";


export async function POST(req: Request) {

  try {
    const body = await req.json();
    const { studentId } = body;
    const data = await examss(studentId!);

    return NextResponse.json({ success: true, exams:data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
