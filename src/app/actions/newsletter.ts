"use server";

import { z } from "zod";
import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { eq } from "drizzle-orm";

const newsletterSchema = z.object({
  email: z.string().email("Invalid email"),
  locale: z.enum(["fr", "ht", "en", "es"]),
  honeypot: z.string().max(0).optional(),
});

export async function subscribeToNewsletter(
  email: string,
  locale: string,
  honeypot?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    // Validate
    const validated = newsletterSchema.parse({ email, locale, honeypot });

    // Honeypot check
    if (validated.honeypot && validated.honeypot.length > 0) {
      // Silent fail for bots
      return { success: false, error: "generic" };
    }

    // Check if already subscribed
    const existing = await db
      .select()
      .from(subscribers)
      .where(eq(subscribers.email, validated.email))
      .limit(1)
      .then((res) => res[0]);

    if (existing) {
      // Don't reveal they're already subscribed (privacy)
      return { success: true };
    }

    // Insert new subscriber
    await db.insert(subscribers).values({
      email: validated.email,
      locale: validated.locale as "fr" | "ht" | "en" | "es",
      source: "site",
    });

    return { success: true };
  } catch (error) {
    console.error("Newsletter subscription error:", error);

    if (error instanceof z.ZodError) {
      return { success: false, error: "email" };
    }

    return { success: false, error: "generic" };
  }
}
