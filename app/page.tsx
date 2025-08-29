"use client"

import { useState } from "react"
import { FileText, Briefcase, Users, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import FileUpload from "@/components/file-upload"
import ResultsSection from "@/components/results-section"

export default function HomePage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
    setIsAnalyzing(true)

    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowResults(true)
    }, 3000)
  }

  const resetUpload = () => {
    setUploadedFile(null)
    setShowResults(false)
    setIsAnalyzing(false)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 py-20 md:py-32">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="container relative px-4 md:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-flex items-center rounded-full border bg-muted/50 px-4 py-2 text-sm">
              <Briefcase className="mr-2 h-4 w-4" />
              AI-Powered Job Matching
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Find Your Perfect
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                {" "}
                Job Match
              </span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Upload your resume and get a list of matching companies and job roles you're eligible for. Our AI analyzes
              your skills and experience to find the best opportunities.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="text-base">
                Get Started
              </Button>
              <Button variant="outline" size="lg" className="text-base bg-transparent">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Upload Your Resume</h2>
              <p className="text-lg text-muted-foreground">
                Upload your PDF resume and let our AI find the best job matches for you
              </p>
            </div>

            {!showResults ? (
              <FileUpload onFileUpload={handleFileUpload} uploadedFile={uploadedFile} isAnalyzing={isAnalyzing} />
            ) : (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Uploaded Resume
                    </CardTitle>
                    <CardDescription>{uploadedFile?.name} • Analysis Complete</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" onClick={resetUpload}>
                      Upload New Resume
                    </Button>
                  </CardContent>
                </Card>
                <ResultsSection />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Why Choose Our Platform?</h2>
              <p className="text-lg text-muted-foreground">
                Advanced AI technology meets intuitive design for the best job matching experience
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <TrendingUp className="h-10 w-10 text-primary" />
                  <CardTitle>AI-Powered Matching</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Our advanced AI analyzes your skills, experience, and preferences to find the most relevant
                    opportunities.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Users className="h-10 w-10 text-primary" />
                  <CardTitle>Extensive Network</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Access thousands of companies and job openings across various industries and experience levels.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <FileText className="h-10 w-10 text-primary" />
                  <CardTitle>Resume Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Get detailed feedback on your resume and suggestions for improvement to increase your chances.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
