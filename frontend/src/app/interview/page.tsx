'use client'

import { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, CheckCircle, AlertCircle, Clock, Target, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

interface InterviewQuestion {
  question: string
  category: 'behavioral' | 'technical' | 'situational'
  difficulty: 'easy' | 'medium' | 'hard'
  suggestedAnswer?: string
}

interface InterviewResponse {
  questionId: string
  answer: string
  score?: number
  feedback?: string
}

export default function InterviewPage() {
  const [jobTitle, setJobTitle] = useState('')
  const [experience, setExperience] = useState('')
  const [questions, setQuestions] = useState<InterviewQuestion[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [responses, setResponses] = useState<InterviewResponse[]>([])
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [startTime, setStartTime] = useState<Date | null>(null)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording && startTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((new Date().getTime() - startTime.getTime()) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording, startTime])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const generateQuestions = async () => {
    if (!jobTitle || !experience) return

    setLoading(true)
    try {
      const response = await fetch('/api/interview/questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ jobTitle, experience })
      })

      if (!response.ok) throw new Error('Failed to generate questions')

      const data = await response.json()
      setQuestions(data.questions)
      setCurrentQuestionIndex(0)
      setResponses([])
    } catch (error) {
      console.error('Error generating questions:', error)
    } finally {
      setLoading(false)
    }
  }

  const startAnswering = () => {
    setIsRecording(true)
    setStartTime(new Date())
    setCurrentAnswer('')
  }

  const stopAnswering = () => {
    setIsRecording(false)
    if (currentAnswer.trim()) {
      const response: InterviewResponse = {
        questionId: questions[currentQuestionIndex].question,
        answer: currentAnswer.trim()
      }
      setResponses([...responses, response])
    }
    setCurrentAnswer('')
    setElapsedTime(0)
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      submitInterview()
    }
  }

  const submitInterview = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/interview/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          jobTitle,
          experience,
          responses
        })
      })

      if (!response.ok) throw new Error('Failed to submit interview')

      const data = await response.json()
      setResponses(data.responses)
      setShowResults(true)
    } catch (error) {
      console.error('Error submitting interview:', error)
    } finally {
      setLoading(false)
    }
  }

  const resetInterview = () => {
    setQuestions([])
    setCurrentQuestionIndex(0)
    setResponses([])
    setCurrentAnswer('')
    setIsRecording(false)
    setStartTime(null)
    setElapsedTime(0)
    setShowResults(false)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'behavioral': return 'bg-blue-100 text-blue-700'
      case 'technical': return 'bg-green-100 text-green-700'
      case 'situational': return 'bg-purple-100 text-purple-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700'
      case 'medium': return 'bg-yellow-100 text-yellow-700'
      case 'hard': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  if (showResults) {
    const averageScore = responses.reduce((acc, r) => acc + (r.score || 0), 0) / responses.length

    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm p-8"
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Interview Results</h1>
              <div className="flex justify-center space-x-8 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600">{Math.round(averageScore)}%</div>
                  <p className="text-gray-600">Overall Score</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600">{responses.length}</div>
                  <p className="text-gray-600">Questions Answered</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600">{jobTitle}</div>
                  <p className="text-gray-600">Target Position</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {responses.map((response, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Question {index + 1}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-blue-600">{response.score}%</span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">{response.questionId}</p>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-sm font-medium text-gray-600 mb-2">Your Answer:</p>
                    <p className="text-gray-800">{response.answer}</p>
                  </div>
                  {response.feedback && (
                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-sm font-medium text-blue-600 mb-2">Feedback:</p>
                      <p className="text-blue-800">{response.feedback}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                onClick={resetInterview}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <RotateCcw className="h-5 w-5" />
                <span>Start New Interview</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mock Interview Practice</h1>
          <p className="text-gray-600">Practice with AI-generated interview questions tailored to your target role</p>
        </div>

        {questions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm p-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Setup Your Interview</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Job Title
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Software Engineer, Product Manager, Marketing Director"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience Level
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select experience level</option>
                  <option value="entry-level">Entry Level (0-2 years)</option>
                  <option value="mid-level">Mid Level (2-5 years)</option>
                  <option value="senior-level">Senior Level (5-10 years)</option>
                  <option value="executive">Executive (10+ years)</option>
                </select>
              </div>
              <button
                onClick={generateQuestions}
                disabled={!jobTitle || !experience || loading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  'Generate Interview Questions'
                )}
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Target className="mx-auto h-12 w-12 text-blue-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Role-Specific</h3>
                <p className="text-sm text-gray-600">Questions tailored to your target position</p>
              </div>
              <div className="text-center">
                <TrendingUp className="mx-auto h-12 w-12 text-green-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Instant Feedback</h3>
                <p className="text-sm text-gray-600">Get AI-powered feedback on your answers</p>
              </div>
              <div className="text-center">
                <Clock className="mx-auto h-12 w-12 text-purple-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Timed Practice</h3>
                <p className="text-sm text-gray-600">Practice answering within time constraints</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm p-8"
          >
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
                <span className="text-sm text-gray-500">
                  {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% Complete
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question */}
            <div className="mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(questions[currentQuestionIndex].category)}`}>
                  {questions[currentQuestionIndex].category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(questions[currentQuestionIndex].difficulty)}`}>
                  {questions[currentQuestionIndex].difficulty}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {questions[currentQuestionIndex].question}
              </h2>
            </div>

            {/* Answer Area */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Your Answer
                </label>
                {isRecording && (
                  <div className="flex items-center space-x-2 text-red-600">
                    <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Recording</span>
                    <span className="text-sm font-mono">{formatTime(elapsedTime)}</span>
                  </div>
                )}
              </div>
              <textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your answer here or click record to start speaking..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                disabled={!isRecording}
              />
            </div>

            {/* Controls */}
            <div className="flex justify-between">
              <button
                onClick={resetInterview}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Exit Interview
              </button>
              <div className="flex space-x-3">
                {!isRecording ? (
                  <button
                    onClick={startAnswering}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Play className="h-5 w-5" />
                    <span>Start Answering</span>
                  </button>
                ) : (
                  <>
                    <button
                      onClick={stopAnswering}
                      className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                    >
                      <Pause className="h-5 w-5" />
                      <span>Stop Recording</span>
                    </button>
                    {currentAnswer.trim() && (
                      <button
                        onClick={nextQuestion}
                        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                      >
                        <span>Next Question</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
