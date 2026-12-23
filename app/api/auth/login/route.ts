import { findUserByEmail } from "@/lib/db";
import {
  ApiError,
  assertOrigin,
  handle,
  json,
  readBody,
  validateCredentials,
} from "@/lib/http";
import { verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/session";

export async function POST(request: Request) {
  return handle(async () => {
    assertOrigin(request);

    const body = await readBody(request);
    const { email, password } = validateCredentials(body);

    const user = findUserByEmail(email);

    const dummyHash = `${"0".repeat(32)}:${"0".repeat(128)}`;

    const valid = await verifyPassword(
      password,
      user?.passwordHash ?? dummyHash
    );

    if (!user || !valid) {
      throw new ApiError(401, "Invalid email or password");
    }

    await createSession(user.id);

    return json({
      message: "Login successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  });
}