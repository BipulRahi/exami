import { getTestsByTeacher } from "@/lib/api";
import { NextResponse } from "next/server";

interface Params {
  params: {
    teacherId: string;
  };
}

export async function GET(req: Request, { params }: Params) {
  try {
    const { teacherId } = params;
    const tests = await getTestsByTeacher(teacherId);
    return NextResponse.json(tests, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
