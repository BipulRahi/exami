import { loginController } from "@/lib/api";

export async function POST(req: Request) {
  return loginController(req);
}
