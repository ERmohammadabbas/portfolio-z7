"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDownRight, ArrowUpRight, Code2, Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/ERmohammadabbas/ERmohammadabbas" },
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/mohd-+917017939209a7824a2b9" },
  { name: "GeeksforGeeks", icon: Code2, url: "https://www.geeksforgeeks.org/user/mohdabbas971960176/" },
]

const stats = [
  { value: "11", label: "Projects delivered" },
  { value: "400+", label: "DSA problems solved" },
  { value: "1.5", label: "Years in software" },
]

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

export function Hero() {
  const reduceMotion = useReducedMotion()
  const scrollTo = (section: string) => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section className="hero-shell relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-[#101210] px-5 pb-16 pt-28 text-[#f4f6f1] sm:px-8 lg:px-12 lg:pb-20 lg:pt-32">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-gradient-to-b from-transparent via-[#c4f56b]/10 to-transparent lg:block" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } } }}
          className="relative z-10 order-2 lg:order-1"
        >
          <motion.div variants={reveal} transition={{ duration: 0.65 }} className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#c4f56b]">
            <span className="h-px w-10 bg-[#c4f56b]" />
            Software Engineer · Najibabad, India
          </motion.div>

          <motion.h1 variants={reveal} transition={{ duration: 0.75 }} className="max-w-3xl text-[clamp(3.4rem,8vw,7.2rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-[#f4f6f1]">
            Mohd Abbas<span className="text-[#c4f56b]">.</span>
          </motion.h1>
          <motion.p variants={reveal} transition={{ duration: 0.7 }} className="mt-7 max-w-[38rem] text-xl leading-snug text-[#e7ebdf] sm:text-2xl">
            Thoughtful software for a world that keeps moving.
          </motion.p>
          <motion.p variants={reveal} transition={{ duration: 0.7 }} className="mt-5 max-w-[39rem] text-base leading-7 text-[#9aa394] sm:text-lg sm:leading-8">
            Engineering ideas into impactful digital experiences. I build scalable applications, robust backend architectures, and intelligent automation solutions using Python, Django, React, and modern technologies—transforming complex challenges into efficient, reliable products.
          </motion.p>

          <motion.div variants={reveal} transition={{ duration: 0.7 }} className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex min-h-12 items-center gap-3 border border-[#c4f56b] bg-[#c4f56b] px-5 text-sm font-semibold text-[#141810] transition-colors hover:bg-[#d8f99b]"
            >
              Explore selected projects <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex min-h-12 items-center gap-2 border border-white/15 px-5 text-sm font-medium text-[#f4f6f1] transition-colors hover:border-[#c4f56b]/60 hover:text-[#e7ebdf]"
            >
              <Mail className="h-4 w-4 text-[#c4f56b]" /> Start a conversation
            </button>
          </motion.div>

          <motion.div variants={reveal} transition={{ duration: 0.7 }} className="mt-8 flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                aria-label={link.name}
                className="flex h-9 w-9 items-center justify-center border border-white/10 text-[#9aa394] transition-colors hover:border-[#c4f56b]/50 hover:text-[#c4f56b]"
              >
                <link.icon className="h-4 w-4" />
              </a>
            ))}
            <span className="ml-2 text-xs tracking-wide text-[#788271]">Open to meaningful work</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.8 }}
            className="mt-11 grid max-w-[39rem] grid-cols-3 border-t border-white/15 pt-5"
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className={(index > 0 ? "border-l border-white/15 pl-4 sm:pl-7 " : "") + "pr-3"}>
                <div className="font-serif text-2xl font-semibold tracking-tight text-[#f4f6f1] sm:text-3xl">{stat.value}<span className="text-[#c4f56b]">{index === 2 ? " yrs" : ""}</span></div>
                <div className="mt-1.5 max-w-28 text-[10px] leading-4 tracking-[0.03em] text-[#9aa394] sm:text-xs">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.18, ease: [0.2, 0.75, 0.25, 1] }}
          className="hero-visual order-1 mx-auto w-full max-w-[42rem] lg:order-2"
        >
          <div className="relative mx-auto aspect-square w-full max-w-[39rem]">
            <div className="absolute inset-[4%] rounded-full border border-[#c4f56b]/20" aria-hidden="true" />
            <div className="absolute inset-[10%] rounded-full border border-white/10" aria-hidden="true" />
            <motion.div
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={reduceMotion ? undefined : { duration: 72, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[10%] overflow-hidden rounded-full bg-[#030915] shadow-[0_30px_100px_rgba(0,0,0,0.48)]"
              aria-label="Slowly rotating digital globe"
            >
              <Image
                src="/hero-digital-globe.png"
                alt="Luminous network globe in blue and violet, representing connected software systems"
                fill
                priority
                sizes="(max-width: 1024px) 88vw, 42vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div
              animate={reduceMotion ? undefined : { rotate: -360 }}
              transition={reduceMotion ? undefined : { duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[3%] rounded-full border border-dashed border-[#c4f56b]/20"
              aria-hidden="true"
            />
          </div>
          <div className="mx-auto mt-2 flex max-w-[39rem] items-center justify-between border-t border-white/15 pt-3 text-[9px] uppercase tracking-[0.2em] text-[#788271] sm:text-[10px]">
            <span>Curiosity without borders</span>
            <span className="inline-flex items-center gap-1.5">Scroll to explore <ArrowDownRight className="h-3 w-3" /></span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
