import { createTestWithQuestions, getAllTests } from "@/lib/api";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const newTest = await createTestWithQuestions(body, body.teacherId);
    return NextResponse.json(newTest, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const tests = await getAllTests();
    return NextResponse.json(tests, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
