import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Allow build without DATABASE_URL (for static pages that don't need DB)
const databaseUrl = process.env.DATABASE_URL || "postgresql://placeholder";

const sql = neon(databaseUrl);
export const db = drizzle(sql, { schema });
