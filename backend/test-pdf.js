const fs = require('fs');
const pdf = require('pdf-parse');

async function testPDF() {
  try {
    console.log('Testing PDF parsing...');
    
    // Create a simple test PDF content check
    const testFiles = [
      '/Users/nidhin/Downloads/ai-resume-builder/backend/uploads/',
      'test-upload.html'
    ];
    
    for (const file of testFiles) {
      try {
        if (fs.existsSync(file)) {
          console.log(`Found file: ${file}`);
          const stats = fs.statSync(file);
          console.log(`File size: ${stats.size} bytes`);
          
          if (file.endsWith('.pdf')) {
            const dataBuffer = fs.readFileSync(file);
            const data = await pdf(dataBuffer);
            console.log(`PDF text length: ${data.text.length}`);
            console.log(`PDF text preview: ${data.text.substring(0, 100)}...`);
          }
        }
      } catch (err) {
        console.log(`Error with ${file}:`, err.message);
      }
    }
    
  } catch (error) {
    console.error('Test error:', error);
  }
}

testPDF();
