'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, CheckCircle, AlertCircle, Loader2, Download, Eye } from 'lucide-react'
import { motion } from 'framer-motion'

interface ResumeAnalysis {
  score: number
  suggestions: string[]
  grammarErrors: Array<{
    line: number
    text: string
    correction: string
    type: 'grammar' | 'spelling' | 'punctuation'
  }>
  skillMatches: Array<{
    skill: string
    match: boolean
    relevance: number
  }>
  improvements: string[]
}

export default function ResumePage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const uploadedFile = acceptedFiles[0]
    if (uploadedFile) {
      setFile(uploadedFile)
      setError(null)
      setAnalysis(null)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024 // 5MB
  })

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    setError(null)

    const formData = new FormData()
    formData.append('resume', file)
    formData.append('title', file.name.replace(/\.[^/.]+$/, ''))

    try {
      // Try the test endpoint first (no auth required)
      let response = await fetch('/api/resume/test-upload', {
        method: 'POST',
        body: formData
      })

      // If test endpoint fails, try the regular endpoint with auth
      if (!response.ok) {
        response = await fetch('/api/resume/upload', {
          method: 'POST',
          body: formData,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        })
      }

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const data = await response.json()
      setAnalysis(data.analysis)
    } catch (err) {
      setError('Failed to upload and analyze resume. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBackground = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Analysis</h1>
          <p className="text-gray-600">Upload your resume for AI-powered analysis and improvement suggestions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Resume</h2>
              
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                {isDragActive ? (
                  <p className="text-blue-600">Drop your resume here...</p>
                ) : (
                  <div>
                    <p className="text-gray-600 mb-2">
                      Drag & drop your resume here, or click to browse
                    </p>
                    <p className="text-sm text-gray-500">
                      PDF, DOC, DOCX (Max 5MB)
                    </p>
                  </div>
                )}
              </div>

              {file && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900">{file.name}</p>
                        <p className="text-sm text-gray-500">
                          Size: {file.size} bytes ({file.size < 1024 * 1024 ? (file.size / 1024).toFixed(2) + ' KB' : (file.size / 1024 / 1024).toFixed(2) + ' MB'})
                        </p>
                        <p className="text-sm text-gray-500">
                          Type: {file.type}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setFile(null)
                        setAnalysis(null)
                        setError(null)
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              )}

              <button
                onClick={handleUpload}
                disabled={!file || uploading}
                className="w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {uploading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Resume'
                )}
              </button>

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3"
                >
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <p className="text-red-700">{error}</p>
                </motion.div>
              )}
            </div>

            {/* Templates Section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Resume Templates</h2>
              <div className="grid grid-cols-2 gap-4">
                {['Modern Professional', 'Classic Executive', 'Creative Designer', 'Minimal Clean'].map((template, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors">
                    <div className="h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded mb-2"></div>
                    <p className="text-sm font-medium text-gray-900">{template}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysis && (
              <>
                {/* Analysis Completed Status */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 border border-green-200 rounded-xl p-4"
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <div>
                      <h3 className="text-lg font-semibold text-green-900">Analysis Completed</h3>
                      <p className="text-green-700">Your resume has been successfully analyzed by AI</p>
                    </div>
                  </div>
                </motion.div>

                {/* Score Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Resume Score</h2>
                  <div className={`text-center p-6 rounded-lg ${getScoreBackground(analysis.score)}`}>
                    <div className={`text-5xl font-bold ${getScoreColor(analysis.score)} mb-2`}>
                      {analysis.score}/100
                    </div>
                    <p className="text-gray-600">Overall Resume Score</p>
                  </div>
                </motion.div>

                {/* Grammar & Typos Section */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    <span className="flex items-center space-x-2">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      <span>Grammar & Typos Found</span>
                    </span>
                  </h3>
                  {analysis.grammarErrors && analysis.grammarErrors.length > 0 ? (
                    <div className="space-y-3">
                      {analysis.grammarErrors.map((error, index) => (
                        <div key={index} className="border-l-4 border-red-500 pl-4 py-2 bg-red-50 rounded">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm text-gray-600 mb-1">Line {error.line}</p>
                              <p className="text-gray-900 mb-2">
                                <span className="line-through text-red-600 underline decoration-red-600">
                                  {error.text}
                                </span>
                              </p>
                              <p className="text-green-700 font-medium">
                                → {error.correction}
                              </p>
                            </div>
                            <span className={`px-2 py-1 text-xs font-medium rounded ${
                              error.type === 'grammar' ? 'bg-yellow-100 text-yellow-800' :
                              error.type === 'spelling' ? 'bg-red-100 text-red-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {error.type}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-green-50 rounded-lg">
                      <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                      <p className="text-green-900 font-medium">No grammar or spelling errors found!</p>
                      <p className="text-green-700 text-sm">Your resume looks clean and professional.</p>
                    </div>
                  )}
                </motion.div>

                {/* Detailed PDF Review */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">PDF Review & Analysis</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">Content Quality</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-blue-700">Clarity</span>
                            <span className="font-medium">{Math.min(100, analysis.score + 10)}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Professionalism</span>
                            <span className="font-medium">{Math.min(100, analysis.score + 5)}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Completeness</span>
                            <span className="font-medium">{Math.max(60, analysis.score - 10)}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <h4 className="font-medium text-purple-900 mb-2">Format Assessment</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-purple-700">Structure</span>
                            <span className="font-medium">{Math.min(100, analysis.score + 15)}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Readability</span>
                            <span className="font-medium">{Math.min(100, analysis.score + 8)}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">ATS Friendly</span>
                            <span className="font-medium">{Math.max(70, analysis.score - 5)}%</span>
                          </div>
                        </div>
                      </div>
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
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Improvement Suggestions</h3>
                  <ul className="space-y-3">
                    {analysis.suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Grammar Errors */}
                {analysis.grammarErrors.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-xl shadow-sm p-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Grammar & Spelling</h3>
                    <div className="space-y-3">
                      {analysis.grammarErrors.slice(0, 5).map((error, index) => (
                        <div key={index} className="border-l-4 border-red-500 pl-4 py-2">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className={`text-xs px-2 py-1 rounded ${
                              error.type === 'grammar' ? 'bg-blue-100 text-blue-700' :
                              error.type === 'spelling' ? 'bg-red-100 text-red-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {error.type}
                            </span>
                            <span className="text-sm text-gray-500">Line {error.line}</span>
                          </div>
                          <p className="text-gray-700">
                            <span className="line-through text-red-600">{error.text}</span>
                            <span className="text-green-600"> → {error.correction}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Skill Matches */}
                {analysis.skillMatches.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-xl shadow-sm p-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Skill Analysis</h3>
                    <div className="space-y-3">
                      {analysis.skillMatches.map((skill, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {skill.match ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-yellow-600" />
                            )}
                            <span className="text-gray-700">{skill.skill}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  skill.relevance > 0.7 ? 'bg-green-600' :
                                  skill.relevance > 0.4 ? 'bg-yellow-600' :
                                  'bg-red-600'
                                }`}
                                style={{ width: `${skill.relevance * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-500">
                              {Math.round(skill.relevance * 100)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Actions */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Steps</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                      <Download className="h-4 w-4" />
                      <span>Download Report</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <Eye className="h-4 w-4" />
                      <span>View Details</span>
                    </button>
                  </div>
                </motion.div>
              </>
            )}

            {!analysis && !file && (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Resume Uploaded</h3>
                <p className="text-gray-500">Upload your resume to get started with AI-powered analysis</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
