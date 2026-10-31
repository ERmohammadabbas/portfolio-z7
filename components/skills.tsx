"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Code, Database, Brain, Cloud, TrendingUp, Award } from "lucide-react"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export function Skills() {
  const [animatedValues, setAnimatedValues] = useState({
    python: 0,
    javascript: 0,
    sql: 0,
    django: 0,
    react: 0,
    flask: 0,
    html: 0,
    tensorflow: 0,
    sklearn: 0,
    opencv: 0,
    pandas: 0,
    aws: 0,
    git: 0,
    docker: 0,
    postman: 0,
  })

  const skillCategories = [
    {
      title: "Languages",
      icon: Code,
      color: "blue",
      skills: [
        { name: "Python", level: 90, key: "python", description: "Backend development, AI/ML, automation" },
        { name: "JavaScript", level: 85, key: "javascript", description: "Frontend development, React, Node.js" },
        { name: "SQL", level: 80, key: "sql", description: "Database design, complex queries, optimization" },
      ],
    },
    {
      title: "Web Development",
      icon: Database,
      color: "green",
      skills: [
        { name: "Django", level: 90, key: "django", description: "Full-stack web applications, REST APIs" },
        { name: "React.js", level: 85, key: "react", description: "Modern UI development, hooks, state management" },
        { name: "Flask", level: 80, key: "flask", description: "Lightweight web applications, microservices" },
        { name: "HTML5/CSS3", level: 85, key: "html", description: "Responsive design, modern web standards" },
      ],
    },
    {
      title: "AI/ML",
      icon: Brain,
      color: "purple",
      skills: [
        { name: "FastAPI", level: 80, key: "flask", description: "High-performance APIs and backend services" },
        { name: "Scikit-learn", level: 85, key: "sklearn", description: "Machine learning algorithms, data analysis" },
        { name: "OpenCV", level: 75, key: "opencv", description: "Computer vision, image processing" },
        { name: "Pandas/NumPy", level: 90, key: "pandas", description: "Data manipulation, numerical computing" },
      ],
    },
    {
      title: "DevOps & Tools",
      icon: Cloud,
      color: "orange",
      skills: [
        { name: "AWS", level: 75, key: "aws", description: "Cloud deployment, EC2, S3, RDS" },
        { name: "Git/GitHub", level: 90, key: "git", description: "Version control, collaboration, CI/CD" },
        { name: "Docker", level: 70, key: "docker", description: "Containerization, deployment" },
        { name: "Postman", level: 85, key: "postman", description: "API testing, documentation" },
      ],
    },
  ]

  const technologies = [
    {
      name: "Python",
      icon: "🐍",
      color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      level: 90,
    },
    {
      name: "JavaScript",
      icon: "⚡",
      color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      level: 85,
    },
    {
      name: "Django",
      icon: "🎯",
      color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      level: 90,
    },
    { name: "React.js", icon: "⚛️", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", level: 85 },
    { name: "Flask", icon: "🌶️", color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", level: 80 },
    {
      name: "HTML5",
      icon: "🌐",
      color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      level: 85,
    },
    { name: "CSS3", icon: "🎨", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", level: 85 },
    {
      name: "Bootstrap",
      icon: "💜",
      color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      level: 80,
    },
    { name: "jQuery", icon: "💙", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", level: 75 },
    {
      name: "NumPy",
      icon: "🔢",
      color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
      level: 90,
    },
    {
      name: "Pandas",
      icon: "🐼",
      color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      level: 90,
    },
    {
      name: "Sklearn",
      icon: "🤖",
      color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      level: 85,
    },
    { name: "Matplotlib", icon: "📊", color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", level: 80 },
    { name: "Seaborn", icon: "📈", color: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200", level: 80 },
    {
      name: "TensorFlow",
      icon: "🧠",
      color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      level: 80,
    },
    {
      name: "OpenCV",
      icon: "👁️",
      color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      level: 75,
    },
    { name: "Git", icon: "🔀", color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200", level: 90 },
    { name: "GitHub", icon: "🐙", color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200", level: 90 },
    {
      name: "Postman",
      icon: "📮",
      color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      level: 85,
    },
    { name: "VS Code", icon: "💻", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", level: 90 },
    {
      name: "Jupyter",
      icon: "📓",
      color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      level: 85,
    },
    {
      name: "AWS",
      icon: "☁️",
      color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      level: 75,
    },
    { name: "FastAPI", icon: "API", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", level: 80 },
    { name: "PostgreSQL", icon: "DB", color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200", level: 80 },
    { name: "MongoDB", icon: "DB", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", level: 75 },
    { name: "Kubernetes", icon: "K8s", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", level: 70 },
    { name: "Prometheus", icon: "MON", color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200", level: 70 },
    { name: "Grafana", icon: "OBS", color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200", level: 70 },
    { name: "Celery", icon: "JOB", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", level: 70 },
    { name: "Kafka", icon: "MQ", color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200", level: 65 },
    { name: "LangChain", icon: "AI", color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200", level: 70 },
    { name: "RAG", icon: "AI", color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200", level: 70 },
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues({
        python: 90,
        javascript: 85,
        sql: 80,
        django: 90,
        react: 85,
        flask: 80,
        html: 85,
        tensorflow: 80,
        sklearn: 85,
        opencv: 75,
        pandas: 90,
        aws: 75,
        git: 90,
        docker: 70,
        postman: 85,
      })
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const getSkillLevel = (level: number) => {
    if (level >= 85) return { label: "Expert", color: "text-green-600 dark:text-green-400", icon: "🏆" }
    if (level >= 75) return { label: "Advanced", color: "text-blue-600 dark:text-blue-400", icon: "⭐" }
    if (level >= 65) return { label: "Intermediate", color: "text-yellow-600 dark:text-yellow-400", icon: "📈" }
    return { label: "Beginner", color: "text-gray-600 dark:text-gray-400", icon: "🌱" }
  }

  return (
    <section id="skills" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A versatile and future-ready toolkit for designing, developing, and deploying modern web applications,
            intelligent systems, and data-driven solutions — combining the best of frontend, backend, databases, cloud,
            and AI technologies to deliver high-performance, scalable products.
          </p>
        </motion.div>

        {/* Dynamic Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 group border-l-4 border-l-blue-500">
                <CardHeader className="pb-3">
                  <div
                    className={`w-12 h-12 bg-${category.color}-100 dark:bg-${category.color}-900 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                  >
                    <category.icon className={`w-6 h-6 text-${category.color}-600 dark:text-${category.color}-400`} />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill) => {
                    const skillInfo = getSkillLevel(skill.level)
                    const animatedValue = animatedValues[skill.key as keyof typeof animatedValues] || 0

                    return (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-lg">{skillInfo.icon}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-medium ${skillInfo.color}`}>{skillInfo.label}</span>
                            <span className="text-muted-foreground font-bold">{Math.round(animatedValue)}%</span>
                          </div>
                        </div>
                        <div className="relative">
                          <Progress value={animatedValue} className="h-3 bg-slate-200 dark:bg-slate-700" />
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
                        </div>
                        <p className="text-xs text-muted-foreground italic">{skill.description}</p>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Top Skills Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-none">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-2xl font-bold">Core Expertise</h3>
                </div>
                <p className="text-muted-foreground">Primary technologies with highest proficiency</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full animate-spin-slow opacity-20"></div>
                    <div className="relative w-full h-full bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 rounded-full flex items-center justify-center">
                      <span className="text-3xl">🐍</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-lg mb-1">Python</h4>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-2xl font-bold text-green-600">90%</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Backend, AI/ML, Automation</p>
                </div>

                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse opacity-20"></div>
                    <div className="relative w-full h-full bg-gradient-to-r from-yellow-100 to-orange-200 dark:from-yellow-900 dark:to-orange-800 rounded-full flex items-center justify-center">
                      <span className="text-3xl">⚡</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-lg mb-1">JavaScript</h4>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-blue-500" />
                    <span className="text-2xl font-bold text-blue-600">85%</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Frontend, React, Node.js</p>
                </div>

                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full animate-bounce opacity-20"></div>
                    <div className="relative w-full h-full bg-gradient-to-r from-indigo-100 to-purple-200 dark:from-indigo-900 dark:to-purple-800 rounded-full flex items-center justify-center">
                      <span className="text-3xl">🗄️</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-lg mb-1">SQL</h4>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-purple-500" />
                    <span className="text-2xl font-bold text-purple-600">80%</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Database Design, Optimization</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-xl font-semibold mb-6">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => {
              const skillInfo = getSkillLevel(tech.level)
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.03 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="cursor-pointer group"
                >
                  <div
                    className={`${tech.color} px-4 py-3 rounded-xl flex items-center gap-3 hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-700`}
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform">{tech.icon}</span>
                    <div className="text-left">
                      <div className="font-medium text-sm flex items-center gap-2">
                        {tech.name}
                        <span className="text-xs">{skillInfo.icon}</span>
                      </div>
                      <div className="text-xs opacity-75">
                        {tech.level}% • {skillInfo.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
