export type OmniQDomain =
  | "Science"
  | "Finance"
  | "Legal"
  | "Health"
  | "Tech"
  | "Creative"
  | "History"
  | "General";

export type OmniQApiMessage = {
  role: "user" | "model";
  parts: [{ text: string }];
};

export type OmniQMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  domain?: OmniQDomain;
  followUps?: string[];
};

export type GrowthPlatform = "Instagram" | "YouTube" | "LinkedIn" | "WhatsApp" | "All";

export type GrowthInput = {
  niche: string;
  city: string;
  goals: string[];
  year: number;
  platform: GrowthPlatform;
};

export type GrowthOutput = {
  reelIdeas: Array<{
    title: string;
    hook: string;
    visual: string;
    caption: string;
  }>;
  ctas: string[];
  roadmap: Array<{
    week: number;
    title: string;
    actions: string[];
  }>;
  marketThesis: string;
  trendInsights: string[];
};
