'use client'

import { useState } from 'react'
import { Linkedin, Download, User, Briefcase, GraduationCap, Award, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

interface LinkedInProfile {
  firstName: string
  lastName: string
  headline: string
  summary: string
  experience: Array<{
    title: string
    company: string
    startDate: string
    endDate?: string
    description: string
  }>
  education: Array<{
    school: string
    degree: string
    field: string
    startDate: string
    endDate?: string
  }>
  skills: string[]
  profileUrl: string
}

interface ProfileAnalysis {
  profileStrength: number
  suggestions: string[]
  skillGaps: string[]
  recommendations: string[]
  marketValue: 'low' | 'medium' | 'high'
  careerLevel: 'entry' | 'mid' | 'senior' | 'executive'
}

export default function LinkedInPage() {
  const [profile, setProfile] = useState<LinkedInProfile | null>(null)
  const [analysis, setAnalysis] = useState<ProfileAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [profileUrl, setProfileUrl] = useState('')

  // Mock profile data for demonstration
  const mockProfile: LinkedInProfile = {
    firstName: 'John',
    lastName: 'Doe',
    headline: 'Senior Software Engineer at Tech Corp',
    summary: 'Experienced software engineer with a passion for building scalable web applications and leading development teams.',
    experience: [
      {
        title: 'Senior Software Engineer',
        company: 'Tech Corp',
        startDate: '2020-01',
        description: 'Lead development of microservices architecture and mentored junior developers.'
      },
      {
        title: 'Software Engineer',
        company: 'StartupXYZ',
        startDate: '2018-06',
        endDate: '2019-12',
        description: 'Developed full-stack applications using React and Node.js.'
      }
    ],
    education: [
      {
        school: 'University of Technology',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        startDate: '2014-09',
        endDate: '2018-05'
      }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'MongoDB', 'Git'],
    profileUrl: 'https://linkedin.com/in/johndoe'
  }

  const mockAnalysis: ProfileAnalysis = {
    profileStrength: 85,
    suggestions: [
      'Add more quantifiable achievements to your experience descriptions',
      'Include recommendations from colleagues and managers',
      'Add a professional headshot',
      'Expand your skills section with more technical keywords'
    ],
    skillGaps: ['Machine Learning', 'Kubernetes', 'GraphQL'],
    recommendations: [
      'Consider obtaining AWS certification to validate your cloud skills',
      'Add project portfolio links to showcase your work',
      'Network with professionals in your target companies',
      'Share industry insights to establish thought leadership'
    ],
    marketValue: 'high',
    careerLevel: 'senior'
  }

  const connectLinkedIn = async () => {
    setConnecting(true)
    
    // Simulate LinkedIn OAuth connection
    setTimeout(() => {
      setProfile(mockProfile)
      setAnalysis(mockAnalysis)
      setConnecting(false)
    }, 2000)
  }

  const generateResume = async () => {
    if (!profile) return

    setLoading(true)
    try {
      const response = await fetch('/api/linkedin/generate-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ linkedinProfile: profile })
      })

      if (!response.ok) throw new Error('Failed to generate resume')

      const data = await response.json()
      // Handle resume generation success
      console.log('Resume generated:', data)
    } catch (error) {
      console.error('Error generating resume:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStrengthColor = (strength: number) => {
    if (strength >= 80) return 'text-green-600'
    if (strength >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStrengthBackground = (strength: number) => {
    if (strength >= 80) return 'bg-green-100'
    if (strength >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  const getMarketValueColor = (value: string) => {
    switch (value) {
      case 'high': return 'bg-green-100 text-green-700'
      case 'medium': return 'bg-yellow-100 text-yellow-700'
      case 'low': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">LinkedIn Integration</h1>
          <p className="text-gray-600">Import your LinkedIn profile and generate optimized resumes</p>
        </div>

        {!profile ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm p-8"
          >
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Linkedin className="h-10 w-10 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Connect Your LinkedIn Profile</h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Connect your LinkedIn account to import your professional information, 
                analyze your profile, and generate optimized resumes tailored to your career goals.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Import Profile</h3>
                  <p className="text-sm text-gray-600">Automatically import your work experience, education, and skills</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Profile Analysis</h3>
                  <p className="text-sm text-gray-600">Get AI-powered insights to optimize your LinkedIn presence</p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Download className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Generate Resume</h3>
                  <p className="text-sm text-gray-600">Create professional resumes based on your LinkedIn data</p>
                </div>
              </div>

              <button
                onClick={connectLinkedIn}
                disabled={connecting}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2 mx-auto"
              >
                {connecting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Connecting to LinkedIn...</span>
                  </>
                ) : (
                  <>
                    <Linkedin className="h-5 w-5" />
                    <span>Connect with LinkedIn</span>
                  </>
                )}
              </button>

              <div className="mt-6 text-sm text-gray-500">
                <p>We respect your privacy and only access the information needed to create your resume.</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-sm p-6"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 w-16 h-16 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        {profile.firstName} {profile.lastName}
                      </h2>
                      <p className="text-gray-600">{profile.headline}</p>
                      <a
                        href={profile.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 text-sm flex items-center mt-1"
                      >
                        <ExternalLink className="h-3 w-3 mr-1" />
                        View LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Summary</h3>
                  <p className="text-gray-700">{profile.summary}</p>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={generateResume}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Generating Resume...</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-5 w-5" />
                      <span>Generate Resume from Profile</span>
                    </>
                  )}
                </button>
              </motion.div>

              {/* Experience */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl shadow-sm p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Briefcase className="h-5 w-5 mr-2 text-blue-600" />
                  Experience
                </h3>
                <div className="space-y-4">
                  {profile.experience.map((exp, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-gray-900">{exp.title}</h4>
                      <p className="text-gray-600">{exp.company}</p>
                      <p className="text-sm text-gray-500 mb-2">
                        {exp.startDate} - {exp.endDate || 'Present'}
                      </p>
                      <p className="text-gray-700">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Education */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-sm p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <GraduationCap className="h-5 w-5 mr-2 text-blue-600" />
                  Education
                </h3>
                <div className="space-y-4">
                  {profile.education.map((edu, index) => (
                    <div key={index} className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                      <p className="text-gray-600">{edu.school}</p>
                      <p className="text-sm text-gray-500">
                        {edu.startDate} - {edu.endDate || 'Present'}
                      </p>
                      <p className="text-gray-700">{edu.field}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Analysis Sidebar */}
            <div className="space-y-6">
              {analysis && (
                <>
                  {/* Profile Strength */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white rounded-xl shadow-sm p-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Analysis</h3>
                    <div className={`text-center p-4 rounded-lg ${getStrengthBackground(analysis.profileStrength)}`}>
                      <div className={`text-3xl font-bold ${getStrengthColor(analysis.profileStrength)} mb-2`}>
                        {analysis.profileStrength}%
                      </div>
                      <p className="text-gray-600">Profile Strength</p>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Career Level</span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full capitalize">
                          {analysis.careerLevel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Market Value</span>
                        <span className={`px-2 py-1 text-xs rounded-full capitalize ${getMarketValueColor(analysis.marketValue)}`}>
                          {analysis.marketValue}
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Suggestions */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-xl shadow-sm p-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                      Improvement Suggestions
                    </h3>
                    <ul className="space-y-3">
                      {analysis.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Skill Gaps */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-xl shadow-sm p-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <AlertCircle className="h-5 w-5 mr-2 text-yellow-600" />
                      Skill Gaps
                    </h3>
                    <div className="space-y-2">
                      {analysis.skillGaps.map((skill, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <AlertCircle className="h-4 w-4 text-yellow-600" />
                          <span className="text-sm text-gray-700">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Recommendations */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-xl shadow-sm p-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Career Recommendations</h3>
                    <ul className="space-y-3">
                      {analysis.recommendations.map((recommendation, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
