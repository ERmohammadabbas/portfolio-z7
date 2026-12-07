"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"

export function Clients() {
  const clients = [
    {
      name: "E-commerce Platform",
      project: "E-commerce Platform",
      review:
        "A full-stack commerce application with product discovery, account management, cart and wishlist workflows, and Stripe checkout.",
      rating: 0,
      role: "Selected project",
      location: "Full-stack application",
      date: "",
      technologies: ["React.js", "Django", "PostgreSQL", "Stripe"],
      avatar: "TS",
    },
    {
      name: "School Management System",
      project: "School Management System",
      review:
        "A Django application for school workflows, with role-based access, automated notifications, and responsive layouts.",
      rating: 0,
      role: "Selected project",
      location: "Web application",
      date: "",
      technologies: ["Django", "SQLite", "REST API", "Bootstrap"],
      avatar: "EI",
    },
    {
      name: "Diabetes Prediction System",
      project: "Diabetes Prediction System",
      review:
        "A model comparison using the Pima diabetes dataset, with exploratory analysis and an SVM result of 83.12% accuracy.",
      rating: 0,
      role: "Selected project",
      location: "Machine learning",
      date: "",
      technologies: ["Python", "Sklearn", "Pandas", "Matplotlib"],
      avatar: "HA",
    },
    {
      name: "Face Recognition Attendance",
      project: "Face Recognition Attendance",
      review:
        "An OpenCV and Flask attendance workflow with secure sign-in and real-time facial recognition.",
      rating: 0,
      role: "Selected project",
      location: "Computer vision",
      date: "",
      technologies: ["OpenCV", "Flask", "Python", "SQLite"],
      avatar: "SA",
    },
    {
      name: "Video Conferencing App",
      project: "Video Conferencing App",
      review:
        "A real-time conferencing application with multi-participant rooms, screen sharing, and in-call messaging.",
      rating: 0,
      role: "Selected project",
      location: "Real-time application",
      date: "",
      technologies: ["WebRTC", "Socket.IO", "Node.js", "React"],
      avatar: "CP",
    },
    {
      name: "AI Portfolio Assistant",
      project: "AI Portfolio Assistant",
      review:
        "A conversational portfolio assistant that helps visitors explore project, skill, and experience information.",
      rating: 0,
      role: "Selected project",
      location: "AI application",
      date: "",
      technologies: ["OpenAI API", "React", "Flask", "NLP"],
      avatar: "CS",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <div className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <SectionIntro
            eyebrow="PROJECT HIGHLIGHTS"
            title="Selected Project Highlights"
            description="A closer look at selected applications across commerce, education, machine learning, computer vision, real-time communication, and AI."
          />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-[#c4f56b] mb-2">11</div>
            <div className="text-gray-600 dark:text-gray-400">Featured Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#c4f56b] mb-2">6</div>
            <div className="text-gray-600 dark:text-gray-400">Project Areas</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#c4f56b] mb-2">400+</div>
            <div className="text-gray-600 dark:text-gray-400">DSA Problems Solved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#c4f56b] mb-2">Full-stack</div>
            <div className="text-gray-600 dark:text-gray-400">Product Focus</div>
          </div>
        </motion.div>

        {/* Client Reviews */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {clients.map((client, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full border border-[#2b3129] bg-[#171b17]/80 transition-all duration-300 backdrop-blur-sm hover:border-[#c4f56b]/30 hover:shadow-xl">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c4f56b] font-bold text-[#141810]">
                        {client.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{client.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{client.role}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">Portfolio work</span>
                  </div>

                  {/* Project */}
                  <div className="mb-4">
                    <Badge variant="secondary" className="mb-2">
                      {client.project}
                    </Badge>
                  </div>

                  {/* Project overview */}
                  <div className="mb-4">
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{client.review}</p>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {client.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card className="border-0 bg-gradient-to-r from-[#171b17] to-[#20251f] dark:from-[#171b17] dark:to-[#20251f]">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Have a product idea?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                Let’s discuss the requirements, technical approach, and next steps for your web or AI-enabled product.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-lg bg-[#c4f56b] px-8 py-3 font-semibold text-[#141810] transition-colors duration-300 hover:bg-[#d5fa91]"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Discuss a Project
              </motion.button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
