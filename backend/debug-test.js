require('dotenv').config();
const { GeminiService } = require('./dist/services/geminiService');

async function debugAnalyze() {
  try {
    console.log('Starting debug test...');
    console.log('GEMINI_API_KEY from env:', process.env.GEMINI_API_KEY ? 'Set' : 'Not set');
    console.log('GEMINI_API_KEY length:', process.env.GEMINI_API_KEY?.length || 0);
    
    const geminiService = new GeminiService();
    
    const testContent = "John Doe\nSoftware Engineer with 5 years of experience.";
    console.log('Test content:', testContent);
    
    const analysis = await geminiService.analyzeResume(testContent);
    console.log('Analysis result:', JSON.stringify(analysis, null, 2));
    
  } catch (error) {
    console.error('Debug error:', error);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
  }
}

debugAnalyze();
