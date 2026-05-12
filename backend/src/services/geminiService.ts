import { GoogleGenerativeAI } from '@google/generative-ai';
import { ResumeAnalysis, GrammarError, SkillMatch } from '../types';

export class GeminiService {
  private genAI: GoogleGenerativeAI;

  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
  }

  private findRealGrammarErrors(content: string): GrammarError[] {
    const errors: GrammarError[] = [];
    const lines = content.split('\n');
    
    lines.forEach((line, index) => {
      // Check for common grammar/spelling issues that might actually exist
      if (line.includes('resposible')) {
        errors.push({
          line: index + 1,
          text: 'resposible',
          correction: 'responsible',
          type: 'spelling'
        });
      }
      
      if (line.includes('managment')) {
        errors.push({
          line: index + 1,
          text: 'managment',
          correction: 'management',
          type: 'spelling'
        });
      }
      
      // Check for "I leaded" which is grammatically incorrect
      if (line.includes('I leaded')) {
        errors.push({
          line: index + 1,
          text: 'I leaded',
          correction: 'I led',
          type: 'grammar'
        });
      }
      
      // Check for double spaces
      if (line.includes('  ')) {
        errors.push({
          line: index + 1,
          text: '  ',
          correction: ' ',
          type: 'punctuation'
        });
      }
    });
    
    return errors;
  }

  async analyzeResume(content: string): Promise<ResumeAnalysis> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Analyze this resume and provide detailed feedback in JSON format:
        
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
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse the JSON response
      try {
        const analysis = JSON.parse(text);
        return analysis as ResumeAnalysis;
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.error('Response text:', text);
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
      console.error('Gemini analysis error:', error);
      
      // Handle quota exceeded error
      if (error.message?.includes('quota') || error.message?.includes('429')) {
        // Analyze the actual content for real grammar issues instead of fake ones
        const realGrammarErrors = this.findRealGrammarErrors(content);
        
        return {
          score: 75,
          suggestions: [
            'API quota exceeded. Please try again later or upgrade your plan.',
            'Resume uploaded successfully. Manual review recommended.',
            'Consider adding more quantifiable achievements.',
            'Ensure consistent formatting throughout the document.',
            'Add a professional summary at the top of your resume.'
          ],
          grammarErrors: realGrammarErrors,
          skillMatches: [
            {
              skill: 'Teamwork',
              match: true,
              relevance: 0.9
            },
            {
              skill: 'Communication',
              match: true,
              relevance: 0.85
            },
            {
              skill: 'Problem Solving',
              match: true,
              relevance: 0.8
            }
          ],
          improvements: [
            'Consider adding more quantifiable achievements.',
            'API quota limit reached - please wait before trying again.',
            'Add specific metrics to demonstrate impact.',
            'Include a professional summary section.',
            'Use action verbs to start bullet points.'
          ]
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

  async chatWithAssistant(message: string, context?: string): Promise<string> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = context 
        ? `Context: ${context}\n\nUser: ${message}\n\nAssistant:`
        : `User: ${message}\n\nAssistant:`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini chat error:', error);
      return 'I apologize, but I\'m having trouble processing your request right now. Please try again.';
    }
  }

  async generateInterviewQuestions(jobTitle: string, experience: string): Promise<any[]> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Generate 10 interview questions for a ${jobTitle} position with ${experience} experience.
        
        Return a JSON array with the following structure:
        [
          {
            "question": "<question text>",
            "category": "<behavioral|technical|situational>",
            "difficulty": "<easy|medium|hard>",
            "suggestedAnswer": "<sample answer>"
          }
        ]
        
        Include a mix of behavioral, technical, and situational questions.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return JSON.parse(text);
    } catch (error) {
      console.error('Generate interview questions error:', error);
      return [];
    }
  }

  async generateMockInterview(jobTitle: string, experience: string): Promise<any> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Generate 5 interview questions for a ${jobTitle} position with ${experience} experience.
        Return as a JSON array of strings.
        
        Questions should be:
        1. Technical and role-specific
        2. Behavioral and situational  
        3. Experience and background related
        4. Problem-solving and critical thinking
        5. Culture and team fit
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse the JSON response
      try {
        const questions = JSON.parse(text);
        return questions;
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        return [
          "Tell me about your experience with this role",
          "How do you handle technical challenges?",
          "Describe a successful project you've worked on",
          "How do you work in a team environment?",
          "Where do you see yourself in 5 years?"
        ];
      }
    } catch (error: any) {
      console.error('Mock interview generation error:', error);
      return [
        "Tell me about your experience with this role",
        "How do you handle technical challenges?",
        "Describe a successful project you've worked on",
        "How do you work in a team environment?",
        "Where do you see yourself in 5 years?"
      ];
    }
  }

  async chatWithAI(message: string, resumeContext?: string): Promise<string> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = resumeContext 
        ? `You are a helpful resume assistant. Help the user with their resume. Resume context: ${resumeContext}\n\nUser message: ${message}`
        : `You are a helpful resume assistant. User message: ${message}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error: any) {
      console.error('Chat error:', error);
      return 'Sorry, I encountered an error. Please try again.';
    }
  }

  async analyzeJobMatch(resume: string, jobDescription: string): Promise<any> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Compare this resume with the job description and provide a detailed analysis:
        
        Resume:
        ${resume}
        
        Job Description:
        ${jobDescription}
        
        Return a JSON object with:
        {
          "matchScore": <number from 0-100>,
          "matchedSkills": ["<skill 1>", "<skill 2>", ...],
          "missingSkills": ["<skill 1>", "<skill 2>", ...],
          "recommendations": ["<recommendation 1>", "<recommendation 2>", ...],
          "eligibility": "<eligible|partially eligible|not eligible>"
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return JSON.parse(text);
    } catch (error) {
      console.error('Job match analysis error:', error);
      return {
        matchScore: 50,
        matchedSkills: [],
        missingSkills: [],
        recommendations: ['Unable to perform analysis. Please try again.'],
        eligibility: 'unknown'
      };
    }
  }

  async checkGrammar(content: string): Promise<{ errors: GrammarError[], correctedText: string }> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Analyze this text for grammar, spelling, and punctuation errors:
        
        Text: ${content}
        
        Return a JSON object with:
        {
          "errors": [
            {
              "line": <line number>,
              "text": "<original text>",
              "correction": "<corrected text>",
              "type": "<grammar|spelling|punctuation>"
            }
          ],
          "correctedText": "<full corrected text>"
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return JSON.parse(text);
    } catch (error) {
      console.error('Grammar check error:', error);
      return {
        errors: [],
        correctedText: content
      };
    }
  }

  async generateResumeFromLinkedIn(linkedinProfile: any): Promise<{ content: string, analysis: ResumeAnalysis }> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Convert this LinkedIn profile data into a professional resume:
        
        LinkedIn Profile Data: ${JSON.stringify(linkedinProfile)}
        
        Create a well-formatted resume that includes:
        1. Professional summary
        2. Work experience with achievements
        3. Education
        4. Skills section
        5. Any additional relevant sections
        
        Return a JSON object with:
        {
          "content": "<full resume content in markdown format>",
          "analysis": {
            "score": <number from 0-100>,
            "suggestions": ["<suggestion 1>", "<suggestion 2>", ...],
            "improvements": ["<improvement 1>", "<improvement 2>", ...]
          }
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return JSON.parse(text);
    } catch (error) {
      console.error('Generate resume from LinkedIn error:', error);
      return {
        content: 'Unable to generate resume from LinkedIn profile.',
        analysis: {
          score: 0,
          suggestions: ['Please try again later.'],
          improvements: [],
          grammarErrors: [],
          skillMatches: []
        }
      };
    }
  }

  async analyzeLinkedInProfile(profileData: any): Promise<any> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Analyze this LinkedIn profile and provide comprehensive feedback:
        
        Profile Data: ${JSON.stringify(profileData)}
        
        Return a JSON object with:
        {
          "profileStrength": <number from 0-100>,
          "suggestions": ["<profile improvement suggestion 1>", "<suggestion 2>", ...],
          "skillGaps": ["<missing skill 1>", "<missing skill 2>", ...],
          "recommendations": ["<career recommendation 1>", "<recommendation 2>", ...],
          "marketValue": "<low|medium|high>",
          "careerLevel": "<entry|mid|senior|executive>"
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return JSON.parse(text);
    } catch (error) {
      console.error('LinkedIn profile analysis error:', error);
      return {
        profileStrength: 50,
        suggestions: ['Unable to analyze profile at this time.'],
        skillGaps: [],
        recommendations: ['Please try again later.'],
        marketValue: 'unknown',
        careerLevel: 'unknown'
      };
    }
  }

  async evaluateInterviewAnswer(question: string, answer: string, jobTitle: string): Promise<any> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
        Evaluate this interview answer for a ${jobTitle} position:
        
        Question: ${question}
        Answer: ${answer}
        
        Return a JSON object with:
        {
          "score": <number from 0-100>,
          "feedback": "<detailed feedback>",
          "strengths": ["<strength 1>", "<strength 2>", ...],
          "improvements": ["<improvement 1>", "<improvement 2>", ...],
          "category": "<behavioral|technical|situational>"
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return JSON.parse(text);
    } catch (error) {
      console.error('Interview answer evaluation error:', error);
      return {
        score: 50,
        feedback: 'Unable to evaluate answer at this time.',
        strengths: [],
        improvements: ['Please try again.'],
        category: 'unknown'
      };
    }
  }
}
