import { registerController } from "@/lib/api";

export async function POST(req: Request) {
  return registerController(req);
}
