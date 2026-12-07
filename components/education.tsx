"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, GraduationCap, MapPin } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"

export function Education() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <SectionIntro alignment="left" eyebrow="ACADEMIC FOUNDATION" title="Education" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <Card className="overflow-hidden rounded-sm border-white/[0.08] bg-[#171b17] text-white shadow-none">
            <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4 sm:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#c4f56b]/10 text-[#c4f56b]">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold sm:text-xl">B.Tech in Computer Science Engineering</h3>
                  <p className="mt-1 text-sm text-slate-400">Dev Bhoomi Uttarakhand University</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#c4f56b]" />2022–2026</span>
                    <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#c4f56b]" />Dehradun, Uttarakhand</span>
                  </div>
                </div>
              </div>
              <Badge className="w-fit border border-[#c4f56b]/20 bg-[#c4f56b]/10 px-3 py-1 text-[#d8f99b] hover:bg-[#c4f56b]/10">Completed</Badge>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
