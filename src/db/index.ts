import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Allow build without DATABASE_URL (for static pages that don't need DB)
// Try DATABASE_URL first, then fall back to Neon integration variables
const databaseUrl = 
  process.env.DATABASE_URL || 
  process.env.DATABASE_URL_POOLED ||
  process.env.POSTGRES_URL ||
  "postgresql://placeholder";

const sql = neon(databaseUrl);
export const db = drizzle(sql, { schema });
