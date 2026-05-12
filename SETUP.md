# Quick Setup Guide

## Prerequisites
- Node.js 18+
- MongoDB 5.0+
- Google Gemini API Key

## Setup Steps

### 1. Environment Configuration

**Backend (.env)**
```env
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=mongodb://localhost:27017/ai-resume-builder
LINKEDIN_CLIENT_ID=your_linkedin_client_id_here
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret_here
JWT_SECRET=your_jwt_secret_here
PORT=5000
NODE_ENV=development
```

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 2. Installation

```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### 3. Start MongoDB
```bash
mongod
```

### 4. Start Application

**Option 1: Use startup script**
```bash
chmod +x start.sh
./start.sh
```

**Option 2: Manual start**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Access Application
- Frontend: http://localhost:3001
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/health

## Features to Test

### 1. User Authentication
- User registration
- User login
- Profile management

### 2. Resume Builder
- Upload PDF/DOC files
- AI-powered analysis
- Grammar and spell check
- Template selection

### 3. AI Chatbot
- Resume advice
- Career guidance
- Interview tips

### 4. Mock Interviews
- Question generation
- Response submission
- Feedback and scoring

### 5. Job Matching
- Skill analysis
- Job eligibility check
- Skill gap analysis

### 6. LinkedIn Integration
- Profile import
- Resume generation
- Profile analysis

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env

### Gemini API Error
- Verify API key is correct
- Check API quota

### File Upload Error
- Check file size limit (5MB)
- Verify file format (PDF, DOC, DOCX)

### Frontend Build Error
- Clear node_modules and reinstall
- Check Node.js version (18+)

## Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **API Testing**: Use Postman or similar for API testing
3. **Database**: Use MongoDB Compass for database management
4. **Logs**: Check console logs for debugging

## Production Deployment

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

## Support

For issues:
1. Check console logs
2. Verify environment variables
3. Ensure all services are running
4. Check API endpoints with health check
