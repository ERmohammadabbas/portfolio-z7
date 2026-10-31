"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Code, Trophy, Target } from "lucide-react"
import { motion } from "framer-motion"

const highlights = [
  { title: "Education", value: "B.Tech in CSE", detail: "Dev Bhoomi Uttarakhand University · 2022–2026", badge: "In Progress", icon: GraduationCap, color: "blue" },
  { title: "Experience", value: "1.5+ Years", detail: "Full-stack development and software engineering", badge: "2 Roles", icon: Code, color: "green" },
  { title: "Problem Solving", value: "400+ Problems", detail: "LeetCode, GeeksforGeeks, and HackerRank", badge: "Rank 15 at DBUU", icon: Trophy, color: "purple" },
  { title: "Focus Areas", value: "Backend & AI", detail: "Django, APIs, cloud, automation, and intelligent systems", badge: "Specialized", icon: Target, color: "orange" },
]

export function About() {
  return <section id="about" className="py-20 px-4"><div className="container mx-auto max-w-6xl"><motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2><p className="text-muted-foreground text-lg max-w-3xl mx-auto">Results-driven Full Stack Developer with 1.5+ years of hands-on experience designing, developing, and deploying scalable web applications, REST APIs, SaaS platforms, and automation-driven solutions. I work primarily with Python, Django, React.js, SQL, cloud platforms, and AI-enabled workflows.</p></motion.div><div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">{highlights.map((item, index) => <motion.div key={item.title} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: index * 0.1 }} viewport={{ once: true }}><Card className="h-full hover:shadow-lg transition-shadow"><CardContent className="p-6 text-center"><div className={`size-12 bg-${item.color}-100 dark:bg-${item.color}-900 rounded-lg flex items-center justify-center mx-auto mb-4`}><item.icon className={`size-6 text-${item.color}-600 dark:text-${item.color}-400`} /></div><h3 className="font-semibold mb-2">{item.title}</h3><p className="text-sm font-medium mb-2">{item.value}</p><p className="text-xs text-muted-foreground">{item.detail}</p><Badge variant="outline" className="mt-3">{item.badge}</Badge></CardContent></Card></motion.div>)}</div></div></section>
}
