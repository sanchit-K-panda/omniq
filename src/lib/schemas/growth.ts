import { z } from "zod";

export const growthGoals = [
  "More Followers",
  "Brand Awareness",
  "Increase Sales",
  "Website Traffic",
  "Lead Generation",
  "Viral Content",
] as const;

export const growthPlatforms = [
  "Instagram",
  "YouTube",
  "LinkedIn",
  "WhatsApp",
  "All",
] as const;

export const growthInputSchema = z.object({
  niche: z.string().min(2, "Please add your niche."),
  city: z.string().min(2, "Please add your market/city."),
  goals: z.array(z.enum(growthGoals)).min(1, "Select at least one growth goal."),
  year: z.number().int("Year must be a whole number.").min(2024).max(2035),
  platform: z.enum(growthPlatforms),
});

export type GrowthInputSchema = z.infer<typeof growthInputSchema>;
