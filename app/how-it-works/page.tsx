import { CheckCircle, Upload, Search, Briefcase, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HowItWorksPage() {
  const steps = [
    {
      icon: Upload,
      title: "Upload Your Resume",
      description: "Simply drag and drop your PDF resume or click to browse and select your file.",
      details:
        "Our system accepts PDF files up to 10MB. Make sure your resume is up-to-date with your latest experience and skills.",
    },
    {
      icon: Search,
      title: "AI Analysis",
      description: "Our advanced AI analyzes your skills, experience, and qualifications.",
      details:
        "We extract key information including your technical skills, work experience, education, and career preferences to create a comprehensive profile.",
    },
    {
      icon: Briefcase,
      title: "Job Matching",
      description: "Get matched with relevant job opportunities and companies.",
      details:
        "Our algorithm compares your profile with thousands of job listings to find the best matches based on your qualifications and preferences.",
    },
    {
      icon: TrendingUp,
      title: "Apply & Succeed",
      description: "Apply to matched positions and track your application progress.",
      details: "Get insights on how to improve your applications and increase your chances of landing your dream job.",
    },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">How It Works</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our simple 4-step process helps you find the perfect job opportunities tailored to your skills and
              experience.
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-8 md:gap-12">
                <div className="flex-shrink-0">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-8 w-8" />
                  </div>
                </div>
                <div className="flex-1">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-muted-foreground">Step {index + 1}</span>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                      <CardTitle className="text-2xl">{step.title}</CardTitle>
                      <CardDescription className="text-base">{step.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{step.details}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 p-8 text-center">
            <h2 className="mb-4 text-2xl font-bold">Ready to Get Started?</h2>
            <p className="mb-6 text-muted-foreground">
              Upload your resume now and discover your next career opportunity.
            </p>
            <a
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Upload Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
