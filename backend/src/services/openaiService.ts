import OpenAI from 'openai';
import { ResumeAnalysis, GrammarError, SkillMatch } from '../types';

export class OpenAIService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || '',
    });
  }

  async analyzeResume(content: string): Promise<ResumeAnalysis> {
    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional resume analyzer. Analyze resume and provide detailed feedback in JSON format.'
          },
          {
            role: 'user',
            content: `Analyze this resume and provide detailed feedback in JSON format:
            
            Resume Content:
            ${content}
            
            Please analyze and return a JSON object with the following structure:
            {
              "score": <number from 0-100>,
              "suggestions": ["<improvement suggestion 1>", "<improvement suggestion 2>", ...],
              "grammarErrors": [
                {
                  "line": <line number>,
                  "text": "<original text>",
                  "correction": "<corrected text>",
                  "type": "<grammar|spelling|punctuation>"
                }
              ],
              "skillMatches": [
                {
                  "skill": "<skill name>",
                  "match": <boolean>,
                  "relevance": <number from 0-1>
                }
              ],
              "improvements": ["<specific improvement 1>", "<specific improvement 2>", ...]
            }
            
            Focus on:
            1. Grammar and spelling errors
            2. Content clarity and impact
            3. Skill relevance and presentation
            4. Overall structure and formatting
            5. Action verbs and achievements
            6. Education and certifications
            7. Relevant tools and technologies`
          }
        ],
        temperature: 0.7,
        max_tokens: 1500,
      });

      const responseContent = response.choices[0]?.message?.content;
      if (!responseContent) {
        throw new Error('No response from OpenAI');
      }

      // Parse JSON response
      try {
        const analysis = JSON.parse(responseContent);
        return analysis as ResumeAnalysis;
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.error('Response text:', responseContent);
        // Return fallback analysis if JSON parsing fails
        return {
          score: 75,
          suggestions: ['Resume uploaded successfully. Manual review recommended.'],
          grammarErrors: [],
          skillMatches: [],
          improvements: ['Consider adding more quantifiable achievements.']
        };
      }
    } catch (error: any) {
      console.error('OpenAI analysis error:', error);
      
      // Handle quota exceeded error
      if (error.message?.includes('quota') || error.message?.includes('429') || error.message?.includes('insufficient_quota')) {
        return {
          score: 75,
          suggestions: ['API quota exceeded. Please try again later or upgrade your plan.', 'Resume uploaded successfully. Manual review recommended.'],
          grammarErrors: [],
          skillMatches: [],
          improvements: ['Consider adding more quantifiable achievements.']
        };
      }
      
      // Return default analysis if AI fails
      return {
        score: 75,
        suggestions: ['Resume uploaded successfully. Manual review recommended.'],
        grammarErrors: [],
        skillMatches: [],
        improvements: ['Consider adding more quantifiable achievements.']
      };
    }
  }

  async generateMockInterview(jobTitle: string, experience: string): Promise<any> {
    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert interviewer generating mock interview questions.'
          },
          {
            role: 'user',
            content: `Generate 5 interview questions for a ${jobTitle} position with ${experience} experience. Return as JSON array.`
          }
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      const responseContent = response.choices[0]?.message?.content;
      return responseContent ? JSON.parse(responseContent) : [];
    } catch (error) {
      console.error('Mock interview generation error:', error);
      return [];
    }
  }

  async chatWithAI(message: string, resumeContext?: string): Promise<string> {
    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: resumeContext 
              ? `You are a resume assistant. Help the user with their resume. Resume context: ${resumeContext}`
              : 'You are a helpful resume assistant.'
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      return response.choices[0]?.message?.content || 'Sorry, I could not process your request.';
    } catch (error) {
      console.error('Chat error:', error);
      return 'Sorry, I encountered an error. Please try again.';
    }
  }
}
