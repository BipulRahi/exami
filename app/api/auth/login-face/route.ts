import { loginUsingFaceController } from "@/lib/api";

export async function POST(req: Request) {
  return loginUsingFaceController(req);
}
