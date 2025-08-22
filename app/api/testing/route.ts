import { demo } from "@/lib/api";

export async function POST(req: Request) {
  return demo(req);
}
