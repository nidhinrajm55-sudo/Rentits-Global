# AI Resume Builder & Analyzer

A comprehensive AI-powered platform for resume building, analysis, and job application preparation.

## Features

### 🎯 Core Features
- **AI-Powered Resume Analysis**: Analyze resumes with Gemini AI for grammar, content, and structure
- **Resume Builder**: Interactive resume builder with professional templates
- **PDF Upload & Parsing**: Upload existing resumes in PDF/DOC format for analysis
- **Mock Interviews**: AI-powered mock interview practice with real-time feedback
- **Job Matching**: Analyze skills against job requirements and get recommendations
- **LinkedIn Integration**: Import and analyze LinkedIn profiles
- **AI Chatbot**: Get career advice and resume tips from AI assistant

### 🚀 Advanced Features
- **Grammar & Spell Check**: Automatic detection and correction of errors
- **Skill Gap Analysis**: Identify missing skills for target roles
- **Eligibility Checking**: Check if your profile matches job requirements
- **Template Library**: Professional resume templates from top companies
- **Interview Tips**: Comprehensive interview preparation guides

## Tech Stack

### Frontend
- **Next.js 14** with TypeScript
- **React 18** with modern hooks
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Dropzone** for file uploads
- **Framer Motion** for animations

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** for database
- **Gemini API** for AI capabilities
- **PDF-Parse** for document processing
- **Multer** for file uploads
- **JWT** for authentication

## Project Structure

```
ai-resume-builder/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   └── styles/         # Global styles
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   ├── uploads/            # File upload directory
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB 5.0+
- Google Gemini API key

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ai-resume-builder
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

4. **Set up environment variables**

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

5. **Start the development servers**

**Backend**
```bash
cd backend
npm run dev
```

**Frontend**
```bash
cd frontend
npm run dev
```

6. **Access application**
- Frontend: http://localhost:3001
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Resume Management
- `POST /api/resume/upload` - Upload and analyze resume
- `GET /api/resume` - Get user resumes
- `GET /api/resume/:id` - Get specific resume
- `PUT /api/resume/:id` - Update resume
- `DELETE /api/resume/:id` - Delete resume
- `POST /api/resume/analyze` - Analyze resume text
- `GET /api/resume/templates` - Get resume templates

### AI Chatbot
- `POST /api/chatbot/chat` - Chat with AI assistant
- `GET /api/chatbot/history` - Get chat history
- `DELETE /api/chatbot/history` - Clear chat history

### Mock Interview
- `POST /api/interview/start` - Start mock interview
- `POST /api/interview/respond` - Submit interview response
- `GET /api/interview/results/:id` - Get interview results
- `GET /api/interview/questions` - Get interview questions
- `GET /api/interview/tips` - Get interview tips

### Job Matching
- `POST /api/job-matching/analyze-skills` - Analyze skills against jobs
- `GET /api/job-matching/recommendations` - Get job recommendations
- `POST /api/job-matching/check-eligibility` - Check job eligibility
- `POST /api/job-matching/skill-gap` - Get skill gap analysis

### LinkedIn Integration
- `GET /api/linkedin/callback` - LinkedIn OAuth callback
- `GET /api/linkedin/profile` - Get LinkedIn profile
- `POST /api/linkedin/analyze` - Analyze LinkedIn profile
- `POST /api/linkedin/generate-resume` - Generate resume from LinkedIn

## Usage

### 1. **Resume Analysis**
- Upload a PDF/DOC resume
- Get AI-powered analysis including:
  - Grammar and spelling corrections
  - Content suggestions
  - Skill matching
  - Overall score

### 2. **Resume Building**
- Use the interactive builder
- Choose from professional templates
- Get real-time AI suggestions
- Export in multiple formats

### 3. **Mock Interviews**
- Select job role and experience level
- Answer AI-generated questions
- Get real-time feedback
- Track progress over time

### 4. **Job Matching**
- Compare your resume with job descriptions
- Get match scores and recommendations
- Identify skill gaps
- Find suitable job opportunities

### 5. **LinkedIn Integration**
- Connect your LinkedIn profile
- Import professional information
- Generate optimized resumes
- Get profile improvement suggestions

## Configuration

### Gemini API Setup
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your backend `.env` file

### LinkedIn API Setup
1. Create a LinkedIn Developer account
2. Create a new app
3. Add Client ID and Secret to backend `.env`

### MongoDB Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Create a database named `ai-resume-builder`
3. Update the connection string in backend `.env`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## Roadmap

- [ ] Mobile app development
- [ ] Advanced AI features
- [ ] More integrations (GitHub, etc.)
- [ ] Team collaboration features
- [ ] Advanced analytics dashboard
- [ ] Resume sharing and collaboration
