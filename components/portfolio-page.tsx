"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, Download } from "lucide-react"

interface Submission {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  title: string
  experience: string
  skills: string
  bio: string
  timestamp: string
  resumeFile?: File
}

interface PortfolioPageProps {
  onBack: () => void
}

export default function PortfolioPage({ onBack }: PortfolioPageProps) {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("biome_submissions") || "[]")
    setSubmissions(data)
  }, [])

  const filteredSubmissions = submissions.filter(
    (submission) =>
      submission.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.title.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-white">Community Portfolio</h1>
          <div className="w-20"></div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by name or title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-3 bg-zinc-800 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
          />
        </div>

        {/* Submissions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSubmissions.length > 0 ? (
            filteredSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="bg-zinc-900/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {submission.firstName} {submission.lastName}
                    </h3>
                    <p className="text-cyan-400 font-semibold">{submission.title}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <p className="text-gray-400 text-sm">
                    <span className="text-cyan-400/70">Email:</span> {submission.email}
                  </p>
                  {submission.phone && (
                    <p className="text-gray-400 text-sm">
                      <span className="text-cyan-400/70">Phone:</span> {submission.phone}
                    </p>
                  )}
                  <p className="text-gray-400 text-sm">
                    <span className="text-cyan-400/70">Experience:</span> {submission.experience}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-gray-400 text-sm font-semibold mb-2">Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {submission.skills.split(",").map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs border border-cyan-500/30"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {submission.bio && <p className="text-gray-400 text-sm mb-4 line-clamp-3">{submission.bio}</p>}

                <div className="flex items-center justify-between pt-4 border-t border-cyan-500/20">
                  <p className="text-gray-500 text-xs">{new Date(submission.timestamp).toLocaleDateString()}</p>
                  <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors border border-cyan-500/30 text-sm">
                    <Download className="w-4 h-4" />
                    View Resume
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400 text-lg">
                {submissions.length === 0 ? "No submissions yet. Be the first to join!" : "No results found."}
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-12 pt-8 border-t border-cyan-500/20">
          <p className="text-gray-400 text-center">
            Total Submissions: <span className="text-cyan-400 font-bold">{submissions.length}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
