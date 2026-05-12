import { Request, Response } from 'express';
import { getDB } from '../config/database';
import { LinkedInProfile } from '../types';
import { AuthRequest } from '../middleware/auth';
import { GeminiService } from '../services/geminiService';

export class LinkedInController {
  private geminiService = new GeminiService();

  async handleCallback(req: Request, res: Response) {
    try {
      const { code, state } = req.query;

      if (!code) {
        return res.status(400).json({ error: 'Authorization code is required' });
      }

      // This would handle LinkedIn OAuth callback
      // For now, return a placeholder response
      res.json({
        message: 'LinkedIn authorization received',
        code,
        state
      });
    } catch (error) {
      console.error('LinkedIn callback error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getProfile(req: AuthRequest, res: Response) {
    try {
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      const linkedInProfile = await db.collection('linkedInProfiles')
        .findOne({ userId: user._id });

      if (!linkedInProfile) {
        return res.status(404).json({ error: 'LinkedIn profile not found' });
      }

      res.json({ profile: linkedInProfile });
    } catch (error) {
      console.error('Get LinkedIn profile error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async analyzeProfile(req: AuthRequest, res: Response) {
    try {
      const { profileData } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!profileData) {
        return res.status(400).json({ error: 'Profile data is required' });
      }

      // Analyze LinkedIn profile using Gemini
      const analysis = await this.geminiService.chatWithAssistant(
        `Analyze this LinkedIn profile and provide career advice: ${JSON.stringify(profileData)}`
      );

      res.json({
        analysis,
        recommendations: [
          "Add more quantifiable achievements",
          "Improve your summary section",
          "Add skills endorsements",
          "Request recommendations from colleagues"
        ]
      });
    } catch (error) {
      console.error('Analyze LinkedIn profile error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async generateResume(req: AuthRequest, res: Response) {
    try {
      const { profileId, template } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!profileId) {
        return res.status(400).json({ error: 'Profile ID is required' });
      }

      const db = getDB();
      const linkedInProfile = await db.collection('linkedInProfiles')
        .findOne({ userId: user._id, profileId });

      if (!linkedInProfile) {
        return res.status(404).json({ error: 'LinkedIn profile not found' });
      }

      // Generate resume content from LinkedIn profile
      const resumeContent = await this.geminiService.chatWithAssistant(
        `Generate a professional resume from this LinkedIn profile data: ${JSON.stringify(linkedInProfile)}`
      );

      res.json({
        message: 'Resume generated successfully from LinkedIn profile',
        content: resumeContent,
        template: template || 'modern'
      });
    } catch (error) {
      console.error('Generate resume from LinkedIn error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
