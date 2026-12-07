"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, ShoppingCart, Bot, Video, Activity, School, Camera, BriefcaseBusiness, Users, CalendarDays, HeartHandshake, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"
import Image from "next/image"

export function Projects() {
  const projects = [
    {
      title: "BellsCRM – NDIS Care Management Platform",
      description:
        "Multi-tenant care management platform for Australian NDIS providers, bringing participant records, progress notes, incidents, risk assessments, and compliance workflows into one system.",
      icon: BriefcaseBusiness,
      color: "blue",
      tags: ["Python", "Django", "REST APIs", "MySQL", "Docker", "Kubernetes", "Prometheus", "Grafana"],
      features: ["Role-based access and participant caseloads", "Workforce credential and plan-expiry alerts", "Basic, Pro, and Elite subscription plans", "Docker and Kubernetes deployment with monitoring", "Live"],
      image: "/bellscrm-project.svg",
    },
    {
      title: "MVP Hiring Platform",
      description:
        "Recruitment-as-a-Service MVP that helps teams hire for entry-level roles through focused, verified candidate shortlists.",
      icon: Users,
      color: "purple",
      tags: ["Django", "REST APIs", "MySQL", "AI", "Automation"],
      features: ["Structured, research-led hiring workflow", "Verified shortlists targeted within 48 hours", "Automated candidate filtering and evaluation", "Role matching and recruiter workflows"],
      image: "/hiring-platform-project.svg",
    },
    {
      title: "Codigo Mantra Website",
      description:
        "CMS-driven corporate website with Google Calendar and Zoho Meeting integrations for availability checks and booking workflows.",
      icon: CalendarDays,
      color: "green",
      tags: ["Django", "AWS S3", "Zoho API", "Google Calendar API", "Redis"],
      features: ["Manageable CMS content", "Availability checks and automated bookings", "Meeting-link generation", "Django and Redis performance tuning; AWS S3 media delivery", "Live"],
      image: "/codigo-website-project.svg",
    },
    {
      title: "My Way Support Tasmania",
      description:
        "Responsive NDIS support website that clearly presents disability services and practical pathways for participants and families.",
      icon: HeartHandshake,
      color: "orange",
      tags: ["Django", "JavaScript", "HTML", "CSS"],
      features: ["Support coordination and community access", "Accommodation and home and living services", "Enquiry, feedback, and complaints workflows", "Service information and participant resources", "Live"],
      image: "/myway-support-project.svg",
    },
    {
      title: "Fresher Mail - AI Email Assistant",
      description:
        "AI-assisted email experience combining face and voice authentication with voice-led email workflows and message analysis.",
      icon: Mail,
      color: "indigo",
      tags: ["Python", "React.js", "OpenCV", "TensorFlow", "Keras", "Hugging Face", "WebSockets"],
      features: ["Face and voice authentication", "Responsive React interface with real-time interaction", "Email summarization and sentiment analysis", "Intent detection and workflow automation", "Improved processing efficiency by 80%"],
      image: "/fresher-mail-project.svg",
    },
    {
      title: "E-commerce Website",
      description:
        "Responsive e-commerce application built with React and Django, with account management, product discovery, cart, wishlist, and Stripe checkout.",
      icon: ShoppingCart,
      color: "green",
      tags: ["React", "Django", "PostgreSQL", "Stripe", "REST API"],
      features: ["Product ratings & reviews", "Admin panel", "Mobile responsive", "Secure payments"],
      image: "/ecommerce-website-interface.png",
    },
    {
      title: "AI Chatbot Portfolio Assistant",
      description:
        "Portfolio assistant that answers questions about skills, projects, and experience through a conversational interface powered by the OpenAI API.",
      icon: Bot,
      color: "purple",
      tags: ["OpenAI API", "React", "Flask", "NLP", "Chat UI"],
      features: ["Natural language queries", "Resume downloads", "Email triggering", "Real-time responses"],
      image: "/ai-chatbot-interface.png",
    },
    {
      title: "Video Conferencing App",
      description:
        "Real-time conferencing application with multi-participant rooms, screen sharing, and chat, built with WebRTC and Socket.IO.",
      icon: Video,
      color: "blue",
      tags: ["WebRTC", "Socket.IO", "Node.js", "React", "Real-time"],
      features: ["Screen sharing", "Private rooms", "Multi-participant", "Real-time chat"],
      image: "/video-conferencing-app.png",
    },
    {
      title: "Diabetes Prediction System",
      description:
        "Evaluated SVM, KNN, logistic regression, random forest, and decision tree models on the Pima diabetes dataset; the SVM model achieved 83.12% accuracy.",
      icon: Activity,
      color: "red",
      tags: ["Python", "Sklearn", "Pandas", "Matplotlib", "ML"],
      features: ["83.12% accuracy", "Multiple ML models", "EDA visualization", "Healthcare focused"],
      image: "/diabetes-prediction-dashboard.png",
    },
    {
      title: "School Management System",
      description:
        "Django school management system with role-based access for administrators, teachers, and students, plus notifications and responsive layouts.",
      icon: School,
      color: "indigo",
      tags: ["Django", "SQLite", "REST API", "Role-based Auth"],
      features: ["Multi-role dashboard", "Automated notifications", "90% admin efficiency", "Mobile compatible"],
      image: "/school-management-dashboard.png",
    },
    {
      title: "Face Guard Attendance System",
      description:
        "OpenCV and Flask attendance application with secure sign-in and real-time facial recognition, reporting 99% accuracy and sub-second processing.",
      icon: Camera,
      color: "orange",
      tags: ["OpenCV", "Flask", "Python", "Face Recognition"],
      features: ["99% accuracy", "Under 1s recognition", "5K+ face logs", "Secure authentication"],
      image: "/face-recognition-system.png",
    },
  ]

  const handleGitHubRedirect = () => {
    window.open("https://github.com/ERmohammadabbas/ERmohammadabbas", "_blank")
  }

  return (
    <section id="projects" className="bg-[#101210] px-4 pb-12 pt-12 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 grid items-end gap-5 sm:mb-16 md:grid-cols-[1fr_0.8fr]"
        >
          <SectionIntro alignment="left" eyebrow="SELECTED WORK" title="Selected work" />
          <p className="max-w-2xl text-base leading-7 text-[#a9b0a1] sm:text-lg sm:leading-8 md:justify-self-end">
            Selected work across full-stack applications, NDIS care management, recruitment, booking integrations, AI, and data systems—built with attention to usability, security, and maintainability.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className={index === 0 ? "sm:col-span-2" : ""}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group flex h-full flex-col rounded-sm border-[#c4f56b]/15 bg-[#171b17] shadow-none transition-all duration-300 hover:border-[#c4f56b]/45 hover:shadow-[0_18px_48px_rgba(0,0,0,0.22)]">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={200}
                    className={"w-full " + (index === 0 ? "h-52 sm:h-64" : "h-40 sm:h-48") + " object-cover transition-transform duration-700 group-hover:scale-[1.025]"}
                  />
                  <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#101210]/90 sm:left-4 sm:top-4 sm:h-10 sm:w-10">
                    <project.icon className="h-4 w-4 text-[#c4f56b] sm:h-5 sm:w-5" />
                  </div>
                </div>

                <CardHeader className="p-4 sm:p-6 flex-1">
                  <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col space-y-4 p-4 sm:p-6 pt-0">
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Features:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-primary rounded-full flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2 pt-2 mt-auto">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent hover:bg-primary hover:text-primary-foreground transition-colors text-xs sm:text-sm"
                      onClick={handleGitHubRedirect}
                    >
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-[#c4f56b] text-xs text-[#141810] hover:bg-[#d5fa91] sm:text-sm"
                      onClick={handleGitHubRedirect}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-10 sm:mt-12"
        >
          <Card className="w-full bg-gradient-to-r from-[#171b17] to-[#20251f] dark:from-[#171b17] dark:to-[#20251f] border-none">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Github className="w-6 h-6 sm:w-8 sm:h-8 text-gray-700 dark:text-gray-300" />
                <h3 className="text-xl sm:text-2xl font-bold">Explore More Projects</h3>
              </div>
              <p className="text-muted-foreground mb-6 text-sm sm:text-base">
                Visit my GitHub profile to see all my projects, contributions, and open source work.
              </p>
              <Button
                className="bg-[#c4f56b] text-[#141810] hover:bg-[#d8f99b] w-full sm:w-auto"
                onClick={handleGitHubRedirect}
              >
                <Github className="w-4 h-4 mr-2" />
                View All Projects on GitHub
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
