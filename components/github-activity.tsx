"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, GitBranch, Github, GitPullRequest, Star } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"

const activityTypes = [
  { icon: GitBranch, label: "Repositories", description: "Explore full-stack, backend, and AI projects" },
  { icon: GitPullRequest, label: "Development", description: "Browse commits and ongoing engineering work" },
  { icon: Star, label: "Open source", description: "See projects, tools, and community contributions" },
]

export function GitHubActivity() {
  return (
    <section id="github-activity" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <SectionIntro
              alignment="left"
              eyebrow="OPEN SOURCE & ACTIVITY"
              title="GitHub Activity"
              description="Explore repositories, recent development, and code contributions on my GitHub profile."
            />
          </div>
          <a href="https://github.com/ERmohammadabbas/ERmohammadabbas" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#c4f56b]/25 bg-[#c4f56b]/[0.07] px-4 py-3 text-sm font-semibold text-[#d8f99b] transition-colors hover:bg-[#c4f56b]/[0.13]">
            <Github className="h-4 w-4" /> Visit GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
        <div className="grid gap-4 md:grid-cols-3">
          {activityTypes.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div key={item.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} viewport={{ once: true }}>
                <Card className="h-full rounded-sm border-white/[0.08] bg-[#171b17] text-white transition-colors hover:border-[#c4f56b]/25">
                  <CardContent className="flex items-start gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c4f56b]/10 text-[#c4f56b]"><Icon className="h-5 w-5" /></span>
                    <div><h3 className="font-semibold">{item.label}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{item.description}</p></div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
