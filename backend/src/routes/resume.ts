import express from 'express';
import { ResumeController } from '../controllers/resumeController';
import { authenticateToken } from '../middleware/auth';
import { uploadResume } from '../middleware/upload';

const router = express.Router();
const resumeController = new ResumeController();

// Test upload endpoint (no auth required)
router.post('/test-upload', uploadResume, async (req, res) => {
  try {
    console.log('=== TEST UPLOAD DEBUG ===');
    console.log('Request received');
    console.log('File:', req.file);
    console.log('Body:', req.body);
    
    if (!req.file) {
      console.log('No file uploaded');
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('File uploaded successfully:');
    console.log('- Name:', req.file.originalname);
    console.log('- Size:', req.file.size);
    console.log('- Path:', req.file.path);
    console.log('- MIME type:', req.file.mimetype);

    // Check if file exists
    const fs = require('fs');
    if (!fs.existsSync(req.file.path)) {
      console.log('File does not exist on disk!');
      return res.status(500).json({ error: 'File not saved properly' });
    }

    try {
      let content = '';
      
      // Try PDF extraction with fallback
      try {
        const { PDFService } = await import('../services/pdfService');
        const pdfService = new PDFService();
        console.log('Starting PDF text extraction...');
        content = await pdfService.extractText(req.file.path);
        console.log('PDF text extracted, length:', content.length);
      } catch (pdfError: any) {
        console.error('PDF extraction failed:', pdfError.message);
        
        // For testing, use a fallback content
        console.log('Using fallback content for testing...');
        content = `Resume Content for ${req.file.originalname}:
        
HESTIA ROSE JOY
Email: hestiarosejoy@gmail.com | Phone: 6278901234 | Location: Kerala, India
LinkedIn: linkedin.com/in/hestia-rose-42682137a
CAREER OBJECTIVE
Motivated first-year B.Tech student with a strong interest in technology, innovation, and problem-solving. Aiming to
gain practical exposure through academic projects, hackathons, and collaborative learning while developing strong
technical, analytical, and professional skills.
EDUCATIONAL QUALIFICATIONS
Bachelor of Technology (B.Tech)
Christ College of Engineering (Autonomous), Irinjalakuda
First Year – Currently Pursuing
Higher Secondary School (HSS)
Carmel HSS, Chalakudy – Passed Out: 2025
High School (HS)
Little Flower Public School, Muringoor – Passed Out: 2023
ACHIEVEMENTS
• Participated in a Hackathon, gaining exposure to real-time problem solving, teamwork, and innovation.
• Developed basic understanding of ideation, solution planning, and presentation.
ROLES & RESPONSIBILITIES
• Actively participated as a team member during hackathon events.
• Contributed to idea generation, discussion, and solution development.
• Coordinated with team members to meet deadlines and present outcomes effectively.
EXTRA-CURRICULAR ACTIVITIES
• Participation in technical, academic, and college-level events.
• Interest in innovation, brainstorming, and collaborative projects.
• Enthusiastic learner in emerging technologies.
SKILLS
• Teamwork and Collaboration • Communication Skills • Problem Solving
• Time Management • Adaptability • Willingness to Learn
DECLARATION
I hereby declare that information furnished above is true and correct to the best of my knowledge and belief.
Place: ____________ Date: ____________
Signature: ______________________
(Hestia Rose Joy)`;
      }

      // Analyze resume with Unified AI Service
      const { AIService } = await import('../services/aiService');
      const aiService = new AIService();
      console.log('Starting AI analysis...');
      const analysis = await aiService.analyzeResume(content);
      console.log('Analysis completed');

      res.json({
        message: 'Resume uploaded and analyzed successfully',
        file: {
          name: req.file.originalname,
          size: req.file.size,
          mimetype: req.file.mimetype
        },
        content: content.substring(0, 200) + '...',
        analysis,
        pdfWarning: content.includes('PDF parsing failed') ? 'PDF parsing failed - using fallback content' : null,
        aiProvider: aiService.getActiveProvider()
      });
    } catch (processError: any) {
      console.error('Processing error:', processError);
      res.status(500).json({ error: 'Failed to process file: ' + processError.message });
    }
  } catch (error: any) {
    console.error('Test upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Analyze resume text
router.post('/analyze', async (req, res) => {
  try {
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ error: 'Resume content is required' });
    }
    
    const { GeminiService } = await import('../services/geminiService');
    const geminiService = new GeminiService();
    
    const analysis = await geminiService.analyzeResume(content);
    
    res.json({ analysis });
  } catch (error: any) {
    console.error('Analyze route error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get resume templates
router.get('/templates', resumeController.getTemplates);

// Upload and analyze resume
router.post('/upload', authenticateToken, uploadResume, resumeController.uploadAndAnalyze);

// Generate resume from LinkedIn
router.post('/generate-from-linkedin', authenticateToken, resumeController.generateFromLinkedIn);

// Get all resumes for user
router.get('/', authenticateToken, resumeController.getUserResumes);

// Get specific resume - MUST BE LAST
router.get('/:id', authenticateToken, resumeController.getResume);

// Update resume
router.put('/:id', authenticateToken, resumeController.updateResume);

// Delete resume
router.delete('/:id', authenticateToken, resumeController.deleteResume);

export default router;
