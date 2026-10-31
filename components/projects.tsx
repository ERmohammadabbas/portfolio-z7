"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HeartPulse, BriefcaseBusiness, Globe, Mail, ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

const projects = [
  { title: "BellsCRM – NDIS Care Management Platform", description: "Multi-tenant SaaS platform for Australian NDIS providers, centralizing participant records, progress notes, incident reports, risk assessments, and compliance data.", icon: HeartPulse, tags: ["Python", "Django", "REST APIs", "MySQL", "Docker", "Kubernetes", "Prometheus", "Grafana"], features: ["Role-based access control", "Participant caseload workflows", "Workforce compliance alerts", "Basic, Pro, and Elite plans"] },
  { title: "MVP Hiring Platform", description: "Research-driven Recruitment-as-a-Service MVP that delivers curated, verified candidate shortlists to HR teams within 48 hours instead of large CV datasets.", icon: BriefcaseBusiness, tags: ["Django", "REST APIs", "MySQL", "AI/Automation"], features: ["Candidate filtering", "Role matching", "Shortlist preparation", "Recruiter operations"] },
  { title: "Codigo Mantra Website", description: "Dynamic corporate website with CMS-driven modules and integrations for real-time availability, automated bookings, and meeting-link generation.", icon: Globe, tags: ["Django", "AWS S3", "Zoho API", "Google Calendar API", "Redis"], features: ["CMS-managed content", "Conflict-aware scheduling", "Zoho Meeting integration", "Production hosting"] },
  { title: "My Way Support Tasmania", description: "Responsive NDIS support platform presenting disability services and accessible support pathways across Support Coordination, Community Access, Accommodation, and Home & Living.", icon: HeartPulse, tags: ["Django", "JavaScript", "HTML", "CSS"], features: ["Service modules", "Client enquiries", "Feedback and complaints", "Participant resources"] },
  { title: "Fresher Mail – AI Email Assistant", description: "AI-powered email assistant combining face recognition, voice authentication, real-time voice-controlled email operations, and transformer-based NLP.", icon: Mail, tags: ["Python", "React.js", "OpenCV", "TensorFlow", "Keras", "Hugging Face"], features: ["Passwordless authentication", "WebSocket interaction", "Email summarization", "Sentiment and intent detection"] },
  { title: "E-commerce Website", description: "Responsive full-stack shopping platform with product discovery, authentication, cart, wishlist, reviews, admin tools, and secure payments.", icon: Globe, tags: ["React", "Django", "PostgreSQL", "Stripe", "REST API"], features: ["Product ratings and reviews", "Admin panel", "Mobile responsive", "Secure payments"] },
  { title: "AI Chatbot Portfolio Assistant", description: "Conversational portfolio assistant that answers questions about skills, projects, and experience and supports resume and contact workflows.", icon: Mail, tags: ["AI", "React", "Flask", "NLP", "Chat UI"], features: ["Natural language queries", "Resume downloads", "Email triggering", "Real-time responses"] },
  { title: "Video Conferencing App", description: "Real-time video conferencing platform with screen sharing, private rooms, chat, and multi-participant communication.", icon: Globe, tags: ["WebRTC", "Socket.IO", "Node.js", "React"], features: ["Screen sharing", "Private rooms", "Multi-participant calls", "Real-time chat"] },
  { title: "Diabetes Prediction System", description: "Machine learning healthcare project using the Pima Diabetes Dataset and multiple algorithms for predictive diagnostics.", icon: HeartPulse, tags: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Machine Learning"], features: ["83.12% accuracy", "Multiple ML models", "EDA visualization", "Healthcare focused"] },
  { title: "School Management System", description: "Django-based school management system with role-based access for administrators, teachers, and students.", icon: BriefcaseBusiness, tags: ["Django", "SQLite", "REST API", "Role-based Auth"], features: ["Multi-role dashboard", "Automated notifications", "Mobile compatible"] },
  { title: "Face Guard Attendance System", description: "Facial recognition attendance system built with OpenCV and Flask with secure login and real-time recognition.", icon: Globe, tags: ["OpenCV", "Flask", "Python", "Face Recognition"], features: ["99% accuracy", "Under one-second recognition", "Secure authentication"] },
]

const projectImages: Record<string, string> = {
  "BellsCRM – NDIS Care Management Platform": "/coding-desktop-setup.png",
  "MVP Hiring Platform": "/ai-chatbot-interface.png",
  "Codigo Mantra Website": "/coding-desktop-setup.png",
  "My Way Support Tasmania": "/placeholder.jpg",
  "Fresher Mail – AI Email Assistant": "/ai-chatbot-interface.png",
  "E-commerce Website": "/ecommerce-website-interface.png",
  "AI Chatbot Portfolio Assistant": "/ai-chatbot-interface.png",
  "Video Conferencing App": "/video-conferencing-app.png",
  "Diabetes Prediction System": "/diabetes-prediction-dashboard.png",
  "School Management System": "/school-management-dashboard.png",
  "Face Guard Attendance System": "/face-recognition-system.png",
}

export function Projects() {
  return <section id="projects" className="py-20 px-4 bg-muted/30"><div className="container mx-auto max-w-7xl"><motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2><p className="text-muted-foreground text-lg max-w-2xl mx-auto">Production platforms and intelligent applications built with Python, Django, REST APIs, cloud services, and modern automation.</p></motion.div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">{projects.map((project, index) => <motion.div key={project.title} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: index * 0.08 }} viewport={{ once: true }}><Card className="h-full hover:shadow-xl transition-all group"><CardHeader className="p-6"><div className="relative aspect-video overflow-hidden rounded-xl mb-4 bg-muted"><Image src={projectImages[project.title]} alt={`${project.title} preview`} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /></div><div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4"><project.icon className="size-6 text-primary" /></div><CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle><p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p></CardHeader><CardContent className="flex flex-col gap-5 p-6 pt-0"><div className="flex flex-wrap gap-2">{project.tags.map((tag) => <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>)}</div><div><h4 className="font-semibold text-sm mb-2">Key Contributions</h4><ul className="flex flex-col gap-1 text-sm text-muted-foreground">{project.features.map((feature) => <li key={feature} className="flex items-start gap-2"><span className="text-primary">•</span>{feature}</li>)}</ul></div></CardContent></Card></motion.div>)}</div><div className="text-center mt-12"><Button variant="outline" onClick={() => window.open("https://github.com/ERmohammadabbas/ERmohammadabbas", "_blank")}><Github className="size-4 mr-2" />View GitHub Projects<ExternalLink className="size-4 ml-2" /></Button></div></div></section>
}
