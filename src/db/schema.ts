import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/** Une invitation personnalisée créée par un client. */
export const invitations = pgTable("invitations", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 14 }).notNull().unique(),
  templateSlug: text("template_slug").notNull(),
  category: text("category").notNull(),

  hostName: text("host_name").notNull(),
  hostEmail: text("host_email").notNull(),
  hostPhone: text("host_phone"),

  eyebrow: text("eyebrow").notNull().default(""),
  titleTop: text("title_top").notNull(),
  amp: text("amp").notNull().default("&"),
  titleBottom: text("title_bottom").notNull().default(""),
  arabic: text("arabic").notNull().default(""),

  eventDate: text("event_date").notNull(),
  dateText: text("date_text").notNull().default(""),
  timeText: text("time_text").notNull().default(""),

  venue: text("venue").notNull().default(""),
  address: text("address").notNull().default(""),
  city: text("city").notNull().default(""),
  mapUrl: text("map_url").notNull().default(""),

  message: text("message").notNull().default(""),
  note: text("note").notNull().default(""),
  cta: text("cta").notNull().default("Confirmer ma présence"),

  plan: text("plan").notNull().default("essentiel"),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Réponses des invités. */
export const rsvps = pgTable("rsvps", {
  id: serial("id").primaryKey(),
  invitationId: integer("invitation_id")
    .notNull()
    .references(() => invitations.id, { onDelete: "cascade" }),
  guestName: text("guest_name").notNull(),
  guestPhone: text("guest_phone").notNull().default(""),
  attending: boolean("attending").notNull().default(true),
  seats: integer("seats").notNull().default(1),
  message: text("message").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Demandes de devis / contact. */
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  eventType: text("event_type").notNull().default("mariage"),
  eventDate: text("event_date").notNull().default(""),
  guests: text("guests").notNull().default(""),
  budget: text("budget").notNull().default(""),
  message: text("message").notNull().default(""),
  status: text("status").notNull().default("nouveau"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Compteurs de vues / coups de cœur par modèle. */
export const templateStats = pgTable("template_stats", {
  slug: varchar("slug", { length: 80 }).primaryKey(),
  views: integer("views").notNull().default(0),
  likes: integer("likes").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Invitation = typeof invitations.$inferSelect;
export type NewInvitation = typeof invitations.$inferInsert;
export type Rsvp = typeof rsvps.$inferSelect;
export type Lead = typeof leads.$inferSelect;
