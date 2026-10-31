"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building, TrendingUp, Award, Users, Trophy } from "lucide-react"
import { motion } from "framer-motion"

const experiences = [
  {
    company: "Codigo Mantra Pvt. Ltd.",
    role: "Full Stack Developer",
    duration: "January 2026 – Present",
    location: "On-site",
    type: "Full-time",
    logo: "CM",
    description: "Engineered scalable full stack applications using Django, React.js, and REST APIs, improving overall application performance.",
    achievements: [
      "Integrated Google Calendar API and Zoho Meeting API for automated scheduling, meeting creation, conflict handling, and real-time availability management.",
      "Secured external integrations through OAuth2, JWT authentication, and role-based authorization.",
      "Accelerated backend performance with Django ORM tuning, Redis caching, database indexing, and SQL optimization.",
      "Managed production releases across PythonAnywhere and AWS S3, supporting reliable deployments, media storage, and notification workflows.",
    ],
    technologies: ["Django", "React.js", "REST APIs", "Redis", "SQL", "OAuth2", "JWT", "AWS S3"],
  },
  {
    company: "Frshar Cosmos Pvt. Ltd.",
    role: "Software Engineer Intern",
    duration: "June 2025 – December 2025",
    location: "Remote",
    type: "Internship",
    logo: "FC",
    description: "Delivered scalable RESTful APIs and improved backend reliability through containerization, database optimization, and automated testing.",
    achievements: [
      "Delivered scalable RESTful APIs using Django, MySQL, and MongoDB, increasing API throughput.",
      "Containerized application environments with Docker and automated CI/CD pipelines, cutting deployment time.",
      "Enhanced backend efficiency through SQL tuning, Redis caching, and Django ORM optimization.",
      "Structured relational schemas and complex JOINs, CTEs, indexing, and aggregation queries for faster data retrieval.",
      "Established JWT-based authentication, role-based access control, and PyTest automation.",
    ],
    technologies: ["Django", "MySQL", "MongoDB", "Docker", "CI/CD", "Redis", "JWT", "PyTest"],
  },
]

const stats = [
  { label: "Professional Roles", value: "2", icon: Calendar },
  { label: "Companies", value: "2", icon: Building },
  { label: "Projects Delivered", value: "8+", icon: TrendingUp },
  { label: "DSA Problems", value: "400+", icon: Award },
]

export function Experience() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Hands-on experience building scalable full-stack applications, secure APIs, and production-ready systems with modern engineering practices.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center border-0 bg-card/70 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="size-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3"><stat.icon className="size-6 text-primary" /></div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <motion.div key={exp.company} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: index * 0.2 }} viewport={{ once: true }}>
              <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="size-16 bg-primary/10 rounded-lg flex items-center justify-center"><span className="text-primary font-bold text-lg">{exp.logo}</span></div>
                      <div><CardTitle className="text-xl mb-2">{exp.role}</CardTitle><h3 className="text-lg font-semibold text-muted-foreground">{exp.company}</h3></div>
                    </div>
                    <Badge variant="secondary">{exp.type}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-4"><div className="flex items-center gap-2"><Calendar className="size-4" /><span>{exp.duration}</span></div><div className="flex items-center gap-2"><MapPin className="size-4" /><span>{exp.location}</span></div></div>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                  <p className="text-muted-foreground">{exp.description}</p>
                  <div><h4 className="font-semibold mb-3 flex items-center gap-2"><TrendingUp className="size-4 text-primary" />Key Achievements</h4><ul className="flex flex-col gap-2">{exp.achievements.map((achievement) => <li key={achievement} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="size-1.5 bg-primary rounded-full mt-2 shrink-0" />{achievement}</li>)}</ul></div>
                  <div><h4 className="font-semibold mb-3">Technologies Used</h4><div className="flex flex-wrap gap-2">{exp.technologies.map((tech) => <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>)}</div></div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="mt-10">
          <Card className="border-primary/20 bg-primary/5"><CardContent className="p-6 sm:p-8"><div className="flex flex-col sm:flex-row items-start sm:items-center gap-5"><div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"><Trophy className="size-7 text-primary" /></div><div><p className="text-sm font-semibold uppercase tracking-wider text-primary mb-1">Problem-solving achievement</p><h3 className="text-xl font-bold">400+ DSA problems solved</h3><p className="text-muted-foreground mt-1">Across LeetCode, GeeksforGeeks, and HackerRank, with Institute Rank 15 on the GeeksforGeeks leaderboard at DBUU.</p></div></div></CardContent></Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="mt-16"><Card className="bg-primary/5 border-primary/10"><CardContent className="p-8"><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-4"><div className="size-16 bg-primary rounded-lg flex items-center justify-center"><Users className="size-8 text-primary-foreground" /></div><div><h3 className="text-xl font-bold">B.Tech in Computer Science Engineering</h3><p className="text-muted-foreground">Dev Bhoomi Uttarakhand University</p><div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground"><span className="flex items-center gap-1"><Calendar className="size-4" />Aug 2022 – Jun 2026</span><span className="flex items-center gap-1"><MapPin className="size-4" />Dehradun, Uttarakhand</span></div></div></div><Badge variant="secondary">In Progress</Badge></div></CardContent></Card></motion.div>
      </div>
    </section>
  )
}
