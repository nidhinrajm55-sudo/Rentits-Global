import { Request, Response } from 'express';
import { getDB } from '../config/database';
import { Resume, ResumeAnalysis } from '../types';
import { AuthRequest } from '../middleware/auth';
import { GeminiService } from '../services/geminiService';
import { PDFService } from '../services/pdfService';
import { ObjectId } from 'mongodb';

export class ResumeController {
  private geminiService = new GeminiService();
  private pdfService = new PDFService();

  async uploadAndAnalyze(req: AuthRequest, res: Response) {
    try {
      const user = req.user;
      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const { title } = req.body;
      const fileUrl = req.file.path;

      // Extract text from PDF
      const content = await this.pdfService.extractText(fileUrl);

      // Analyze resume with Gemini
      const analysis = await this.geminiService.analyzeResume(content);

      const resume: Resume = {
        userId: user._id,
        title: title || 'Untitled Resume',
        content,
        fileUrl,
        analysis,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const db = getDB();
      const result = await db.collection('resumes').insertOne(resume);

      res.status(201).json({
        message: 'Resume uploaded and analyzed successfully',
        resume: {
          id: result.insertedId,
          ...resume
        }
      });
    } catch (error) {
      console.error('Upload resume error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getUserResumes(req: AuthRequest, res: Response) {
    try {
      const user = req.user;
      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      const resumes = await db.collection('resumes')
        .find({ userId: user._id })
        .sort({ createdAt: -1 })
        .toArray();

      res.json({ resumes });
    } catch (error) {
      console.error('Get resumes error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getResume(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      const resume = await db.collection('resumes').findOne({ 
        _id: new ObjectId(id as string), 
        userId: user._id 
      });

      if (!resume) {
        return res.status(404).json({ error: 'Resume not found' });
      }

      res.json({ resume });
    } catch (error) {
      console.error('Get resume error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateResume(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { title, content, template } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      const updateData: Partial<Resume> = {
        updatedAt: new Date()
      };

      if (title) updateData.title = title;
      if (content) updateData.content = content;
      if (template) updateData.template = template;

      const result = await db.collection('resumes').updateOne(
        { _id: new ObjectId(id as string), userId: user._id },
        { $set: updateData }
      );

      if (result.matchedCount === 0) {
        return res.status(404).json({ error: 'Resume not found' });
      }

      res.json({ message: 'Resume updated successfully' });
    } catch (error) {
      console.error('Update resume error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async deleteResume(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      const result = await db.collection('resumes').deleteOne({ 
        _id: new ObjectId(id as string), 
        userId: user._id 
      });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'Resume not found' });
      }

      res.json({ message: 'Resume deleted successfully' });
    } catch (error) {
      console.error('Delete resume error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async analyzeResume(req: Request, res: Response) {
    try {
      console.log('Analyze resume called');
      console.log('Request body:', req.body);
      console.log('Gemini service initialized:', !!this.geminiService);
      
      const { content } = req.body;

      if (!content) {
        return res.status(400).json({ error: 'Resume content is required' });
      }

      console.log('Calling gemini service...');
      const analysis = await this.geminiService.analyzeResume(content);
      console.log('Analysis completed:', analysis);

      res.json({ analysis });
    } catch (error: any) {
      console.error('Analyze resume error:', error);
      console.error('Error stack:', error.stack);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getTemplates(req: Request, res: Response) {
    try {
      const templates = [
        {
          id: 'modern',
          name: 'Modern Professional',
          description: 'Clean and modern design suitable for tech professionals',
          preview: '/templates/modern-preview.png'
        },
        {
          id: 'classic',
          name: 'Classic Executive',
          description: 'Traditional format for senior positions',
          preview: '/templates/classic-preview.png'
        },
        {
          id: 'creative',
          name: 'Creative Designer',
          description: 'Visually appealing template for creative roles',
          preview: '/templates/creative-preview.png'
        },
        {
          id: 'minimal',
          name: 'Minimal Clean',
          description: 'Simple and clean design for any industry',
          preview: '/templates/minimal-preview.png'
        }
      ];

      res.json({ templates });
    } catch (error) {
      console.error('Get templates error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async generateFromLinkedIn(req: AuthRequest, res: Response) {
    try {
      const { linkedInProfileId } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      // This would integrate with LinkedIn API to get profile data
      // For now, return a placeholder response
      res.json({
        message: 'Resume generation from LinkedIn profile started',
        status: 'processing'
      });
    } catch (error) {
      console.error('Generate from LinkedIn error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
