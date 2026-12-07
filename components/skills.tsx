"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Cloud, Code2, Database, Layers3, ShieldCheck, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"

const skillGroups = [
  {
    title: "Languages",
    subtitle: "Core programming languages",
    icon: Code2,
    tone: "blue",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Frameworks & Web",
    subtitle: "Applications, interfaces, and APIs",
    icon: Layers3,
    tone: "violet",
    skills: ["Django", "Flask", "FastAPI", "REST APIs", "Microservices", "React.js", "jQuery", "Bootstrap", "HTML", "CSS"],
  },
  {
    title: "AI & Data",
    subtitle: "Intelligent features and data processing",
    icon: Brain,
    tone: "purple",
    skills: ["NumPy", "Pandas", "Matplotlib", "OpenCV", "LangChain", "LangGraph", "Hugging Face", "RAG", "Ollama", "BeautifulSoup"],
  },
  {
    title: "Databases",
    subtitle: "Relational and document data stores",
    icon: Database,
    tone: "cyan",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    title: "Testing & Code Quality",
    subtitle: "Reliable code and automated checks",
    icon: ShieldCheck,
    tone: "emerald",
    skills: ["Unit Testing", "Selenium", "PyTest", "SonarQube", "SonarCloud", "SonarLint"],
  },
  {
    title: "DevOps & Cloud",
    subtitle: "Delivery, infrastructure, and operations",
    icon: Cloud,
    tone: "orange",
    skills: ["Git", "GitHub", "Docker", "Kubernetes", "CI/CD", "Kafka", "Celery", "Redis", "Prometheus", "Grafana", "Kibana", "AWS EC2", "AWS S3", "AWS IAM", "AWS Lambda", "PythonAnywhere", "Postman"],
  },
]

const coreSkills = [
  { name: "Python", level: 90, focus: "Backend · AI/ML · Automation", icon: "PY", color: "bg-[#c4f56b]" },
  { name: "JavaScript", level: 85, focus: "Frontend · React · Node.js", icon: "JS", color: "bg-[#c4f56b]" },
  { name: "SQL", level: 80, focus: "Data modeling · Query optimization", icon: "SQL", color: "bg-[#c4f56b]" },
]

const toneClasses: Record<string, { icon: string; chip: string; ring: string }> = {
  blue: { icon: "bg-[#c4f56b]/10 text-[#d8f99b]", chip: "bg-[#c4f56b]/[0.07] text-[#e7ebdf]", ring: "group-hover:border-[#c4f56b]/40" },
  violet: { icon: "bg-[#c4f56b]/10 text-[#d8f99b]", chip: "bg-[#c4f56b]/[0.07] text-[#e7ebdf]", ring: "group-hover:border-[#c4f56b]/40" },
  purple: { icon: "bg-[#c4f56b]/10 text-[#d8f99b]", chip: "bg-[#c4f56b]/[0.07] text-[#e7ebdf]", ring: "group-hover:border-[#c4f56b]/40" },
  cyan: { icon: "bg-[#c4f56b]/10 text-[#d8f99b]", chip: "bg-[#c4f56b]/[0.07] text-[#e7ebdf]", ring: "group-hover:border-[#c4f56b]/40" },
  emerald: { icon: "bg-[#c4f56b]/10 text-[#d8f99b]", chip: "bg-[#c4f56b]/[0.07] text-[#e7ebdf]", ring: "group-hover:border-[#c4f56b]/40" },
  orange: { icon: "bg-[#c4f56b]/10 text-[#d8f99b]", chip: "bg-[#c4f56b]/[0.07] text-[#e7ebdf]", ring: "group-hover:border-[#c4f56b]/40" },
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#101210] px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-[#c4f56b]/[0.035] blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-white/[0.025] blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-4xl text-center"
        >
          <SectionIntro
            eyebrow="TECHNICAL PRACTICE"
            title="Skills & Technologies"
            description="A versatile toolkit for building modern web applications, intelligent systems, and data-driven products across frontend, backend, cloud, and AI."
          />
        </motion.div>

        <div className="mb-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon
            const tone = toneClasses[group.tone]
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <Card className={`group h-full rounded-2xl border border-[#2b3129] bg-[#171b17] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c4f56b]/35 hover:shadow-[0_18px_48px_rgba(0,0,0,0.22)] ${tone.ring}`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-start gap-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone.icon}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <CardTitle className="text-lg">{group.title}</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">{group.subtitle}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${tone.chip}`}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
        >
          <Card className="overflow-hidden rounded-sm border border-[#c4f56b]/20 bg-gradient-to-br from-[#171b17] via-[#141815] to-[#20251f] text-white shadow-none">
            <CardContent className="p-6 sm:p-9">
              <div className="mb-7 text-center">
                <div className="mb-2 inline-flex items-center justify-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#c4f56b]" />
                  <h3 className="text-2xl font-bold">Core Expertise</h3>
                </div>
                <p className="text-sm text-slate-300">Primary strengths across the projects I build</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {coreSkills.map((skill) => (
                    <div key={skill.name} className="rounded-sm border border-white/10 bg-white/[0.025] p-5 backdrop-blur-sm">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center border border-[#c4f56b]/25 bg-[#c4f56b]/[0.08] text-xs font-semibold tracking-wide text-[#d8f99b]">{skill.icon}</span>
                        <div>
                          <h4 className="font-semibold">{skill.name}</h4>
                          <p className="mt-0.5 text-xs text-slate-300">{skill.focus}</p>
                        </div>
                      </div>
                      <span className="text-lg font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${skill.color}`} style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
