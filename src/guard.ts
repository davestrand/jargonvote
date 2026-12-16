import { HTTPException } from "hono/http-exception";
import { ValidationError } from "void/handler";
import type { z } from "zod";

/** The signed-in person's email. Anyone signed in may use the app. */
export function requireEmail(c: { get(key: "email"): string | null }): string {
  const email = c.get("email");
  if (!email) throw new HTTPException(401, { message: "Sign in required." });
  return email;
}

/** Parse a JSON body, turning schema failures into field errors. */
export async function parseBody<T extends z.ZodType>(c: { req: { json(): Promise<unknown> } }, schema: T): Promise<z.infer<T>> {
  let raw: unknown;
  try {
    raw = await c.req.json();
  } catch {
    throw new HTTPException(400, { message: "Invalid request body." });
  }
  const result = schema.safeParse(raw);
  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) errors[issue.path.join(".") || "form"] ??= issue.message;
    throw new ValidationError(errors);
  }
  return result.data;
}
