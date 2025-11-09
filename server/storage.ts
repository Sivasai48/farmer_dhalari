import { db } from "./db";
import {
  users,
  type User,
  type InsertUser,
  farmerContacts,
  type FarmerContact,
  type InsertFarmerContact,
  dhalariPosts,
  type DhalariPost,
  type InsertDhalariPost,
  predictionHistory,
  type PredictionHistory,
  type InsertPredictionHistory,
  chatMessages,
  type ChatMessage,
  type InsertChatMessage,
  otpCodes,
  type OtpCode,
  type InsertOtpCode,
} from "@shared/schema";
import { eq, and, gte } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByMobile(mobile: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // OTP operations
  createOtpCode(otp: InsertOtpCode): Promise<OtpCode>;
  getValidOtpCode(mobile: string, code: string): Promise<OtpCode | undefined>;

  // Farmer Contact operations
  createFarmerContact(contact: InsertFarmerContact): Promise<FarmerContact>;
  getAllFarmerContacts(): Promise<FarmerContact[]>;
  getFarmerContactsByUserId(userId: string): Promise<FarmerContact[]>;

  // Dhalari Post operations
  createDhalariPost(post: InsertDhalariPost): Promise<DhalariPost>;
  getAllDhalariPosts(): Promise<DhalariPost[]>;
  getDhalariPostsByUserId(userId: string): Promise<DhalariPost[]>;

  // Prediction History operations
  createPredictionHistory(prediction: InsertPredictionHistory): Promise<PredictionHistory>;
  getPredictionHistoryByUserId(userId: string): Promise<PredictionHistory[]>;

  // Chat Message operations
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessagesByUserId(userId: string): Promise<ChatMessage[]>;
}

export class DbStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByMobile(mobile: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.mobile, mobile));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // OTP operations
  async createOtpCode(insertOtp: InsertOtpCode): Promise<OtpCode> {
    const [otp] = await db.insert(otpCodes).values(insertOtp).returning();
    return otp;
  }

  async getValidOtpCode(mobile: string, code: string): Promise<OtpCode | undefined> {
    const [otp] = await db
      .select()
      .from(otpCodes)
      .where(
        and(
          eq(otpCodes.mobile, mobile),
          eq(otpCodes.code, code),
          gte(otpCodes.expiresAt, new Date())
        )
      )
      .orderBy(otpCodes.createdAt);
    return otp;
  }

  // Farmer Contact operations
  async createFarmerContact(insertContact: InsertFarmerContact): Promise<FarmerContact> {
    const [contact] = await db.insert(farmerContacts).values(insertContact).returning();
    return contact;
  }

  async getAllFarmerContacts(): Promise<FarmerContact[]> {
    return await db.select().from(farmerContacts).orderBy(farmerContacts.createdAt);
  }

  async getFarmerContactsByUserId(userId: string): Promise<FarmerContact[]> {
    return await db
      .select()
      .from(farmerContacts)
      .where(eq(farmerContacts.userId, userId))
      .orderBy(farmerContacts.createdAt);
  }

  // Dhalari Post operations
  async createDhalariPost(insertPost: InsertDhalariPost): Promise<DhalariPost> {
    const [post] = await db.insert(dhalariPosts).values(insertPost).returning();
    return post;
  }

  async getAllDhalariPosts(): Promise<DhalariPost[]> {
    return await db.select().from(dhalariPosts).orderBy(dhalariPosts.createdAt);
  }

  async getDhalariPostsByUserId(userId: string): Promise<DhalariPost[]> {
    return await db
      .select()
      .from(dhalariPosts)
      .where(eq(dhalariPosts.userId, userId))
      .orderBy(dhalariPosts.createdAt);
  }

  // Prediction History operations
  async createPredictionHistory(insertPrediction: InsertPredictionHistory): Promise<PredictionHistory> {
    const [prediction] = await db.insert(predictionHistory).values(insertPrediction).returning();
    return prediction;
  }

  async getPredictionHistoryByUserId(userId: string): Promise<PredictionHistory[]> {
    return await db
      .select()
      .from(predictionHistory)
      .where(eq(predictionHistory.userId, userId))
      .orderBy(predictionHistory.createdAt);
  }

  // Chat Message operations
  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const [message] = await db.insert(chatMessages).values(insertMessage).returning();
    return message;
  }

  async getChatMessagesByUserId(userId: string): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.userId, userId))
      .orderBy(chatMessages.createdAt);
  }
}

export const storage = new DbStorage();
