export interface Idea {
  id: string
  title: string
  description: string
  niche: string | null
  angle: string | null
  targetAudience: string | null
  status: "draft" | "refining" | "refined" | "approved" | "converted"
  source: "manual" | "trend" | "scraped"
  tags: string[]
  parentId: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface ScriptSection {
  heading: string
  content: string
  duration_seconds: number
}

export interface Script {
  id: string
  title: string
  content: ScriptSection[]
  structure: { intro: string; development: string; conclusion: string } | null
  tone: string | null
  wordCount: number | null
  status: "draft" | "completed"
  version: number
  ideaId: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface Slide {
  slide: number
  title: string
  content: string
  visualHint?: string
}

export interface CarouselPost {
  id: string
  slides: Slide[]
  templateId: string | null
  designConfig: Record<string, unknown>
  exportUrl: string | null
  status: "draft" | "completed"
  scriptId: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface TranscriptSegment {
  start: number
  end: number
  text: string
}

export interface Transcription {
  id: string
  videoUrl: string
  transcript: TranscriptSegment[]
  summary: string | null
  seoKeywords: string[]
  suggestedTitle: string | null
  durationSeconds: number | null
  status: "processing" | "completed" | "failed"
  userId: string
  createdAt: Date
}

export interface PublishedPost {
  id: string
  sourceId: string
  sourceType: "script" | "carousel" | "video"
  socialPlatform: "linkedin" | "instagram" | "youtube" | "tiktok"
  postUrl: string | null
  scheduledAt: string | null
  publishedAt: string | null
  performance: Record<string, unknown>
  status: "draft" | "scheduled" | "published" | "failed"
  userId: string
  createdAt: Date
}

export interface Trend {
  id: string
  source: string
  keyword: string
  volume: number | null
  sentiment: string | null
  relatedTopics: string[]
  collectedAt: Date
}
