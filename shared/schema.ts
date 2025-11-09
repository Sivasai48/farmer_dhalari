import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table - supports both Farmer and Dhalari
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  role: text("role").notNull(), // 'farmer' or 'dhalari'
  mobile: text("mobile"), // For farmers
  email: text("email"), // For dhalaris
  name: text("name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Farmer Contact Submissions
export const farmerContacts = pgTable("farmer_contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  area: text("area").notNull(),
  cropName: text("crop_name").notNull(),
  quantity: integer("quantity").notNull(), // in kg
  expectedPrice: integer("expected_price").notNull(), // price per kg in rupees
  harvestMonth: text("harvest_month").notNull(),
  description: text("description"),
  pickupOption: text("pickup_option").notNull(), // 'farmer-delivery' or 'broker-pickup'
  paymentPreference: text("payment_preference").notNull(), // 'cash' or 'upi'
  images: text("images").array(), // array of image URLs
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertFarmerContactSchema = createInsertSchema(farmerContacts).omit({
  id: true,
  createdAt: true,
});

export type InsertFarmerContact = z.infer<typeof insertFarmerContactSchema>;
export type FarmerContact = typeof farmerContacts.$inferSelect;

// Dhalari Posts (Broker Offers)
export const dhalariPosts = pgTable("dhalari_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  area: text("area").notNull(),
  accepting: boolean("accepting").notNull().default(true),
  expectedPrice: integer("expected_price"), // price per kg in rupees
  targetCrops: text("target_crops").array().notNull(),
  maxQuantity: integer("max_quantity"), // in kg
  description: text("description"),
  pickupAvailable: boolean("pickup_available").default(false),
  licenseId: text("license_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDhalariPostSchema = createInsertSchema(dhalariPosts).omit({
  id: true,
  createdAt: true,
});

export type InsertDhalariPost = z.infer<typeof insertDhalariPostSchema>;
export type DhalariPost = typeof dhalariPosts.$inferSelect;

// Prediction History (for both crop and price predictions)
export const predictionHistory = pgTable("prediction_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  type: text("type").notNull(), // 'crop' or 'price'
  input: jsonb("input").notNull(), // store all input parameters
  result: jsonb("result").notNull(), // store prediction results
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertPredictionHistorySchema = createInsertSchema(predictionHistory).omit({
  id: true,
  createdAt: true,
});

export type InsertPredictionHistory = z.infer<typeof insertPredictionHistorySchema>;
export type PredictionHistory = typeof predictionHistory.$inferSelect;

// Chat Messages
export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  sender: text("sender").notNull(), // 'user' or 'bot'
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

// OTP Storage (for farmer authentication)
export const otpCodes = pgTable("otp_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  mobile: text("mobile").notNull(),
  code: text("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertOtpCodeSchema = createInsertSchema(otpCodes).omit({
  id: true,
  createdAt: true,
});

export type InsertOtpCode = z.infer<typeof insertOtpCodeSchema>;
export type OtpCode = typeof otpCodes.$inferSelect;
