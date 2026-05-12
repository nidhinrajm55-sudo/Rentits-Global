import { ObjectId } from 'mongodb';

export interface User {
  _id?: ObjectId;
  email: string;
  password: string;
  name: string;
  linkedInProfile?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Resume {
  _id?: ObjectId;
  userId: ObjectId;
  title: string;
  content: string;
  fileUrl?: string;
  analysis?: ResumeAnalysis;
  template?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ResumeAnalysis {
  score: number;
  suggestions: string[];
  grammarErrors: GrammarError[];
  skillMatches: SkillMatch[];
  improvements: string[];
}

export interface GrammarError {
  line: number;
  text: string;
  correction: string;
  type: 'grammar' | 'spelling' | 'punctuation';
}

export interface SkillMatch {
  skill: string;
  match: boolean;
  relevance: number;
}

export interface JobPosting {
  _id?: ObjectId;
  title: string;
  company: string;
  description: string;
  requirements: string[];
  skills: string[];
  postedDate: Date;
}

export interface InterviewQuestion {
  _id?: ObjectId;
  question: string;
  category: 'behavioral' | 'technical' | 'situational';
  difficulty: 'easy' | 'medium' | 'hard';
  suggestedAnswer?: string;
}

export interface MockInterview {
  _id?: ObjectId;
  userId: ObjectId;
  jobTitle: string;
  questions: InterviewQuestion[];
  responses: InterviewResponse[];
  score?: number;
  feedback?: string;
  createdAt: Date;
}

export interface InterviewResponse {
  questionId: string;
  answer: string;
  score?: number;
  feedback?: string;
}

export interface ChatMessage {
  _id?: ObjectId;
  userId: ObjectId;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AIService {
  analyzeResume(content: string): Promise<ResumeAnalysis>;
  generateMockInterview(jobTitle: string, experience: string): Promise<any>;
  chatWithAI(message: string, resumeContext?: string): Promise<string>;
  getActiveProvider(): string;
  testBothAPIs(): Promise<{ gemini: boolean; openai: boolean }>;
}

export interface LinkedInProfile {
  _id?: ObjectId;
  userId: ObjectId;
  profileId: string;
  firstName: string;
  lastName: string;
  headline: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  profileUrl: string;
  createdAt: Date;
}

export interface Experience {
  title: string;
  company: string;
  startDate: Date;
  endDate?: Date;
  description: string;
}

export interface Education {
  school: string;
  degree: string;
  field: string;
  startDate: Date;
  endDate?: Date;
}
