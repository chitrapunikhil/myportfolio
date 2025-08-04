"use client"

import { useState, useEffect } from "react"
import { useScroll } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Mail,
  MapPin,
  Download,
  Award,
  Briefcase,
  TrendingUp,
  Zap,
  Brain,
  Settings,
  Share2,
  Eye,
  BarChart3,
  Clock,
  Globe,
} from "lucide-react"
import { ImageUpload } from "@/components/image-upload"
import { ResumeParser } from "@/components/resume-parser"
import { VersionControl } from "@/components/version-control"
import { ShareableLink } from "@/components/shareable-link"
import { RecruiterView } from "@/components/recruiter-view"

// PORTFOLIO DATA STRUCTURE
const portfolioData = {
  version: "1.0.0",
  lastUpdated: new Date().toISOString(),
  personalInfo: {
    name: "Nikhil Chitrapu",
    title: "Engineering & Digital Marketing Professional | AI Generalist",
    tagline: "Transforming Technical Expertise into Digital Success with AI-Powered Efficiency",
    location: "Berlin, Germany",
    availability: "Open to Opportunities",
    email: "nikhilchitrapu193@gmail.com",
    phone: "+49 15510877211",
    linkedin: "https://linkedin.com/in/nikhilchitrapu",
    yearsExperience: "9+",
    profileImage: "/images/nikhil-profile.jpg", // Using the uploaded image
    heroMetrics: [
      { icon: Briefcase, label: "Years Experience", value: "9+", color: "blue" },
      { icon: Brain, label: "AI Generalist", value: "Efficiency Expert", color: "purple" },
      { icon: MapPin, label: "Location", value: "Berlin, Germany", color: "orange" },
    ],
  },
  skills: {
    technical: [
      { name: "Project Management (PRINCE2®)", proficiency: 95, category: "Management", enabled: true },
      { name: "Scrum Master (PeopleCert®)", proficiency: 95, category: "Agile", enabled: true },
      { name: "Meta Ads & Social Media Marketing", proficiency: 88, category: "Digital Marketing", enabled: true },
      { name: "AutoCAD & SolidWorks", proficiency: 85, category: "Engineering", enabled: true },
      { name: "Python & SQL", proficiency: 75, category: "Programming", enabled: true },
      { name: "Quality Management (ISO 9001)", proficiency: 90, category: "Operations", enabled: true },
    ],
    aiSkills: [
      { name: "AI-Powered Process Optimization", proficiency: 85, category: "Efficiency", enabled: true },
      { name: "Machine Learning Applications", proficiency: 80, category: "Development", enabled: true },
      { name: "AI Tools Integration", proficiency: 90, category: "Productivity", enabled: true },
      { name: "Data Analysis & Insights", proficiency: 82, category: "Analytics", enabled: true },
      { name: "Automated Workflow Design", proficiency: 88, category: "Automation", enabled: true },
    ],
    languages: [
      { name: "English", fluency: "C2 (Native-level)", enabled: true },
      { name: "German", fluency: "B1 (Intermediate)", enabled: true },
      { name: "Hindi", fluency: "Native", enabled: true },
    ],
    certifications: [
      { name: "PRINCE2® Specialist", issuer: "Lecturio GmbH", date: "2025", status: "Completed", enabled: true },
      { name: "PeopleCert® Scrum Master I", issuer: "PeopleCert®", date: "2025", status: "Completed", enabled: true },
      { name: "Mechanical Engineering", issuer: "JNTU Hyderabad", date: "2015", status: "Completed", enabled: true },
    ],
  },
  experience: [
    {
      id: "concentrix-2024",
      enabled: true,
      company: "Concentrix-Meta",
      position: "Social Media Marketing Professional",
      duration: "Nov 2023 - Oct 2024",
      location: "Berlin, Germany",
      achievements: [
        "Transitioned from SBG to GBG clients in 6 months, demonstrating rapid adaptability",
        "Elevated client ROI through comprehensive campaign evaluations and strategic adjustments",
        "Successfully de-escalated client concerns while maintaining 95%+ satisfaction rates",
        "Trained team members on best practices, improving overall team efficiency by 25%",
      ],
      technologies: ["Meta Ads", "Campaign Management", "Client Relations", "Team Training"],
      impact: "Improved campaign performance and client satisfaction across 50+ accounts",
    },
    {
      id: "concentrix-2023",
      enabled: true,
      company: "Concentrix-Meta",
      position: "Social Media Marketing Professional",
      duration: "Mar 2023 - Nov 2023",
      location: "Berlin, Germany",
      achievements: [
        "Created and optimized Meta Ads campaigns for enhanced client visibility",
        "Ensured 100% compliance with Meta's advertising policies",
        "Provided dedicated support for business objective achievement",
        "Developed expertise in campaign creation and optimization",
      ],
      technologies: ["Meta Ads", "Policy Compliance", "Campaign Optimization"],
      impact: "Successfully managed 30+ client campaigns with policy compliance",
    },
    {
      id: "msaf-2019",
      enabled: true,
      company: "MS Agarwal Foundries Pvt Ltd",
      position: "Junior Engineer",
      duration: "Mar 2019 - Sep 2022",
      location: "Hyderabad, India",
      achievements: [
        "Oversaw installation of mechanical systems in integrated steel plants",
        "Implemented Thermex Quenching System technology, improving production efficiency by 15%",
        "Maintained ISO 9001:2015 and OHSAS 18001:2007 compliance across all projects",
        "Facilitated cross-functional team communication, reducing project risks by 20%",
      ],
      technologies: ["Mechanical Systems", "ISO Standards", "Project Management", "Quality Control"],
      impact: "Contributed to capacity expansion and sustainable manufacturing practices",
    },
  ],
  projects: [
    {
      id: "meta-campaigns",
      enabled: true,
      name: "Meta Ads Campaign Optimization",
      description:
        "Developed systematic approach to campaign evaluation and optimization, resulting in improved ROI for 50+ clients",
      technologies: ["Meta Ads Manager", "Analytics", "Campaign Strategy"],
      impact: "25% average improvement in campaign performance",
      featured: true,
    },
    {
      id: "thermex-system",
      enabled: true,
      name: "Thermex Quenching System Implementation",
      description:
        "Led the integration of advanced quenching technology in steel manufacturing, enhancing product quality",
      technologies: ["Mechanical Systems", "Quality Control", "Project Management"],
      impact: "15% improvement in production efficiency",
      featured: true,
    },
    {
      id: "ai-workflow",
      enabled: true,
      name: "AI-Powered Workflow Optimization",
      description: "Designed and implemented AI-driven process improvements for enhanced operational efficiency",
      technologies: ["AI Tools", "Process Automation", "Data Analysis"],
      impact: "30% reduction in manual processing time",
      featured: true,
    },
  ],
}

