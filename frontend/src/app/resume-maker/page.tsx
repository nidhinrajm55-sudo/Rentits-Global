"use client"

import { useState } from 'react'
import { Download, Plus, Trash2 } from 'lucide-react'

interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
}

interface Education {
  id: string
  school: string
  degree: string
  field: string
  graduationYear: string
}

export default function ResumeMakerPage() {
  const [fullName, setFullName] = useState('Your Name')
  const [email, setEmail] = useState('your.email@example.com')
  const [phone, setPhone] = useState('+1 (555) 123-4567')
  const [location, setLocation] = useState('City, State')
  const [summary, setSummary] = useState('Dedicated professional with strong skills in problem-solving and team collaboration.')
  const [skills, setSkills] = useState('JavaScript, TypeScript, React, Node.js, MongoDB, Express')
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: '1',
      company: 'Tech Company',
      position: 'Senior Developer',
      startDate: '2021',
      endDate: 'Present',
      description: 'Led development of multiple features. Improved performance by 40%.'
    }
  ])
  const [educations, setEducations] = useState<Education[]>([
    {
      id: '1',
      school: 'University Name',
      degree: 'Bachelor of Technology',
      field: 'Computer Science',
      graduationYear: '2021'
    }
  ])

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: Date.now().toString(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      }
    ])
  }

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter(e => e.id !== id))
  }

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperiences(experiences.map(e => e.id === id ? { ...e, [field]: value } : e))
  }

  const addEducation = () => {
    setEducations([
      ...educations,
      {
        id: Date.now().toString(),
        school: '',
        degree: '',
        field: '',
        graduationYear: ''
      }
    ])
  }

  const removeEducation = (id: string) => {
    setEducations(educations.filter(e => e.id !== id))
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations(educations.map(e => e.id === id ? { ...e, [field]: value } : e))
  }

  const downloadResume = () => {
    const content = `
${fullName}
${email} | ${phone} | ${location}

PROFESSIONAL SUMMARY
${summary}

SKILLS
${skills}

EXPERIENCE
${experiences.map(exp => `
${exp.position}
${exp.company} | ${exp.startDate} - ${exp.endDate}
${exp.description}
`).join('')}

EDUCATION
${educations.map(edu => `
${edu.degree} in ${edu.field}
${edu.school}, ${edu.graduationYear}
`).join('')}
    `.trim()

    const blob = new Blob([content], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fullName.replace(/\s+/g, '_')}_Resume.txt`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Maker</h1>
          <p className="text-gray-600">Create a professional resume template with live preview</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Personal Info */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Professional Summary</h2>
              <textarea
                value={summary}
                onChange={e => setSummary(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>

            {/* Skills */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Skills</h2>
              <textarea
                value={skills}
                onChange={e => setSkills(e.target.value)}
                rows={2}
                placeholder="Separate skills with commas"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>

            {/* Experience */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Work Experience</h2>
                <button
                  onClick={addExperience}
                  className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
              <div className="space-y-4">
                {experiences.map(exp => (
                  <div key={exp.id} className="border border-gray-200 rounded-md p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-medium">{exp.position || 'Position'}</h3>
                      <button
                        onClick={() => removeExperience(exp.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Company"
                      value={exp.company}
                      onChange={e => updateExperience(exp.id, 'company', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 mb-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Position"
                      value={exp.position}
                      onChange={e => updateExperience(exp.id, 'position', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 mb-2 text-sm"
                    />
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Start Date"
                        value={exp.startDate}
                        onChange={e => updateExperience(exp.id, 'startDate', e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="End Date"
                        value={exp.endDate}
                        onChange={e => updateExperience(exp.id, 'endDate', e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                    </div>
                    <textarea
                      placeholder="Description"
                      value={exp.description}
                      onChange={e => updateExperience(exp.id, 'description', e.target.value)}
                      rows={2}
                      className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Education</h2>
                <button
                  onClick={addEducation}
                  className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
              <div className="space-y-4">
                {educations.map(edu => (
                  <div key={edu.id} className="border border-gray-200 rounded-md p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-medium">{edu.degree || 'Degree'}</h3>
                      <button
                        onClick={() => removeEducation(edu.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="School"
                      value={edu.school}
                      onChange={e => updateEducation(edu.id, 'school', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 mb-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={e => updateEducation(edu.id, 'degree', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 mb-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Field of Study"
                      value={edu.field}
                      onChange={e => updateEducation(edu.id, 'field', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 mb-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Graduation Year"
                      value={edu.graduationYear}
                      onChange={e => updateEducation(edu.id, 'graduationYear', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-lg shadow p-8 border-2 border-gray-200">
              <div className="mb-6 pb-6 border-b-2 border-gray-300">
                <h1 className="text-3xl font-bold text-gray-900">{fullName}</h1>
                <p className="text-sm text-gray-600 mt-1">
                  {email} | {phone} | {location}
                </p>
              </div>

              {summary && (
                <div className="mb-6 pb-6 border-b-2 border-gray-300">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">PROFESSIONAL SUMMARY</h2>
                  <p className="text-sm text-gray-700">{summary}</p>
                </div>
              )}

              {skills && (
                <div className="mb-6 pb-6 border-b-2 border-gray-300">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">SKILLS</h2>
                  <p className="text-sm text-gray-700">{skills}</p>
                </div>
              )}

              {experiences.length > 0 && experiences.some(e => e.company) && (
                <div className="mb-6 pb-6 border-b-2 border-gray-300">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">WORK EXPERIENCE</h2>
                  {experiences.map((exp, idx) => (
                    (exp.company || exp.position) && (
                      <div key={idx} className="mb-3">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                          <span className="text-sm text-gray-600">{exp.startDate} - {exp.endDate}</span>
                        </div>
                        <p className="text-sm text-gray-600">{exp.company}</p>
                        {exp.description && <p className="text-sm text-gray-700 mt-1">{exp.description}</p>}
                      </div>
                    )
                  ))}
                </div>
              )}

              {educations.length > 0 && educations.some(e => e.school) && (
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3">EDUCATION</h2>
                  {educations.map((edu, idx) => (
                    (edu.school || edu.degree) && (
                      <div key={idx} className="mb-3">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                          <span className="text-sm text-gray-600">{edu.graduationYear}</span>
                        </div>
                        {edu.field && <p className="text-sm text-gray-600">Field: {edu.field}</p>}
                        <p className="text-sm text-gray-600">{edu.school}</p>
                      </div>
                    )
                  ))}
                </div>
              )}

              <button
                onClick={downloadResume}
                className="w-full mt-8 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" /> Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
