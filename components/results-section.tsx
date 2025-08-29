import { Building2, MapPin, DollarSign, Clock, ExternalLink, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const mockJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    salary: "$120k - $160k",
    type: "Full-time",
    match: 95,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    description: "Join our team to build cutting-edge web applications using modern technologies.",
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "Remote",
    salary: "$100k - $140k",
    type: "Full-time",
    match: 88,
    skills: ["JavaScript", "Node.js", "React", "PostgreSQL"],
    description: "Help us scale our platform and build features that impact millions of users.",
    posted: "1 week ago",
  },
  {
    id: 3,
    title: "React Developer",
    company: "Digital Agency Pro",
    location: "New York, NY",
    salary: "$90k - $120k",
    type: "Contract",
    match: 82,
    skills: ["React", "JavaScript", "CSS", "Git"],
    description: "Work on exciting client projects and help deliver exceptional digital experiences.",
    posted: "3 days ago",
  },
]

export default function ResultsSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Job Matches</h2>
          <p className="text-muted-foreground">Found {mockJobs.length} jobs that match your profile</p>
        </div>
        <Button variant="outline">Filter Results</Button>
      </div>

      <div className="space-y-4">
        {mockJobs.map((job) => (
          <Card key={job.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-xl">{job.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 text-base">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-4 w-4" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <Star className="h-4 w-4 fill-current" />
                    {job.match}% match
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{job.description}</p>

              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    {job.salary}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {job.type}
                  </span>
                  <span>Posted {job.posted}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Save
                  </Button>
                  <Button size="sm" className="gap-1">
                    Apply Now
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" size="lg">
          Load More Jobs
        </Button>
      </div>
    </div>
  )
}
