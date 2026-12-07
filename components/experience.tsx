"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building, TrendingUp, Award } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"

export function Experience() {
  const experiences = [
    {
      company: "Codigo Mantra Pvt Ltd",
      role: "Full Stack Engineer",
      duration: "January 2026 - Present",
      location: "On-site",
      type: "Full-time",
      logo: "CM",
      color: "blue",
      description: "Developing and operating full-stack products and third-party integrations with Django, React, and REST APIs.",
      achievements: [
        "Build full-stack applications with Django, React, and REST APIs, with a focus on reliability and performance",
        "Integrate Google Calendar and Zoho Meeting to automate scheduling, availability checks, and meeting creation",
        "Protect integrations with OAuth2, JWT authentication, and role-based access control",
        "Improve backend response times through Django ORM tuning, Redis caching, indexing, and SQL optimization",
        "Manage production releases on PythonAnywhere and AWS S3, including media storage and notification workflows",
      ],
      technologies: ["Django", "React.js", "REST APIs", "Google Calendar API", "Zoho Meeting API", "OAuth2", "JWT", "Redis", "AWS S3"],
    },
    {
      company: "Frshar Cosmos Pvt Ltd",
      role: "Software Engineer Intern",
      duration: "June 2025 - December 2025",
      location: "Remote",
      type: "Internship",
      logo: "FC",
      color: "green",
      description: "Built backend services and strengthened deployment, database, and testing workflows.",
      achievements: [
        "Developed REST APIs with Django, MySQL, and MongoDB for application workflows",
        "Containerized services with Docker and contributed to automated CI/CD release pipelines",
        "Optimized SQL queries, Redis caching, and Django ORM access patterns to reduce request latency",
        "Designed relational schemas and tuned joins, CTEs, indexes, and aggregation queries",
        "Implemented JWT authentication, role-based access, and PyTest coverage for more reliable releases",
      ],
      technologies: ["Django", "MySQL", "MongoDB", "REST APIs", "Docker", "CI/CD", "Redis", "JWT", "PyTest"],
    },
  ]

  const stats = [
    { label: "Total Experience", value: "1.5 Years", icon: Calendar },
    { label: "Companies", value: "2", icon: Building },
    { label: "Projects Delivered", value: "11", icon: TrendingUp },
    { label: "Certifications", value: "4", icon: Award },
  ]

  return (
    <section className="bg-[#101210] px-4 py-20">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-4xl"
        >
          <SectionIntro
            eyebrow="EXPERIENCE"
            title="Professional Experience"
            description="Professional experience building full-stack products, backend APIs, and production integrations. I focus on secure authentication, efficient data access, automated delivery, and dependable software operations."
          />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="border border-[#2b3129] bg-[#171b17]/80 text-center backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                  <stat.icon className="h-6 w-6 text-[#c4f56b]" />
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-[#c4f56b]">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                        <span className="text-lg font-bold text-[#c4f56b]">
                          {exp.logo}
                        </span>
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{exp.role}</CardTitle>
                        <h3 className="text-lg font-semibold text-muted-foreground">{exp.company}</h3>
                      </div>
                    </div>
                    <Badge variant="secondary" className="ml-4">
                      {exp.type}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">{exp.description}</p>

                  {/* Key Achievements */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#c4f56b]" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-[#c4f56b] rounded-full mt-2 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-semibold mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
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
        </div>

      </div>
    </section>
  )
}
