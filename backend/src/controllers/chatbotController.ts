import { Request, Response } from 'express';
import { getDB } from '../config/database';
import { ChatMessage } from '../types';
import { AuthRequest } from '../middleware/auth';
import { GeminiService } from '../services/geminiService';

export class ChatbotController {
  private geminiService = new GeminiService();

  async chat(req: AuthRequest, res: Response) {
    try {
      const { message } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Get chat history for context
      const db = getDB();
      const chatHistory = await db.collection('chatHistory')
        .find({ userId: user._id })
        .sort({ timestamp: -1 })
        .limit(10)
        .toArray();

      const context = chatHistory.map((msg: any) => 
        `${msg.role}: ${msg.content}`
      ).reverse().join('\n');

      // Get AI response
      const aiResponse = await this.geminiService.chatWithAssistant(message, context);

      // Save user message
      const userMessage = {
        userId: user._id,
        role: 'user' as const,
        content: message,
        timestamp: new Date()
      };

      // Save AI response
      const assistantMessage = {
        userId: user._id,
        role: 'assistant' as const,
        content: aiResponse,
        timestamp: new Date()
      };

      await db.collection('chatHistory').insertMany([userMessage, assistantMessage]);

      res.json({
        message: aiResponse,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getChatHistory(req: AuthRequest, res: Response) {
    try {
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      const chatHistory = await db.collection('chatHistory')
        .find({ userId: user._id })
        .sort({ timestamp: -1 })
        .limit(50)
        .toArray();

      res.json({ chatHistory });
    } catch (error) {
      console.error('Get chat history error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async clearChatHistory(req: AuthRequest, res: Response) {
    try {
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      await db.collection('chatHistory').deleteMany({ userId: user._id });

      res.json({ message: 'Chat history cleared successfully' });
    } catch (error) {
      console.error('Clear chat history error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
