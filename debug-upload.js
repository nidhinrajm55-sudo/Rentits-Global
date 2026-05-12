const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

// Create a simple test PDF
const testPdfPath = '/tmp/debug-resume.pdf';
const testPdfContent = `%PDF-1.4
Hestia Rose Joy
Email: hestiarosejoy@gmail.com
Phone: 6278901234
Education: B.Tech Computer Science
Skills: JavaScript, React, Node.js
Experience: Software Engineer
`;

fs.writeFileSync(testPdfPath, testPdfContent);

console.log('Created test PDF at:', testPdfPath);
console.log('Testing upload to: http://localhost:5007/api/resume/test-upload');

// Create form data
const form = new FormData();
form.append('resume', fs.createReadStream(testPdfPath));
form.append('title', 'Debug Resume');

// Submit the form
const fetch = require('node-fetch');

fetch('http://localhost:5007/api/resume/test-upload', {
  method: 'POST',
  body: form,
  headers: form.getHeaders()
})
.then(response => response.json())
.then(data => {
  console.log('Upload Response:', JSON.stringify(data, null, 2));
})
.catch(error => {
  console.error('Upload Error:', error.message);
});