export default function Portfolio() {
  const [currentData, setCurrentData] = useState(portfolioData)
  const [viewMode, setViewMode] = useState<"owner" | "recruiter">("recruiter")
  const [activeTab, setActiveTab] = useState("portfolio")
  const [isLoaded, setIsLoaded] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    setIsLoaded(true)
    // Load saved data from localStorage
    const savedData = localStorage.getItem("portfolioData")
    if (savedData) {
      setCurrentData(JSON.parse(savedData))
    }
  }, [])

  const saveData = (newData: typeof portfolioData) => {
    setCurrentData(newData)
    localStorage.setItem("portfolioData", JSON.stringify(newData))
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  if (viewMode === "recruiter") {
    return <RecruiterView data={currentData} onSwitchToOwner={() => setViewMode("owner")} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Owner Dashboard Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-slate-800">Portfolio Manager</h1>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Owner Mode
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setViewMode("recruiter")}>
                <Eye className="w-4 h-4 mr-1" />
                Preview as Recruiter
              </Button>
              <ShareableLink data={currentData} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="pt-20 p-6">
        <div className="container mx-auto max-w-7xl">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
              <TabsTrigger value="resume-parser">Resume Parser</TabsTrigger>
              <TabsTrigger value="images">Images</TabsTrigger>
              <TabsTrigger value="versions">Versions</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Portfolio Management */}
            <TabsContent value="portfolio" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Quick Stats */}
                <div className="lg:col-span-1 space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <BarChart3 className="w-5 h-5 mr-2" />
                        Portfolio Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Last Updated</span>
                        <span className="text-sm font-medium">
                          {new Date(currentData.lastUpdated).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Version</span>
                        <span className="text-sm font-medium">{currentData.version}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Skills Count</span>
                        <span className="text-sm font-medium">
                          {currentData.skills.technical.length + currentData.skills.aiSkills.length}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Experience</span>
                        <span className="text-sm font-medium">{currentData.experience.length} positions</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Globe className="w-5 h-5 mr-2" />
                        Sharing Options
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full bg-transparent" variant="outline">
                        <Share2 className="w-4 h-4 mr-2" />
                        Generate Shareable Link
                      </Button>
                      <Button className="w-full bg-transparent" variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Export as PDF
                      </Button>
                      <Button className="w-full bg-transparent" variant="outline">
                        <Mail className="w-4 h-4 mr-2" />
                        Email to Recruiter
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Content Editor */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Content Management</CardTitle>
                      <CardDescription>Edit your portfolio content directly</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {/* Personal Info Section */}
                        <div className="border rounded-lg p-4">
                          <h3 className="font-semibold mb-3 flex items-center">
                            <Settings className="w-4 h-4 mr-2" />
                            Personal Information
                          </h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm font-medium text-slate-700">Full Name</label>
                              <input
                                type="text"
                                value={currentData.personalInfo.name}
                                onChange={(e) => {
                                  const newData = {
                                    ...currentData,
                                    personalInfo: { ...currentData.personalInfo, name: e.target.value },
                                  }
                                  saveData(newData)
                                }}
                                className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            <div>
                              <label className="text-sm font-medium text-slate-700">Professional Title</label>
                              <input
                                type="text"
                                value={currentData.personalInfo.title}
                                onChange={(e) => {
                                  const newData = {
                                    ...currentData,
                                    personalInfo: { ...currentData.personalInfo, title: e.target.value },
                                  }
                                  saveData(newData)
                                }}
                                className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                          </div>
                          <div className="mt-4">
                            <label className="text-sm font-medium text-slate-700">Tagline</label>
                            <textarea
                              value={currentData.personalInfo.tagline}
                              onChange={(e) => {
                                const newData = {
                                  ...currentData,
                                  personalInfo: { ...currentData.personalInfo, tagline: e.target.value },
                                }
                                saveData(newData)
                              }}
                              rows={2}
                              className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="border rounded-lg p-4">
                          <h3 className="font-semibold mb-3">Quick Actions</h3>
                          <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline" className="justify-start bg-transparent">
                              <Briefcase className="w-4 h-4 mr-2" />
                              Add Experience
                            </Button>
                            <Button variant="outline" className="justify-start bg-transparent">
                              <Zap className="w-4 h-4 mr-2" />
                              Add Skill
                            </Button>
                            <Button variant="outline" className="justify-start bg-transparent">
                              <Award className="w-4 h-4 mr-2" />
                              Add Certification
                            </Button>
                            <Button variant="outline" className="justify-start bg-transparent">
                              <TrendingUp className="w-4 h-4 mr-2" />
                              Add Project
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Resume Parser */}
            <TabsContent value="resume-parser">
              <ResumeParser onDataParsed={(parsedData) => saveData({ ...currentData, ...parsedData })} />
            </TabsContent>

            {/* Image Management */}
            <TabsContent value="images">
              <ImageUpload
                currentImage={currentData.personalInfo.profileImage}
                onImageUpdate={(newImageUrl) => {
                  const newData = {
                    ...currentData,
                    personalInfo: { ...currentData.personalInfo, profileImage: newImageUrl },
                  }
                  saveData(newData)
                }}
              />
            </TabsContent>

            {/* Version Control */}
            <TabsContent value="versions">
              <VersionControl currentData={currentData} onRestore={(restoredData) => saveData(restoredData)} />
            </TabsContent>

            {/* Analytics */}
            <TabsContent value="analytics">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Portfolio Analytics
                  </CardTitle>
                  <CardDescription>Track how recruiters interact with your portfolio</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-blue-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600">247</div>
                      <div className="text-sm text-slate-600">Total Views</div>
                    </div>
                    <div className="text-center p-6 bg-green-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600">18</div>
                      <div className="text-sm text-slate-600">Contact Clicks</div>
                    </div>
                    <div className="text-center p-6 bg-orange-50 rounded-lg">
                      <div className="text-3xl font-bold text-orange-600">2:34</div>
                      <div className="text-sm text-slate-600">Avg. Time on Site</div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">Recent Activity</h4>
                    <div className="space-y-3">
                      {[
                        { action: "Portfolio viewed", time: "2 hours ago", location: "Berlin, Germany" },
                        { action: "Resume downloaded", time: "5 hours ago", location: "Munich, Germany" },
                        { action: "LinkedIn clicked", time: "1 day ago", location: "Hamburg, Germany" },
                      ].map((activity, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div>
                            <div className="font-medium text-sm">{activity.action}</div>
                            <div className="text-xs text-slate-500">{activity.location}</div>
                          </div>
                          <div className="text-xs text-slate-500 flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {activity.time}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
