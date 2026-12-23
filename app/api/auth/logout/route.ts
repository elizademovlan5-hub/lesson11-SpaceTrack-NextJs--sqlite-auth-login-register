import { destroySession } from "@/lib/session";
import {
  assertOrigin,
  handle,
  json,
} from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertOrigin(request);

    await destroySession();

    return json({
      message: "Logged out successfully",
    });
  });
}