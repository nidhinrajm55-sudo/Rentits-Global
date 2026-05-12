import express from 'express';
import { ChatbotController } from '../controllers/chatbotController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const chatbotController = new ChatbotController();

// Chat with AI assistant
router.post('/chat', authenticateToken, chatbotController.chat);

// Get chat history
router.get('/history', authenticateToken, chatbotController.getChatHistory);

// Clear chat history
router.delete('/history', authenticateToken, chatbotController.clearChatHistory);

export default router;
