import express from 'express';
import { InterviewController } from '../controllers/interviewController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const interviewController = new InterviewController();

// Start mock interview
router.post('/start', authenticateToken, interviewController.startMockInterview);

// Submit interview response
router.post('/respond', authenticateToken, interviewController.submitResponse);

// Get interview results
router.get('/results/:interviewId', authenticateToken, interviewController.getInterviewResults);

// Get interview questions by category
router.get('/questions', interviewController.getInterviewQuestions);

// Get interview tips
router.get('/tips', interviewController.getInterviewTips);

export default router;
