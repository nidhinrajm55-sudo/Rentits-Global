import { ResumeAnalysis, GrammarError, SkillMatch } from '../types';
import { GeminiService } from './geminiService';
import { OpenAIService } from './openaiService';

export class AIService {
  private geminiService: GeminiService;
  private openaiService: OpenAIService;
  private _useOpenAI: boolean;

  constructor() {
    this.geminiService = new GeminiService();
    this.openaiService = new OpenAIService();
    // Use OpenAI if key is available, otherwise fallback to Gemini
    this._useOpenAI = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith('sk-'));
  }

  get useOpenAI(): boolean {
    return this._useOpenAI;
  }

  async analyzeResume(content: string): Promise<ResumeAnalysis> {
    try {
      if (this._useOpenAI) {
        console.log('Using OpenAI for resume analysis...');
        return await this.openaiService.analyzeResume(content);
      } else {
        console.log('Using Gemini for resume analysis...');
        return await this.geminiService.analyzeResume(content);
      }
    } catch (error) {
      console.error('AI analysis error:', error);
      
      // Try fallback service if primary fails
      if (this._useOpenAI) {
        console.log('OpenAI failed, trying Gemini as fallback...');
        try {
          return await this.geminiService.analyzeResume(content);
        } catch (fallbackError) {
          console.error('Gemini fallback also failed:', fallbackError);
        }
      } else {
        console.log('Gemini failed, trying OpenAI as fallback...');
        try {
          return await this.openaiService.analyzeResume(content);
        } catch (fallbackError) {
          console.error('OpenAI fallback also failed:', fallbackError);
        }
      }

      // Return safe default if both fail
      return {
        score: 75,
        suggestions: ['Both AI services failed. Please try again later.', 'Resume uploaded successfully. Manual review recommended.'],
        grammarErrors: [],
        skillMatches: [],
        improvements: ['Consider adding more quantifiable achievements.']
      };
    }
  }

  async generateMockInterview(jobTitle: string, experience: string): Promise<any> {
    try {
      if (this.useOpenAI) {
        console.log('Using OpenAI for mock interview...');
        return await this.openaiService.generateMockInterview(jobTitle, experience);
      } else {
        console.log('Using Gemini for mock interview...');
        return await this.geminiService.generateMockInterview(jobTitle, experience);
      }
    } catch (error) {
      console.error('Mock interview generation error:', error);
      return [];
    }
  }

  async chatWithAI(message: string, resumeContext?: string): Promise<string> {
    try {
      if (this.useOpenAI) {
        console.log('Using OpenAI for chat...');
        return await this.openaiService.chatWithAI(message, resumeContext);
      } else {
        console.log('Using Gemini for chat...');
        return await this.geminiService.chatWithAI(message, resumeContext);
      }
    } catch (error) {
      console.error('Chat error:', error);
      return 'Sorry, I encountered an error. Please try again.';
    }
  }

  getActiveProvider(): string {
    return this.useOpenAI ? 'OpenAI (GPT-3.5-turbo)' : 'Google Gemini (gemini-2.0-flash)';
  }

  async testBothAPIs(): Promise<{ gemini: boolean; openai: boolean }> {
    const results = { gemini: false, openai: false };
    
    // Test Gemini
    try {
      await this.geminiService.analyzeResume('Test content');
      results.gemini = true;
    } catch (error) {
      console.log('Gemini test failed:', (error as any)?.message || String(error));
    }
    
    // Test OpenAI
    try {
      await this.openaiService.analyzeResume('Test content');
      results.openai = true;
    } catch (error) {
      console.log('OpenAI test failed:', (error as any)?.message || String(error));
    }
    
    return results;
  }
}
