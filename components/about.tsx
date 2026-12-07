"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Code, Trophy, Target } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-4xl"
        >
          <SectionIntro
            eyebrow="PROFILE"
            title="About Me"
            description={
              <>
                I’m a full-stack software engineer focused on <span className="text-[#f4f6f1]">building dependable web products and backend systems.</span> My work
                spans Django and React applications, REST API integrations, database performance, cloud deployments, and
                applied AI—turning product requirements into maintainable software that solves practical problems.
              </>
            }
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="group h-full border-[#2b3129] bg-[#171b17] text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#c4f56b]/35 hover:bg-[#191d18] hover:shadow-[0_18px_48px_rgba(0,0,0,0.22)]">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                  <GraduationCap className="h-6 w-6 text-[#c4f56b]" />
                </div>
                <h3 className="mb-2 text-base font-semibold tracking-tight">Education</h3>
                <p className="mb-2 text-sm font-medium text-[#e7ebdf]">B.Tech in CSE</p>
                <p className="text-xs leading-5 text-muted-foreground">Dev Bhoomi Uttarakhand University</p>
                <Badge variant="outline" className="mt-2">
                  2022–2026
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="group h-full border-[#2b3129] bg-[#171b17] text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#c4f56b]/35 hover:bg-[#191d18] hover:shadow-[0_18px_48px_rgba(0,0,0,0.22)]">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                  <Code className="h-6 w-6 text-[#c4f56b]" />
                </div>
                <h3 className="mb-2 text-base font-semibold tracking-tight">Experience</h3>
                <p className="mb-2 text-sm font-medium text-[#e7ebdf]">1.5 Years</p>
                <p className="text-xs leading-5 text-muted-foreground">Full-stack development</p>
                <Badge variant="outline" className="mt-2">
                  1.5 Years
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="group h-full border-[#2b3129] bg-[#171b17] text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#c4f56b]/35 hover:bg-[#191d18] hover:shadow-[0_18px_48px_rgba(0,0,0,0.22)]">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                  <Trophy className="h-6 w-6 text-[#c4f56b]" />
                </div>
                <h3 className="mb-2 text-base font-semibold tracking-tight">Problem Solving</h3>
                <p className="mb-2 text-sm font-medium text-[#e7ebdf]">400+ Problems</p>
                <p className="text-xs leading-5 text-muted-foreground">Data structures &amp; algorithms</p>
                <Badge variant="outline" className="mt-2">
                  Solved
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="group h-full border-[#2b3129] bg-[#171b17] text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#c4f56b]/35 hover:bg-[#191d18] hover:shadow-[0_18px_48px_rgba(0,0,0,0.22)]">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#c4f56b]/10">
                  <Target className="h-6 w-6 text-[#c4f56b]" />
                </div>
                <h3 className="mb-2 text-base font-semibold tracking-tight">Focus Areas</h3>
                <p className="mb-2 text-sm font-medium text-[#e7ebdf]">AI/ML &amp; Web Dev</p>
                <p className="text-xs leading-5 text-muted-foreground">Full Stack Development</p>
                <Badge variant="outline" className="mt-2">
                  Specialized
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
