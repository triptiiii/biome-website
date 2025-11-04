"use client"

import { useState } from "react"
import WelcomePage from "@/components/welcome-page"
import SubmissionPage from "@/components/submission-page"
import PortfolioPage from "@/components/portfolio-page"

type Page = "welcome" | "submission" | "portfolio"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("welcome")

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      {currentPage === "welcome" && <WelcomePage onEnter={() => setCurrentPage("submission")} />}
      {currentPage === "submission" && (
        <SubmissionPage onBack={() => setCurrentPage("welcome")} onViewPortfolio={() => setCurrentPage("portfolio")} />
      )}
      {currentPage === "portfolio" && <PortfolioPage onBack={() => setCurrentPage("submission")} />}
    </div>
  )
}
