"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, ExternalLink, Database, Code, Trophy, Building } from "lucide-react"
import { motion } from "framer-motion"

export function Certifications() {
  const certifications = [
    {
      title: "HackerRank SQL Certification",
      issuer: "HackerRank",
      icon: Database,
      color: "green",
      description: "Advanced SQL skills certification covering complex queries, joins, and database optimization",
      skills: ["SQL", "Database Design", "Query Optimization"],
      date: "2024",
    },
    {
      title: "Software Development Internship",
      issuer: "Bluestock Fintech",
      icon: Building,
      color: "blue",
      description: "Completed intensive internship program focusing on full-stack development and fintech solutions",
      skills: ["Django", "React", "REST APIs", "Performance Optimization"],
      date: "2024-2025",
    },
    {
      title: "Web Development Certification",
      issuer: "Prodigy InfoTech",
      icon: Code,
      color: "purple",
      description: "Comprehensive web development program covering modern frameworks and best practices",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Node.js"],
      date: "2024",
    },
    {
      title: "GeeksforGeeks Rank 15 at DBUU",
      issuer: "GeeksforGeeks",
      icon: Trophy,
      color: "orange",
      description: "Achieved top 15 ranking at Dev Bhoomi Uttarakhand University in competitive programming",
      skills: ["Data Structures", "Algorithms", "Problem Solving"],
      date: "2024",
    },
  ]

  return (
    <section id="certifications" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Achievements</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional certifications and academic achievements that validate my technical expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 bg-${cert.color}-100 dark:bg-${cert.color}-900 rounded-lg flex items-center justify-center`}
                      >
                        <cert.icon className={`w-6 h-6 text-${cert.color}-600 dark:text-${cert.color}-400`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {cert.title}
                        </CardTitle>
                        <p className="text-sm font-medium text-muted-foreground">{cert.issuer}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{cert.date}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{cert.description}</p>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Skills Covered:</h4>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  >
                    <ExternalLink className="w-3 h-3 mr-2" />
                    View Certificate
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-none">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Award className="w-8 h-8 text-yellow-500" />
                <h3 className="text-2xl font-bold">Continuous Learning</h3>
              </div>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Always expanding my skill set through hands-on projects, competitive programming, and staying updated
                with the latest technologies in web development and AI/ML.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="secondary">250+ DSA Problems Solved</Badge>
                <Badge variant="secondary">2 Internships Completed</Badge>
                <Badge variant="secondary">Multiple Tech Stacks</Badge>
                <Badge variant="secondary">Open Source Contributor</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
