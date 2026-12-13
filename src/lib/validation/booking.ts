import { z } from "zod";

/**
 * Booking form validation schema
 * Based on .kiro/steering/05_BOOKING_AND_PAYMENTS.md Step 1
 */

export const bookingSchema = z.object({
  // Step 1: Event
  eventType: z.enum([
    "concert",
    "club",
    "wedding",
    "private",
    "corporate",
    "church",
    "other",
  ]),
  eventDate: z.string().refine((val) => {
    const date = new Date(val);
    return date > new Date();
  }, {
    message: "datePast",
  }),
  startTime: z.string().optional(),
  venueName: z.string().optional(),
  city: z.string().min(1, "required"),
  country: z.string().min(1, "required"),
  attendanceRange: z.enum([
    "under_100",
    "100_300",
    "300_1000",
    "1000_5000",
    "5000_plus",
  ]),
  setting: z.enum(["indoor", "outdoor"]).optional(),

  // Step 2: Performance & budget
  performanceFormat: z.enum(["solo_tracks", "acoustic", "full_band"]),
  setLengthMin: z.enum(["30", "45", "60", "90"]),
  budgetAmount: z.number().positive("budget"),
  budgetCurrency: z.enum(["USD", "EUR", "CAD", "HTG", "DOP"]),
  included: z.array(z.enum(["travel", "hotel", "ground", "sound", "backline"])),
  message: z.string().optional(),

  // Step 3: Contact
  contactName: z.string().min(1, "required"),
  organization: z.string().optional(),
  email: z.string().email("email"),
  phone: z.string().optional(),
  preferredLanguage: z.enum(["fr", "ht", "en", "es"]),
  referralSource: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "required",
  }),

  // Honeypot (should be empty)
  website: z.string().max(0).optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

/**
 * Step-specific schemas for progressive validation
 */
export const step1Schema = bookingSchema.pick({
  eventType: true,
  eventDate: true,
  startTime: true,
  venueName: true,
  city: true,
  country: true,
  attendanceRange: true,
  setting: true,
});

export const step2Schema = bookingSchema.pick({
  performanceFormat: true,
  setLengthMin: true,
  budgetAmount: true,
  budgetCurrency: true,
  included: true,
  message: true,
});

export const step3Schema = bookingSchema.pick({
  contactName: true,
  organization: true,
  email: true,
  phone: true,
  preferredLanguage: true,
  referralSource: true,
  consent: true,
  website: true,
});
