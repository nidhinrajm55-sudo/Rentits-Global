import express from 'express';
import { LinkedInController } from '../controllers/linkedinController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const linkedInController = new LinkedInController();

// LinkedIn OAuth callback
router.get('/callback', linkedInController.handleCallback);

// Get LinkedIn profile
router.get('/profile', authenticateToken, linkedInController.getProfile);

// Analyze LinkedIn profile
router.post('/analyze', authenticateToken, linkedInController.analyzeProfile);

// Generate resume from LinkedIn
router.post('/generate-resume', authenticateToken, linkedInController.generateResume);

export default router;
