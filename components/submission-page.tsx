"use client"

import type React from "react"

import { useState } from "react"
import { ChevronLeft, Upload, Eye } from "lucide-react"

interface SubmissionPageProps {
  onBack: () => void
  onViewPortfolio: () => void
}

export default function SubmissionPage({ onBack, onViewPortfolio }: SubmissionPageProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    title: "",
    experience: "",
    skills: "",
    bio: "",
    resumeFile: null as File | null,
  })

  const [submitted, setSubmitted] = useState(false)
  const [fileName, setFileName] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, resumeFile: file }))
      setFileName(file.name)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Save to localStorage
    const submissions = JSON.parse(localStorage.getItem("biome_submissions") || "[]")
    submissions.push({
      ...formData,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    })
    localStorage.setItem("biome_submissions", JSON.stringify(submissions))

    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        title: "",
        experience: "",
        skills: "",
        bio: "",
        resumeFile: null,
      })
      setFileName("")
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <button
            onClick={onViewPortfolio}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors border border-cyan-500/30"
          >
            <Eye className="w-4 h-4" />
            View Portfolio
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-zinc-900/50 border border-cyan-500/20 rounded-xl p-8 backdrop-blur-sm">
          <h1 className="text-4xl font-bold mb-2 text-white">Submit Your Profile</h1>
          <p className="text-gray-400 mb-8">Share your bio-data and resume with our community</p>

          {submitted && (
            <div className="mb-8 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
              <p className="text-green-400 font-semibold">Profile submitted successfully!</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-cyan-400">Personal Information</h2>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
              />
            </div>

            {/* Professional Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-cyan-400">Professional Information</h2>

              <input
                type="text"
                name="title"
                placeholder="Job Title/Position"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
              />

              <textarea
                name="experience"
                placeholder="Years of Experience & Work History"
                value={formData.experience}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 resize-none"
              />

              <textarea
                name="skills"
                placeholder="Key Skills (comma-separated)"
                value={formData.skills}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 resize-none"
              />

              <textarea
                name="bio"
                placeholder="Personal Bio/About You"
                value={formData.bio}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 resize-none"
              />
            </div>

            {/* Resume Upload */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-cyan-400">Resume Upload</h2>

              <label className="flex items-center justify-center w-full px-6 py-8 border-2 border-dashed border-cyan-500/30 rounded-lg cursor-pointer hover:border-cyan-400 transition-colors group">
                <input type="file" onChange={handleFileChange} accept=".pdf,.doc,.docx" className="hidden" />
                <div className="text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-cyan-400/60 group-hover:text-cyan-400 transition-colors" />
                  <p className="text-gray-400 group-hover:text-gray-300">
                    {fileName || "Click to upload or drag resume here"}
                  </p>
                  <p className="text-sm text-gray-500">PDF, DOC, or DOCX files</p>
                </div>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 border border-cyan-300/30 mt-8"
            >
              Submit Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
