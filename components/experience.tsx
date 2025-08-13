"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building, TrendingUp, Award, Users } from "lucide-react"
import { motion } from "framer-motion"

export function Experience() {
  const experiences = [
    {
      company: "Bluestock Fintech",
      role: "Software Development Engineer Intern",
      duration: "December 2024 - February 2025",
      location: "Remote",
      type: "Internship",
      logo: "BF",
      color: "blue",
      description: "Full-stack development with Django and React integration, building scalable fintech solutions.",
      achievements: [
        "Built REST APIs with 20% faster response times",
        "Optimized application performance by 40% load time improvement",
        "Worked in Agile environment with code reviews",
        "Integrated Django backend with React frontend",
        "Implemented secure authentication and authorization",
      ],
      technologies: ["Django", "React.js", "PostgreSQL", "REST API", "Git", "Agile"],
    },
    {
      company: "Prodesk IT",
      role: "Backend Developer Intern",
      duration: "June 2025 - August 2025",
      location: "Remote",
      type: "Internship",
      logo: "PI",
      color: "green",
      description: "Specialized in backend development, database optimization, and API development.",
      achievements: [
        "Developed robust backend APIs for web applications",
        "Optimized database queries reducing response time by 30%",
        "Implemented secure user authentication systems",
        "Built RESTful services with proper error handling",
        "Collaborated with frontend team for seamless integration",
      ],
      technologies: ["Python", "Django", "MySQL", "REST API", "Postman", "Git"],
    },
    {
      company: "Prodigy InfoTech",
      role: "Web Development Intern",
      duration: "March 2024 - May 2024",
      location: "Remote",
      type: "Internship",
      logo: "PT",
      color: "purple",
      description: "Front-end and full-stack web development using modern technologies and frameworks.",
      achievements: [
        "Created responsive web applications using HTML, CSS, JavaScript",
        "Developed interactive user interfaces with modern design",
        "Implemented client-side form validation and user experience",
        "Built portfolio websites and landing pages",
        "Learned best practices in web development",
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "jQuery", "Responsive Design"],
    },
  ]

  const stats = [
    { label: "Total Experience", value: "4 Months", icon: Calendar },
    { label: "Companies", value: "3", icon: Building },
    { label: "Projects Delivered", value: "8+", icon: TrendingUp },
    { label: "Certifications", value: "4", icon: Award },
  ]

  return (
    <section className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A dynamic journey of hands-on learning and impact, spanning 4 months across 3 diverse organizations. Gained
            real-world expertise in full-stack development, AI/ML implementation, and building scalable,
            high-performance solutions. Each role enhanced my problem-solving abilities, sharpened my technical stack,
            and strengthened my adaptability in fast-paced, innovation-driven environments.
          </p>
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
            <Card key={index} className="text-center border-0 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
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
              <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 bg-${exp.color}-100 dark:bg-${exp.color}-900 rounded-lg flex items-center justify-center`}
                      >
                        <span className={`text-${exp.color}-600 dark:text-${exp.color}-400 font-bold text-lg`}>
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
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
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

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-none">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">B.Tech in Computer Science Engineering</h3>
                    <p className="text-muted-foreground">Dev Bhoomi Uttarakhand University</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>2022 - 2026</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>Dehradun, Uttarakhand</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  In Progress
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
