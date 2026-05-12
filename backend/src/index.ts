import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import authRoutes from './routes/auth';
import resumeRoutes from './routes/resume';
import chatRoutes from './routes/chat';
import interviewRoutes from './routes/interview';
import linkedinRoutes from './routes/linkedin';
import jobMatchingRoutes from './routes/jobMatching';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/interview', interviewRoutes);
app.use('/api/linkedin', linkedinRoutes);
app.use('/api/job-matching', jobMatchingRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Resume Builder API is running', port: PORT });
});

// Test endpoint
app.post('/test-connection', (req, res) => {
  res.json({
    message: 'Connection test successful',
    timestamp: new Date().toISOString(),
    port: PORT,
    headers: req.headers
  });
});

// Test Gemini API endpoint
app.post('/test-gemini', async (req, res) => {
  try {
    const { GeminiService } = await import('./services/geminiService');
    const geminiService = new GeminiService();

    const testContent = "John Doe\nSoftware Engineer with 5 years of experience.";
    const analysis = await geminiService.analyzeResume(testContent);

    res.json({ success: true, analysis });
  } catch (error: any) {
    console.error('Test Gemini error:', error);
    res.json({ success: false, error: error.message });
  }
});
// Test OpenAI API endpoint
app.post('/test-openai', async (req, res) => {
  try {
    const { OpenAIService } = await import('./services/openaiService');
    const openaiService = new OpenAIService();

    const testContent = "John Doe\nSoftware Engineer with 5 years of experience.";
    const analysis = await openaiService.analyzeResume(testContent);

    res.json({ success: true, analysis });
  } catch (error: any) {
    console.error('Test OpenAI error:', error);
    res.json({ success: false, error: error.message });
  }
});

// Debug analyze endpoint
app.post('/debug-analyze', async (req, res) => {
  try {
    console.log('Request body:', req.body);
    const { content } = req.body;

    if (!content) {
      return res.json({ error: 'Content is required' });
    }

    const { GeminiService } = await import('./services/geminiService');
    const geminiService = new GeminiService();

    const analysis = await geminiService.analyzeResume(content);

    res.json({ success: true, analysis });
  } catch (error: any) {
    console.error('Debug analyze error:', error);
    res.json({ success: false, error: error.message, stack: error.stack });
  }
});

// Test file upload endpoint (no auth required)
app.post('/test-upload', (req, res) => {
  res.json({ message: 'Test upload endpoint working' });
});

// Start server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
