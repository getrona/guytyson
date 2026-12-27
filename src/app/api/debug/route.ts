import { NextResponse } from "next/server";

export async function GET() {
  const debug = {
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    vercel: !!process.env.VERCEL,
    env_vars: {
      DATABASE_URL: process.env.DATABASE_URL ? "SET" : "MISSING",
      DATABASE_URL_LENGTH: process.env.DATABASE_URL?.length || 0,
      DATABASE_URL_STARTS_WITH: process.env.DATABASE_URL?.substring(0, 20) || "N/A",
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "MISSING",
      ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ? "SET" : "MISSING",
      STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY ? "SET" : "MISSING",
      RESEND_API_KEY: process.env.RESEND_API_KEY ? "SET" : "MISSING",
    },
    all_env_keys: Object.keys(process.env).filter(key => 
      !key.includes("KEY") && 
      !key.includes("SECRET") && 
      !key.includes("PASSWORD") &&
      !key.includes("TOKEN")
    ).sort(),
  };

  return NextResponse.json(debug, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
