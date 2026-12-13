import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE_NAME = "admin_session";
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

/**
 * Create HMAC signature for cookie value
 */
function sign(value: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET || "default-secret";
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

/**
 * Verify HMAC signature
 */
function verify(value: string, signature: string): boolean {
  return sign(value) === signature;
}

/**
 * Set admin session cookie (httpOnly, signed)
 */
export async function setAdminSession() {
  const payload = `admin:${Date.now()}`;
  const signature = sign(payload);
  const cookieValue = `${payload}.${signature}`;

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, cookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
}

/**
 * Check if admin session is valid
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(COOKIE_NAME);

  if (!cookie) return false;

  const [payload, signature] = cookie.value.split(".");
  if (!payload || !signature) return false;

  return verify(payload, signature);
}

/**
 * Clear admin session
 */
export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

/**
 * Verify admin password
 */
export function verifyAdminPassword(password: string): boolean {
  const correctPassword = process.env.ADMIN_PASSWORD || "";
  return password === correctPassword && correctPassword.length > 0;
}
