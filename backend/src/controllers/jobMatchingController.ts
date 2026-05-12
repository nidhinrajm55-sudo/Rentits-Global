import { Request, Response } from 'express';
import { getDB } from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { GeminiService } from '../services/geminiService';

export class JobMatchingController {
  private geminiService = new GeminiService();

  async analyzeSkills(req: AuthRequest, res: Response) {
    try {
      const { resumeContent, jobDescription } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!resumeContent || !jobDescription) {
        return res.status(400).json({ error: 'Resume content and job description are required' });
      }

      // Analyze job match using Gemini
      const analysis = await this.geminiService.analyzeJobMatch(resumeContent, jobDescription);

      res.json({
        analysis,
        recommendations: [
          "Focus on highlighting matched skills in your resume",
          "Consider developing missing skills",
          "Tailor your resume to match job requirements"
        ]
      });
    } catch (error) {
      console.error('Analyze skills error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getJobRecommendations(req: AuthRequest, res: Response) {
    try {
      const { skills, experience, preferences } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      // Mock job recommendations
      const recommendations = [
        {
          title: "Senior Software Engineer",
          company: "Tech Corp",
          location: "San Francisco, CA",
          salary: "$120,000 - $180,000",
          matchScore: 85,
          skills: ["JavaScript", "React", "Node.js", "MongoDB"],
          description: "Looking for experienced software engineer with full-stack development experience."
        },
        {
          title: "Full Stack Developer",
          company: "StartupXYZ",
          location: "Remote",
          salary: "$90,000 - $130,000",
          matchScore: 78,
          skills: ["React", "Python", "AWS", "PostgreSQL"],
          description: "Join our growing team and help build innovative solutions."
        },
        {
          title: "Frontend Developer",
          company: "Design Studio",
          location: "New York, NY",
          salary: "$80,000 - $120,000",
          matchScore: 72,
          skills: ["React", "TypeScript", "CSS", "UI/UX"],
          description: "Creative frontend developer needed for exciting projects."
        }
      ];

      res.json({ recommendations });
    } catch (error) {
      console.error('Get job recommendations error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async checkEligibility(req: AuthRequest, res: Response) {
    try {
      const { resumeContent, jobRequirements } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!resumeContent || !jobRequirements) {
        return res.status(400).json({ error: 'Resume content and job requirements are required' });
      }

      // Check eligibility using Gemini
      const analysis = await this.geminiService.analyzeJobMatch(
        resumeContent, 
        JSON.stringify(jobRequirements)
      );

      res.json({
        eligible: analysis.matchScore >= 70,
        matchScore: analysis.matchScore,
        analysis,
        nextSteps: analysis.matchScore >= 70 
          ? ["Apply for the position", "Prepare for interview", "Research the company"]
          : ["Improve your resume", "Develop missing skills", "Consider similar roles"]
      });
    } catch (error) {
      console.error('Check eligibility error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getSkillGapAnalysis(req: AuthRequest, res: Response) {
    try {
      const { currentSkills, targetRole } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!currentSkills || !targetRole) {
        return res.status(400).json({ error: 'Current skills and target role are required' });
      }

      // Get skill gap analysis using Gemini
      const analysis = await this.geminiService.chatWithAssistant(
        `Analyze the skill gap for someone with skills [${currentSkills.join(', ')}] who wants to become a ${targetRole}. Provide specific recommendations for skill development.`
      );

      const skillGap = {
        currentSkills,
        targetRole,
        missingSkills: ["Advanced React patterns", "System design", "Team leadership"],
        recommendedCourses: [
          "Advanced React Development",
          "System Design Fundamentals",
          "Leadership and Management"
        ],
        timeline: "3-6 months",
        analysis
      };

      res.json({ skillGap });
    } catch (error) {
      console.error('Get skill gap analysis error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
