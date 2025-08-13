"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, ShoppingCart, Bot, Video, Activity, School, Camera } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

export function Projects() {
  const projects = [
    {
      title: "E-commerce Website",
      description:
        "Full-stack responsive e-commerce platform with React frontend and Django backend. Features user authentication, product browsing, cart, wishlist, and secure Stripe payment integration.",
      icon: ShoppingCart,
      color: "green",
      tags: ["React", "Django", "PostgreSQL", "Stripe", "REST API"],
      features: ["Product ratings & reviews", "Admin panel", "Mobile responsive", "Secure payments"],
      image: "/ecommerce-website-interface.png",
    },
    {
      title: "AI Chatbot Portfolio Assistant",
      description:
        "AI-powered chatbot that acts as a personal portfolio assistant, answering questions about skills, projects, and experience using OpenAI GPT-4 API.",
      icon: Bot,
      color: "purple",
      tags: ["OpenAI API", "React", "Flask", "NLP", "Chat UI"],
      features: ["Natural language queries", "Resume downloads", "Email triggering", "Real-time responses"],
      image: "/ai-chatbot-interface.png",
    },
    {
      title: "Video Conferencing App",
      description:
        "Real-time video conferencing platform with screen sharing, chat, and multiple participants using WebRTC and Socket.IO for seamless communication.",
      icon: Video,
      color: "blue",
      tags: ["WebRTC", "Socket.IO", "Node.js", "React", "Real-time"],
      features: ["Screen sharing", "Private rooms", "Multi-participant", "Real-time chat"],
      image: "/video-conferencing-app.png",
    },
    {
      title: "Diabetes Prediction System",
      description:
        "Machine learning model using Pima Diabetes Dataset with multiple algorithms (SVM, KNN, LR, RF, DT). Achieved 83.12% accuracy with SVM for healthcare diagnostics.",
      icon: Activity,
      color: "red",
      tags: ["Python", "Sklearn", "Pandas", "Matplotlib", "ML"],
      features: ["83.12% accuracy", "Multiple ML models", "EDA visualization", "Healthcare focused"],
      image: "/diabetes-prediction-dashboard.png",
    },
    {
      title: "School Management System",
      description:
        "Django-based comprehensive school management system with role-based access for Admin, Teacher, and Student. Features automated notifications and mobile compatibility.",
      icon: School,
      color: "indigo",
      tags: ["Django", "SQLite", "REST API", "Role-based Auth"],
      features: ["Multi-role dashboard", "Automated notifications", "90% admin efficiency", "Mobile compatible"],
      image: "/school-management-dashboard.png",
    },
    {
      title: "Face Guard Attendance System",
      description:
        "Facial recognition attendance system with 99% accuracy under 1 second. Built with OpenCV and Flask, featuring secure login and real-time recognition.",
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
    <section id="projects" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            A curated selection of impactful work demonstrating expertise in full-stack development, AI/ML integration,
            and cutting-edge web technologies. Each project reflects a focus on scalability, performance, and delivering
            real-world value through clean architecture, robust functionality, and intuitive user experiences.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div
                    className={`absolute top-3 sm:top-4 left-3 sm:left-4 w-8 h-8 sm:w-10 sm:h-10 bg-${project.color}-100 dark:bg-${project.color}-900 rounded-lg flex items-center justify-center`}
                  >
                    <project.icon
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-${project.color}-600 dark:text-${project.color}-400`}
                    />
                  </div>
                </div>

                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                </CardHeader>

                <CardContent className="space-y-4 p-4 sm:p-6 pt-0">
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

                  <div className="flex gap-2 pt-2">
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
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-xs sm:text-sm"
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
          className="text-center mt-12"
        >
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-none max-w-2xl mx-auto">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Github className="w-6 h-6 sm:w-8 sm:h-8 text-gray-700 dark:text-gray-300" />
                <h3 className="text-xl sm:text-2xl font-bold">Explore More Projects</h3>
              </div>
              <p className="text-muted-foreground mb-6 text-sm sm:text-base">
                Visit my GitHub profile to see all my projects, contributions, and open source work.
              </p>
              <Button
                className="bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black text-white w-full sm:w-auto"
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
