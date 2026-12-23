import { createUser } from "@/lib/db";
import {
  ApiError,
  assertOrigin,
  handle,
  json,
  readBody,
  validateCredentials,
} from "@/lib/http";
import { hashPassword } from "@/lib/password";

export async function POST(request: Request) {
  return handle(async () => {
    assertOrigin(request);

    const body = await readBody(request);
    const { email, password } = validateCredentials(body);

    const name = body.name;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 100
    ) {
      throw new ApiError(400, "Invalid name");
    }

    if ([...password].length < 15) {
      throw new ApiError(
        400,
        "Password must contain at least 15 characters"
      );
    }

    const passwordHash = await hashPassword(password);

    const user = createUser(
      name.trim(),
      email,
      passwordHash
    );

    if (!user) {
      throw new ApiError(
        400,
        "Email already registered"
      );
    }

    return json(
      {
        message: "Registration successfully",
        user,
      },
      201
    );
  });
}