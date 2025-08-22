import { register_teacher } from "@/lib/api";

export async function POST(req: Request) {
  return register_teacher(req);
}
