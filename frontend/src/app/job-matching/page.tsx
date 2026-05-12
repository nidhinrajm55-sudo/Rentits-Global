'use client'

import { useState } from 'react'
import { Search, Briefcase, MapPin, DollarSign, Clock, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

interface JobPosting {
  id: string
  title: string
  company: string
  location: string
  salary: string
  type: string
  description: string
  requirements: string[]
  skills: string[]
  postedDate: string
}

interface MatchResult {
  matchScore: number
  matchedSkills: string[]
  missingSkills: string[]
  recommendations: string[]
  eligibility: 'eligible' | 'partially eligible' | 'not eligible'
}

export default function JobMatchingPage() {
  const [resumeContent, setResumeContent] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'upload' | 'browse'>('upload')

  const sampleJobs: JobPosting[] = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      location: 'San Francisco, CA',
      salary: '$150k - $200k',
      type: 'Full-time',
      description: 'We are looking for a senior software engineer to join our growing team...',
      requirements: ['5+ years of experience', 'B.S. in Computer Science', 'Strong problem-solving skills'],
      skills: ['React', 'Node.js', 'Python', 'AWS', 'Docker'],
      postedDate: '2 days ago'
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'New York, NY',
      salary: '$120k - $160k',
      type: 'Full-time',
      description: 'Join our product team to help shape the future of our platform...',
      requirements: ['3+ years of product management experience', 'MBA preferred', 'Analytical mindset'],
      skills: ['Product Strategy', 'Data Analysis', 'Agile', 'SQL', 'Communication'],
      postedDate: '1 week ago'
    },
    {
      id: '3',
      title: 'UX Designer',
      company: 'Design Studio',
      location: 'Remote',
      salary: '$80k - $120k',
      type: 'Full-time',
      description: 'Creative UX designer needed for innovative projects...',
      requirements: ['2+ years of UX design experience', 'Portfolio required', 'Figma proficiency'],
      skills: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping', 'Design Systems'],
      postedDate: '3 days ago'
    }
  ]

  const analyzeMatch = async () => {
    if (!resumeContent || !jobDescription) return

    setLoading(true)
    try {
      const response = await fetch('/api/job-matching/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          resume: resumeContent,
          jobDescription: jobDescription
        })
      })

      if (!response.ok) throw new Error('Analysis failed')

      const data = await response.json()
      setMatchResult(data)
    } catch (error) {
      console.error('Error analyzing match:', error)
    } finally {
      setLoading(false)
    }
  }

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getMatchBackground = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  const getEligibilityColor = (eligibility: string) => {
    switch (eligibility) {
      case 'eligible': return 'bg-green-100 text-green-700'
      case 'partially eligible': return 'bg-yellow-100 text-yellow-700'
      case 'not eligible': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Matching Analysis</h1>
          <p className="text-gray-600">Compare your resume with job requirements and get personalized recommendations</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('upload')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'upload'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Analyze Job Match
              </button>
              <button
                onClick={() => setActiveTab('browse')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'browse'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Browse Jobs
              </button>
            </nav>
          </div>

          {activeTab === 'upload' && (
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Resume Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Resume Content
                  </label>
                  <textarea
                    value={resumeContent}
                    onChange={(e) => setResumeContent(e.target.value)}
                    placeholder="Paste your resume content here..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-64 resize-none"
                  />
                </div>

                {/* Job Description Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Description
                  </label>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the job description here..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-64 resize-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  onClick={analyzeMatch}
                  disabled={!resumeContent || !jobDescription || loading}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Search className="h-5 w-5" />
                      <span>Analyze Match</span>
                    </>
                  )}
                </button>
              </div>

              {/* Results */}
              {matchResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 space-y-6"
                >
                  {/* Match Score */}
                  <div className={`text-center p-6 rounded-lg ${getMatchBackground(matchResult.matchScore)}`}>
                    <div className={`text-5xl font-bold ${getMatchColor(matchResult.matchScore)} mb-2`}>
                      {matchResult.matchScore}%
                    </div>
                    <p className="text-gray-600">Match Score</p>
                    <div className="mt-4">
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${getEligibilityColor(matchResult.eligibility)}`}>
                        {matchResult.eligibility === 'eligible' && '✓ Eligible for Position'}
                        {matchResult.eligibility === 'partially eligible' && '⚠ Partially Eligible'}
                        {matchResult.eligibility === 'not eligible' && '✗ Not Eligible'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Matched Skills */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        Matched Skills
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {matchResult.matchedSkills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing Skills */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                        Skill Gaps
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {matchResult.missingSkills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
                      Recommendations
                    </h3>
                    <ul className="space-y-3">
                      {matchResult.recommendations.map((recommendation, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {activeTab === 'browse' && (
            <div className="p-6">
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search jobs by title, company, or skills..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sampleJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5 }}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
                        <p className="text-gray-600">{job.company}</p>
                      </div>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                        {job.type}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {job.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="h-4 w-4 mr-2" />
                        {job.salary}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        {job.postedDate}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-700 line-clamp-2">{job.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {job.skills.slice(0, 3).map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.skills.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{job.skills.length - 3} more
                        </span>
                      )}
                    </div>

                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      Analyze Match
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
