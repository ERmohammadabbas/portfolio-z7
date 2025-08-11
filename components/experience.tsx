"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, Calendar, TrendingUp, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

export function Experience() {
  const experiences = [
    {
      title: "Software Development Engineer Intern",
      company: "Bluestock Fintech",
      duration: "Dec 2024 – Feb 2025",
      color: "blue",
      description: "Full-stack development in fintech domain with focus on performance optimization",
      achievements: [
        "Built REST APIs with 20% faster response times",
        "Optimized application performance by 40% load time improvement",
        "Collaborated in Agile environment with code reviews",
      ],
      technologies: ["Django", "React.js", "REST APIs", "Performance Optimization", "Agile"],
      responsibilities: [
        "Django + React integration for full-stack development",
        "RESTful API design and implementation",
        "Database optimization and query performance tuning",
        "Code reviews and collaborative development practices",
      ],
    },
    {
      title: "Backend Developer Intern",
      company: "Prodesk IT",
      duration: "June 2024 – August 2024",
      color: "green",
      description: "Backend development focusing on server-side architecture and database management",
      achievements: [
        "Developed scalable backend APIs for web applications",
        "Implemented secure authentication and authorization systems",
        "Optimized database queries for improved performance",
      ],
      technologies: ["Python", "Django", "PostgreSQL", "REST APIs", "Authentication"],
      responsibilities: [
        "Backend API development and maintenance",
        "Database design and optimization",
        "Security implementation and testing",
        "Integration with frontend applications",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Building scalable solutions and optimizing performance in fast-paced environments
          </p>
        </motion.div>

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="mb-8 last:mb-0"
          >
            <Card className={`hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-${exp.color}-500`}>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 bg-${exp.color}-100 dark:bg-${exp.color}-900 rounded-lg flex items-center justify-center`}
                    >
                      <Building className={`w-6 h-6 text-${exp.color}-600 dark:text-${exp.color}-400`} />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <p className={`text-lg font-semibold text-${exp.color}-600 dark:text-${exp.color}-400`}>
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">{exp.duration}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Technologies & Responsibilities</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx}>• {resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
