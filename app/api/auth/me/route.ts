import { getCurrentUser } from "@/lib/session";
import {
  ApiError,
  handle,
  json,
} from "@/lib/http";

export async function GET() {
  return handle(async () => {
    const user = await getCurrentUser();

    if (!user) {
      throw new ApiError(401, "Authentication required");
    }

    return json(user);
  });
}