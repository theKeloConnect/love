import { z } from "zod";

export const insertUserSchema = z.object({
  username: z.string().min(1).max(50),
  email: z.string().email(),
  bio: z.string().max(500).optional(),
  profilePhoto: z.string().url().optional(),
});

export const userSchema = insertUserSchema.extend({
  id: z.string(),
  createdAt: z.string(),
});

export const insertPostSchema = z.object({
  content: z.string().min(1).max(1000),
  imageUrl: z.string().url().optional(),
  userId: z.string(),
  username: z.string(),
});

export const postSchema = insertPostSchema.extend({
  id: z.string(),
  timestamp: z.string(),
  likes: z.array(z.string()).default([]),
  comments: z.array(z.object({
    id: z.string(),
    userId: z.string(),
    username: z.string(),
    content: z.string(),
    timestamp: z.string(),
  })).default([]),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = z.infer<typeof userSchema>;
export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = z.infer<typeof postSchema>;
