const { GoogleGenerativeAI } = require('@google/generative-ai');

// Test Gemini API directly
async function testGemini() {
  try {
    console.log('Testing Gemini API...');
    
    const genAI = new GoogleGenerativeAI('AIzaSyC0ER6xyBUypxJlRJvfEnIr9UFVypnnWfQ');
    
    // Try with the simplest model name
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    
    const prompt = 'Analyze this resume text and provide a simple JSON response: John Doe\nSoftware Engineer with 5 years of experience.';
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ Gemini API is working!');
    console.log('Gemini API Response:', text);
  } catch (error) {
    console.error('❌ Gemini API Error:', error.message);
    console.error('Full error:', error);
  }
}

testGemini();
