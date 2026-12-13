import {
  pgTable,
  uuid,
  text,
  date,
  boolean,
  jsonb,
  integer,
  timestamp,
  numeric,
  index,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// ───────────── Releases (discography) ─────────────
export const releases = pgTable("releases", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  slug: text("slug").unique().notNull(),
  title: text("title").notNull(),
  type: text("type", {
    enum: ["single", "ep", "album", "cover", "video"],
  })
    .notNull()
    .default("single"),
  releaseDate: date("release_date"), // null = date TBA
  isUpcoming: boolean("is_upcoming").notNull().default(false),
  isFeatured: boolean("is_featured").notNull().default(false),
  coverUrl: text("cover_url"),
  youtubeId: text("youtube_id"),
  spotifyUrl: text("spotify_url"),
  appleUrl: text("apple_url"),
  youtubeMusicUrl: text("youtube_music_url"),
  deezerUrl: text("deezer_url"),
  tidalUrl: text("tidal_url"),
  amazonUrl: text("amazon_url"),
  soundcloudUrl: text("soundcloud_url"),
  audiomackUrl: text("audiomack_url"),
  presaveUrl: text("presave_url"),
  credits: jsonb("credits")
    .notNull()
    .default(sql`'{}'::jsonb`),
  description: jsonb("description")
    .notNull()
    .default(sql`'{}'::jsonb`),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

export type Release = typeof releases.$inferSelect;
export type NewRelease = typeof releases.$inferInsert;

// ───────────── Shows ─────────────
export const shows = pgTable(
  "shows",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    venue: text("venue").notNull(),
    city: text("city").notNull(),
    country: text("country").notNull(),
    ticketUrl: text("ticket_url"),
    status: text("status", {
      enum: ["on_sale", "sold_out", "free", "cancelled"],
    })
      .notNull()
      .default("on_sale"),
    isPublished: boolean("is_published").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
  },
  (table) => ({
    startsAtIdx: index("shows_starts_at_idx").on(table.startsAt),
  })
);

export type Show = typeof shows.$inferSelect;
export type NewShow = typeof shows.$inferInsert;

// ───────────── Booking requests ─────────────
export const bookingRequests = pgTable(
  "booking_requests",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    publicToken: text("public_token").unique().notNull(),
    status: text("status", {
      enum: [
        "new",
        "in_review",
        "quoted",
        "deposit_paid",
        "balance_paid",
        "completed",
        "declined",
        "expired",
        "cancelled",
      ],
    })
      .notNull()
      .default("new"),
    locale: text("locale", { enum: ["fr", "ht", "en", "es"] })
      .notNull()
      .default("fr"),
    // event
    eventType: text("event_type").notNull(),
    eventDate: date("event_date").notNull(),
    startTime: text("start_time"),
    venueName: text("venue_name"),
    city: text("city").notNull(),
    country: text("country").notNull(),
    attendanceRange: text("attendance_range"),
    setting: text("setting", { enum: ["indoor", "outdoor"] }),
    // performance & budget
    performanceFormat: text("performance_format").notNull(),
    setLengthMin: integer("set_length_min"),
    budgetAmount: numeric("budget_amount", { precision: 12, scale: 2 }).notNull(),
    budgetCurrency: text("budget_currency").notNull().default("USD"),
    included: text("included").array().default(sql`'{}'::text[]`),
    message: text("message"),
    // contact
    contactName: text("contact_name").notNull(),
    organization: text("organization"),
    email: text("email").notNull(),
    phone: text("phone"),
    referralSource: text("referral_source"),
    ipHash: text("ip_hash"),
    // negotiation
    agreedFeeCents: integer("agreed_fee_cents"),
    currency: text("currency").default("USD"),
    depositCents: integer("deposit_cents"),
    balanceCents: integer("balance_cents"),
    balanceEnabled: boolean("balance_enabled").notNull().default(false),
    adminNotes: text("admin_notes"),
    quotedAt: timestamp("quoted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
  },
  (table) => ({
    statusIdx: index("booking_status_idx").on(table.status),
    createdIdx: index("booking_created_idx").on(table.createdAt),
  })
);

export type BookingRequest = typeof bookingRequests.$inferSelect;
export type NewBookingRequest = typeof bookingRequests.$inferInsert;

// ───────────── Payments ─────────────
export const payments = pgTable("payments", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  bookingId: uuid("booking_id")
    .notNull()
    .references(() => bookingRequests.id, { onDelete: "cascade" }),
  kind: text("kind", { enum: ["deposit", "balance"] }).notNull(),
  method: text("method", { enum: ["stripe", "offline"] })
    .notNull()
    .default("stripe"),
  offlineMethod: text("offline_method"),
  reference: text("reference"),
  amountCents: integer("amount_cents").notNull(),
  currency: text("currency").notNull().default("USD"),
  stripeSessionId: text("stripe_session_id").unique(),
  stripePaymentIntent: text("stripe_payment_intent"),
  paidAt: timestamp("paid_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;

// ───────────── Newsletter ─────────────
export const subscribers = pgTable("subscribers", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  email: text("email").unique().notNull(),
  locale: text("locale").notNull().default("fr"),
  city: text("city"),
  source: text("source").default("site"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

export type Subscriber = typeof subscribers.$inferSelect;
export type NewSubscriber = typeof subscribers.$inferInsert;
