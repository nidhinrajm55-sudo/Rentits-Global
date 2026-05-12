'use client'

import { useState } from 'react'
import { Upload, FileText, MessageCircle, Users, Briefcase, Linkedin, Brain } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [isHovered, setIsHovered] = useState('')

  const features = [
    {
      icon: FileText,
      title: 'Resume Maker',
      description: 'Create professional resumes from scratch with our intuitive builder and live preview.',
      href: '/resume-maker',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Upload,
      title: 'Resume Upload & Analysis',
      description: 'Upload your resume and get AI-powered analysis with grammar checking and improvement suggestions.',
      href: '/resume',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: MessageCircle,
      title: 'AI Chatbot Assistant',
      description: 'Get personalized career advice, resume tips, and interview preparation from our AI assistant.',
      href: '/chatbot',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Mock Interviews',
      description: 'Practice with AI-generated interview questions tailored to your target role and experience.',
      href: '/interview',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Briefcase,
      title: 'Job Matching',
      description: 'Analyze your skills against job requirements and get personalized recommendations.',
      href: '/job-matching',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn Integration',
      description: 'Import your LinkedIn profile and generate optimized resumes based on your professional data.',
      href: '/linkedin',
      color: 'from-blue-600 to-blue-800'
    },
    {
      icon: Brain,
      title: 'Skill Analysis',
      description: 'Identify skill gaps and get recommendations for courses and certifications.',
      href: '/skills',
      color: 'from-indigo-500 to-purple-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-2 rounded-lg">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Resume Builder</h1>
                <p className="text-sm text-gray-500">Professional Resume Analysis & Career Tools</p>
              </div>
            </div>
            <nav className="flex space-x-8">
              <Link href="/auth" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Sign In
              </Link>
              <Link href="/auth" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
            Build Your Perfect Resume with
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600"> AI</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Transform your career with AI-powered resume analysis, mock interviews, and personalized job matching. 
            Get instant feedback and professional guidance to land your dream job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/resume-maker" 
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Building Resume
            </Link>
            <Link 
              href="/demo" 
              className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-gray-300 hover:border-gray-400 transition-all"
            >
              Watch Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features for Your Career</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to create professional resumes and prepare for interviews
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link
                  key={index}
                  href={feature.href}
                  className={`relative group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer ${
                    isHovered === feature.title ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onMouseEnter={() => setIsHovered(feature.title)}
                  onMouseLeave={() => setIsHovered('')}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-xl opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                  <div className={`relative z-10`}>
                    <div className={`bg-gradient-to-r ${feature.color} p-3 rounded-lg inline-block mb-4`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    <div className="mt-4 text-blue-600 font-medium flex items-center group-hover:translate-x-1 transition-transform">
                      Get Started
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">10K+</div>
              <div className="text-gray-600">Resumes Analyzed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">50K+</div>
              <div className="text-gray-600">Mock Interviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">4.9/5</div>
              <div className="text-gray-600">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">© 2024 AI Resume Builder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
