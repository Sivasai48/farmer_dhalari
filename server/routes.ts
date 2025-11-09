import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import session from "express-session";
import { insertFarmerContactSchema, insertDhalariPostSchema, insertChatMessageSchema, insertPredictionHistorySchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

// Session user type
declare module "express-session" {
  interface SessionData {
    userId?: string;
    userRole?: "farmer" | "dhalari";
  }
}

// Auth middleware
function requireAuth(req: any, res: any, next: any) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

function requireRole(role: "farmer" | "dhalari") {
  return (req: any, res: any, next: any) => {
    if (req.session.userRole !== role) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "farmer-dhalari-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      },
    })
  );

  // Authentication Routes
  
  // Send OTP for farmer login
  app.post("/api/auth/farmer/send-otp", async (req, res) => {
    try {
      const { mobile } = req.body;
      if (!mobile) {
        return res.status(400).json({ error: "Mobile number is required" });
      }

      // Generate 6-digit OTP
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      await storage.createOtpCode({ mobile, code, expiresAt });

      // In production, send SMS here via Twilio/etc
      // For development, return the OTP
      res.json({ success: true, otp: code });
    } catch (error) {
      console.error("Error sending OTP:", error);
      res.status(500).json({ error: "Failed to send OTP" });
    }
  });

  // Verify OTP and login farmer
  app.post("/api/auth/farmer/verify-otp", async (req, res) => {
    try {
      const { mobile, otp } = req.body;
      if (!mobile || !otp) {
        return res.status(400).json({ error: "Mobile and OTP are required" });
      }

      const validOtp = await storage.getValidOtpCode(mobile, otp);
      if (!validOtp) {
        return res.status(401).json({ error: "Invalid or expired OTP" });
      }

      // Find or create user
      let user = await storage.getUserByMobile(mobile);
      if (!user) {
        user = await storage.createUser({ role: "farmer", mobile });
      }

      // Set session
      req.session.userId = user.id;
      req.session.userRole = "farmer";

      res.json({ success: true, user });
    } catch (error) {
      console.error("Error verifying OTP:", error);
      res.status(500).json({ error: "Failed to verify OTP" });
    }
  });

  // Google OAuth login for dhalari (placeholder)
  app.post("/api/auth/dhalari/google-login", async (req, res) => {
    try {
      // TODO: Implement Google OAuth
      // For now, create a mock dhalari user for development
      const { email, name } = req.body;
      
      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }

      let user = await storage.getUserByEmail(email);
      if (!user) {
        user = await storage.createUser({ role: "dhalari", email, name });
      }

      req.session.userId = user.id;
      req.session.userRole = "dhalari";

      res.json({ success: true, user });
    } catch (error) {
      console.error("Error with Google login:", error);
      res.status(500).json({ error: "Failed to login" });
    }
  });

  // Logout
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.json({ success: true });
    });
  });

  // Get current user
  app.get("/api/auth/me", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  // Farmer Routes

  // Submit farmer contact
  app.post("/api/farmer/contacts", requireAuth, requireRole("farmer"), async (req, res) => {
    try {
      const validation = insertFarmerContactSchema.safeParse({
        ...req.body,
        userId: req.session.userId,
      });

      if (!validation.success) {
        const error = fromZodError(validation.error);
        return res.status(400).json({ error: error.message });
      }

      const contact = await storage.createFarmerContact(validation.data);
      res.json(contact);
    } catch (error) {
      console.error("Error creating farmer contact:", error);
      res.status(500).json({ error: "Failed to create contact" });
    }
  });

  // Get all dhalari posts (for farmers to view)
  app.get("/api/farmer/dhalaris", requireAuth, requireRole("farmer"), async (req, res) => {
    try {
      const posts = await storage.getAllDhalariPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching dhalari posts:", error);
      res.status(500).json({ error: "Failed to fetch dhalari posts" });
    }
  });

  // Create crop prediction and save to history
  app.post("/api/farmer/predict-crop", requireAuth, requireRole("farmer"), async (req, res) => {
    try {
      const { cropName, month, soilType, irrigation, area } = req.body;

      // Mock prediction logic
      const result = {
        crop: cropName,
        month: month,
        predictedYield: `${(Math.random() * 5 + 3).toFixed(1)} tons/hectare`,
        riskLevel: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        practices: [
          'Use organic fertilizers 2 weeks before sowing',
          'Maintain soil moisture at 60-70% during flowering stage',
          'Apply pesticides only if pest count exceeds threshold',
          'Harvest during dry weather conditions for better quality'
        ]
      };

      // Save to history
      await storage.createPredictionHistory({
        userId: req.session.userId!,
        type: "crop",
        input: { cropName, month, soilType, irrigation, area },
        result,
      });

      res.json(result);
    } catch (error) {
      console.error("Error predicting crop:", error);
      res.status(500).json({ error: "Failed to predict crop" });
    }
  });

  // Create price prediction and save to history
  app.post("/api/farmer/predict-price", requireAuth, requireRole("farmer"), async (req, res) => {
    try {
      const { cropName, weight, month, district, grade, isOrganic } = req.body;

      // Mock price calculation
      const basePrice = Math.random() * 20 + 15;
      const organicMultiplier = isOrganic ? 1.3 : 1;
      const pricePerKg = basePrice * organicMultiplier;

      const result = {
        crop: cropName,
        weight: parseFloat(weight),
        pricePerKg: pricePerKg,
        totalAmount: pricePerKg * parseFloat(weight),
        priceRange: {
          min: pricePerKg * 0.85,
          max: pricePerKg * 1.15
        }
      };

      // Save to history
      await storage.createPredictionHistory({
        userId: req.session.userId!,
        type: "price",
        input: { cropName, weight, month, district, grade, isOrganic },
        result,
      });

      res.json(result);
    } catch (error) {
      console.error("Error predicting price:", error);
      res.status(500).json({ error: "Failed to predict price" });
    }
  });

  // Dhalari Routes

  // Create dhalari post
  app.post("/api/dhalari/posts", requireAuth, requireRole("dhalari"), async (req, res) => {
    try {
      const validation = insertDhalariPostSchema.safeParse({
        ...req.body,
        userId: req.session.userId,
        accepting: req.body.accepting === "yes",
      });

      if (!validation.success) {
        const error = fromZodError(validation.error);
        return res.status(400).json({ error: error.message });
      }

      const post = await storage.createDhalariPost(validation.data);
      res.json(post);
    } catch (error) {
      console.error("Error creating dhalari post:", error);
      res.status(500).json({ error: "Failed to create post" });
    }
  });

  // Get all farmer contacts (for dhalaris to view)
  app.get("/api/dhalari/farmers", requireAuth, requireRole("dhalari"), async (req, res) => {
    try {
      const contacts = await storage.getAllFarmerContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching farmer contacts:", error);
      res.status(500).json({ error: "Failed to fetch farmer contacts" });
    }
  });

  // Chat Routes (for both farmers and dhalaris)

  // Send chat message
  app.post("/api/chat/messages", requireAuth, async (req, res) => {
    try {
      const validation = insertChatMessageSchema.safeParse({
        ...req.body,
        userId: req.session.userId,
      });

      if (!validation.success) {
        const error = fromZodError(validation.error);
        return res.status(400).json({ error: error.message });
      }

      const message = await storage.createChatMessage(validation.data);

      // Generate bot response for user messages
      if (message.sender === "user") {
        const botResponse = getBotResponse(message.message);
        const botMessage = await storage.createChatMessage({
          userId: req.session.userId!,
          sender: "bot",
          message: botResponse,
        });
        
        res.json({ userMessage: message, botMessage });
      } else {
        res.json({ userMessage: message });
      }
    } catch (error) {
      console.error("Error creating chat message:", error);
      res.status(500).json({ error: "Failed to create message" });
    }
  });

  // Get chat history
  app.get("/api/chat/messages", requireAuth, async (req, res) => {
    try {
      const messages = await storage.getChatMessagesByUserId(req.session.userId!);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching chat messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // Get prediction history
  app.get("/api/predictions/history", requireAuth, requireRole("farmer"), async (req, res) => {
    try {
      const history = await storage.getPredictionHistoryByUserId(req.session.userId!);
      res.json(history);
    } catch (error) {
      console.error("Error fetching prediction history:", error);
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Simple rule-based chatbot
function getBotResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    return "Crop prices vary based on quality, season, and market demand. For the most accurate pricing, I recommend using our Price Prediction tool. Would you like me to guide you through it?";
  } else if (lowerMessage.includes('crop') || lowerMessage.includes('plant')) {
    return "I can help with crop recommendations! For personalized predictions based on your soil type, area, and season, try our Crop Prediction feature. What specific crop are you interested in?";
  } else if (lowerMessage.includes('dhalari') || lowerMessage.includes('broker')) {
    return "Looking to connect with brokers? Check out the Dhalari Info section where you can find verified brokers in your area, their rates, and contact information.";
  } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
    return "I'm here to help! You can ask me about:\n• Crop predictions and recommendations\n• Market prices and trends\n• Finding brokers (Dhalaris)\n• Farming best practices\n• How to use this platform\n\nWhat would you like to know?";
  } else if (lowerMessage.includes('weather') || lowerMessage.includes('rain')) {
    return "Weather is crucial for farming! While I don't have real-time weather data yet, I recommend checking your local weather forecast and planning your farming activities accordingly. Good soil moisture is key during planting season.";
  } else {
    return "Thank you for your question! I'm still learning. For specific queries, you might want to explore our Crop Prediction, Price Prediction, or Dhalari Info sections. Is there anything specific I can help you with?";
  }
}
