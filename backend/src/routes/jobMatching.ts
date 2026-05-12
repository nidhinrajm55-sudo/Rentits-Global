import express from 'express';
import { JobMatchingController } from '../controllers/jobMatchingController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const jobMatchingController = new JobMatchingController();

// Analyze skills against job requirements
router.post('/analyze-skills', authenticateToken, jobMatchingController.analyzeSkills);

// Get job recommendations
router.get('/recommendations', authenticateToken, jobMatchingController.getJobRecommendations);

// Check eligibility for specific job
router.post('/check-eligibility', authenticateToken, jobMatchingController.checkEligibility);

// Get skill gap analysis
router.post('/skill-gap', authenticateToken, jobMatchingController.getSkillGapAnalysis);

export default router;
