export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

export function json(
  body: unknown,
  status = 200
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function handle(
  action: () => Promise<Response>
) {
  try {
    return await action();
  } catch (error) {
    if (error instanceof ApiError) {
      return json(
        { error: error.message },
        error.status
      );
    }

    console.error("Unexpected API error");
    console.log(error);
    console.error(error);

    return json(
      { error: "Internal Server Error" },
      500
    );
  }
}

export function assertOrigin(request: Request) {
  const allowedOrigin = process.env.APP_ORIGIN;
  const origin = request.headers.get("origin");

  if (!allowedOrigin || origin !== allowedOrigin) {
    throw new ApiError(403, "Invalid request origin");
  }
}

export async function readBody(
  request: Request
): Promise<Record<string, unknown>> {
  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();

  if (contentType !== "application/json") {
    throw new ApiError(415, "JSON required");
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    throw new ApiError(400, "Invalid JSON");
  }

  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body)
  ) {
    throw new ApiError(400, "Invalid request body");
  }

  return body as Record<string, unknown>;
}

export function validateCredentials(
  body: Record<string, unknown>
) {
  const { email, password } = body;

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    throw new ApiError(400, "Invalid email");
  }

  if (
    typeof password !== "string" ||
    !password.length ||
    new TextEncoder().encode(password).length > 256
  ) {
    throw new ApiError(400, "Invalid password");
  }

  return {
    email: email.trim().toLowerCase(),
    password,
  };
}