import { createHash, timingSafeEqual } from "node:crypto";

export const SECRET_HEADER = "x-generation-secret";

export function hasGenerationSecret(request: Request) {
  const secret = process.env.GENERATION_SECRET;
  const provided = request.headers.get(SECRET_HEADER);
  if (!secret || !provided) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(secret), digest(provided));
}
