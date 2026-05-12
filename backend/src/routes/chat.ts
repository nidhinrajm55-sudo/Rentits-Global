import express from 'express';
import { AIService } from '../services/aiService';

const router = express.Router();

// Chat with AI endpoint
router.post('/', async (req, res) => {
  try {
    const { message, resumeContext } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const { AIService } = await import('../services/aiService');
    const aiService = new AIService();
    
    const response = await aiService.chatWithAI(message, resumeContext);
    
    res.json({ 
      response,
      provider: aiService.getActiveProvider()
    });
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process chat message' });
  }
});

export default router;
