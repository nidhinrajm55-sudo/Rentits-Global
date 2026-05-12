const { GoogleGenerativeAI } = require('@google/generative-ai');

// Test Gemini API directly
async function testGemini() {
  try {
    console.log('Testing Gemini API...');
    
    const genAI = new GoogleGenerativeAI('AIzaSyC0ER6xyBUypxJlRJvfEnIr9UFVypnnWfQ');
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = 'Analyze this resume text and provide a simple JSON response: John Doe\nSoftware Engineer with 5 years of experience.';
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('Gemini API Response:', text);
    console.log('✅ Gemini API is working!');
  } catch (error) {
    console.error('❌ Gemini API Error:', error.message);
    console.error('Full error:', error);
  }
}

testGemini();
