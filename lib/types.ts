export interface ScoreBreakdown {
  keyword_match: number;
  formatting: number;
  quantifiable_achievements: number;
  relevance: number;
}

export interface UnnecessaryContent {
  item: string;
  reason: string;
}

export interface MissingSkill {
  skill: string;
  priority: "high" | "medium" | "low";
  reason: string;
}

export interface Improvement {
  type: "remove" | "rewrite" | "add";
  original?: string;
  suggestion: string;
  impact: "high" | "medium" | "low";
}

export interface RewrittenBulletPoint {
  original: string;
  rewritten: string;
  improvement_reason: string;
}

export interface AnalysisResult {
  ats_score: number;
  skill_match_percentage: string;
  score_breakdown: ScoreBreakdown;
  unnecessary_content: UnnecessaryContent[];
  missing_skills: MissingSkill[];
  improvements: Improvement[];
  rewritten_bullet_points: RewrittenBulletPoint[];
  overall_feedback: string;
}

export interface AnalysisResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
  metadata?: {
    jobRole: string;
    companyName: string;
    fileName: string;
    extractionMethod: string;
    processingTime: number;
  };
}
