import {
  pgTable,
  uuid,
  text,
  varchar,
  integer,
  boolean,
  timestamp,
  numeric,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

/* ──── ENUMS ──── */
export const userRoleEnum = pgEnum("user_role", [
  "admin",
  "cedant",
  "repreneur",
  "banque",
  "cabinet",
  "notaire",
  "expert_comptable",
  "investisseur",
]);

export const annStatusEnum = pgEnum("annonce_status", [
  "brouillon",
  "en_attente",
  "publiee",
  "suspendue",
  "vendue",
  "archivee",
]);

export const messageStatusEnum = pgEnum("message_status", [
  "envoye",
  "lu",
  "archive",
]);

/* ──── USERS ──── */
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: userRoleEnum("role").notNull().default("repreneur"),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 30 }),
  company: varchar("company", { length: 255 }),
  city: varchar("city", { length: 100 }),
  region: varchar("region", { length: 100 }),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* ──── SECTORS ──── */
export const sectors = pgTable("sectors", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  icon: varchar("icon", { length: 50 }),
});

/* ──── REGIONS ──── */
export const regions = pgTable("regions", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
});

/* ──── ANNONCES (Businesses for sale) ──── */
export const annonces = pgTable("annonces", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  title: varchar("title", { length: 300 }).notNull(),
  slug: varchar("slug", { length: 300 }).notNull(),
  sectorId: uuid("sector_id").references(() => sectors.id),
  regionId: uuid("region_id").references(() => regions.id),
  city: varchar("city", { length: 150 }),
  activity: text("activity"),
  description: text("description"),
  chiffreAffaires: numeric("chiffre_affaires"),
  ebitda: numeric("ebitda"),
  benefice: numeric("benefice"),
  effectif: integer("effectif"),
  anciennete: integer("anciennete"),
  raisonVente: text("raison_vente"),
  prixDemande: numeric("prix_demande"),
  actifs: text("actifs"),
  photos: jsonb("photos").$type<string[]>().default([]),
  documents: jsonb("documents").$type<string[]>().default([]),
  confidential: boolean("confidential").default(false),
  status: annStatusEnum("status").default("en_attente"),
  views: integer("views").default(0),
  financeReadiness: integer("finance_readiness"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* ──── PROJETS REPRISE ──── */
export const projetsReprise = pgTable("projets_reprise", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  title: varchar("title", { length: 300 }).notNull(),
  experience: text("experience"),
  secteursRecherches: jsonb("secteurs_recherches").$type<string[]>().default([]),
  budgetMin: numeric("budget_min"),
  budgetMax: numeric("budget_max"),
  fondsPropres: numeric("fonds_propres"),
  besoinFinancement: numeric("besoin_financement"),
  regionId: uuid("region_id").references(() => regions.id),
  disponibilite: varchar("disponibilite", { length: 100 }),
  description: text("description"),
  status: annStatusEnum("status").default("en_attente"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* ──── FAVORITES ──── */
export const favoris = pgTable("favoris", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  annonceId: uuid("annonce_id").references(() => annonces.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* ──── MESSAGES ──── */
export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  senderId: uuid("sender_id").references(() => users.id),
  receiverId: uuid("receiver_id").references(() => users.id),
  annonceId: uuid("annonce_id").references(() => annonces.id),
  content: text("content").notNull(),
  status: messageStatusEnum("status").default("envoye"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* ──── SERVICES (Marketplace) ──── */
export const services = pgTable("services", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  title: varchar("title", { length: 300 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  description: text("description"),
  price: numeric("price"),
  city: varchar("city", { length: 150 }),
  regionId: uuid("region_id").references(() => regions.id),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* ──── PARTNERS ──── */
export const partners = pgTable("partners", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  logo: text("logo"),
  url: text("url"),
  type: varchar("type", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* ──── ARTICLES / GUIDES ──── */
export const articles = pgTable("articles", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  slug: varchar("slug", { length: 300 }).notNull(),
  content: text("content"),
  category: varchar("category", { length: 100 }),
  imageUrl: text("image_url"),
  published: boolean("published").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* ──── ALERTS ──── */
export const alerts = pgTable("alerts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  criteria: jsonb("criteria").$type<Record<string, string>>(),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
