"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, ExternalLink, Calendar, Star, Trophy, Shield } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"

export function Certifications() {
  const certifications = [
    {
      title: "Bluestock Fintech Internship Certificate",
      issuer: "Bluestock Fintech",
      date: "February 2025",
      type: "Internship",
      level: "Professional",
      description: "Recognizes software development internship experience working with Django, React, and full-stack application workflows.",
      skills: ["Django", "React.js", "REST API", "Full Stack Development"],
      logo: "BF",
      color: "blue",
      credentialUrl: "https://bluestock.in/hr/emp/",
    },
    {
      title: "Web Development Internship Certificate",
      issuer: "Prodigy InfoTech",
      date: "May 2024",
      type: "Internship",
      level: "Intermediate",
      description: "Recognizes web development internship experience across frontend foundations and responsive interfaces.",
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      logo: "PI",
      color: "purple",
      credentialUrl: "https://drive.google.com/file/d/1fQoOvZRcZQo9m7x_xxxxxxxxxxxxx/view",
    },
    {
      title: "HackerRank SQL Certification",
      issuer: "HackerRank",
      date: "2024",
      type: "Database",
      level: "Advanced",
      description: "Validates SQL skills in query writing, joins, and relational data handling.",
      skills: ["SQL", "Database Design", "Query Optimization", "Data Analysis"],
      logo: "HR",
      color: "green",
      credentialUrl: "https://www.hackerrank.com/certificates/0c349d54614d",
    },
    {
      title: "GeeksforGeeks Achievement Rank 15",
      issuer: "GeeksforGeeks",
      date: "2024",
      type: "Achievement",
      level: "Expert",
      description: "Recognizes a university rank of 15 and sustained practice in data structures and algorithmic problem solving.",
      skills: ["Data Structures", "Algorithms", "Problem Solving", "Competitive Programming"],
      logo: "GG",
      color: "orange",
      credentialUrl: "https://auth.geeksforgeeks.org/user/mohd abbas",
    },
  ]

  const achievements = [
    { title: "400+ DSA Problems Solved", icon: Trophy, count: "400+" },
    { title: "Rank 15 at DBUU", icon: Star, count: "15" },
    { title: "Professional Certifications", icon: Award, count: "4" },
    { title: "Roles Listed", icon: Shield, count: "2" },
  ]

  return (
    <section className="py-20 px-4">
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
            eyebrow="RECOGNITION"
            title="Certifications & Achievements"
            description="Professional certifications and recognition that validate my technical expertise and problem-solving skills"
          />
        </motion.div>

        {/* Achievements Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {achievements.map((achievement, index) => (
            <Card key={index} className="border border-[#2b3129] bg-[#171b17]/80 text-center backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                  <achievement.icon className="h-6 w-6 text-[#c4f56b]" />
                </div>
                <div className="text-2xl font-bold mb-1">{achievement.count}</div>
                <div className="text-sm text-muted-foreground">{achievement.title}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-l-4 border-l-[#c4f56b]">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                        <span className="text-lg font-bold text-[#c4f56b]">
                          {cert.logo}
                        </span>
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{cert.title}</CardTitle>
                        <p className="text-muted-foreground font-medium">{cert.issuer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="mb-2">
                        {cert.level}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{cert.date}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <Badge variant="outline" className="mb-3">
                      {cert.type}
                    </Badge>
                    <p className="text-muted-foreground">{cert.description}</p>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="font-semibold mb-3">Skills Validated</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* View Certificate Button */}
                  <Button
                    variant="outline"
                    className="w-full hover:bg-[#c4f56b]/[0.08] dark:hover:bg-[#20251f] bg-transparent"
                    onClick={() => window.open(cert.credentialUrl, "_blank")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Credential
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-r from-[#171b17] to-[#20251f] dark:from-[#171b17] dark:to-[#20251f] border-none">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Award className="w-6 h-6 text-[#c4f56b]" />
                <h3 className="text-2xl font-bold">Continuous Learning</h3>
              </div>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Always staying updated with the latest technologies and continuously improving my skills through online
                courses, coding challenges, and hands-on projects.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {["Python", "Machine Learning", "Web Development", "Problem Solving", "System Design"].map(
                  (skill, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">
                      {skill}
                    </Badge>
                  ),
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
