import { NextResponse } from "next/server";
import { db } from "@/db";

export async function GET() {
  const health = {
    status: "ok",
    timestamp: new Date().toISOString(),
    checks: {
      database: "unknown",
      env_vars: {
        DATABASE_URL: !!process.env.DATABASE_URL,
        STRIPE_SECRET_KEY: !!process.env.STRIPE_SECRET_KEY,
        RESEND_API_KEY: !!process.env.RESEND_API_KEY,
        ADMIN_PASSWORD: !!process.env.ADMIN_PASSWORD,
        NEXT_PUBLIC_SITE_URL: !!process.env.NEXT_PUBLIC_SITE_URL,
      },
    },
  };

  // Try to connect to database
  try {
    // Simple query to test connection
    const result = await db.execute("SELECT 1 as test");
    health.checks.database = "connected";
  } catch (error: any) {
    health.checks.database = `error: ${error.message}`;
    health.status = "error";
  }

  // Check if critical env vars are missing
  if (!process.env.DATABASE_URL) {
    health.status = "error";
    health.checks.database = "DATABASE_URL not set";
  }

  return NextResponse.json(health, {
    status: health.status === "ok" ? 200 : 503,
  });
}
