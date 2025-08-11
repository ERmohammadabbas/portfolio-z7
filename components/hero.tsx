"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, MapPin, Phone, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Mohd Abbas
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Python Full Stack Developer | AI Enthusiast | Open Source Contributor
              </motion.p>
            </div>

            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Badge variant="secondary" className="text-sm">
                Python
              </Badge>
              <Badge variant="secondary" className="text-sm">
                Django
              </Badge>
              <Badge variant="secondary" className="text-sm">
                React.js
              </Badge>
              <Badge variant="secondary" className="text-sm">
                AI/ML
              </Badge>
              <Badge variant="secondary" className="text-sm">
                AWS
              </Badge>
            </motion.div>

            <motion.div
              className="space-y-3 text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Fazalpur Khas, Najibabad, Uttar Pradesh, India – 246763</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91-9719601762</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>mohdabbas971960176@gmail.com</span>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Mail className="w-4 h-4 mr-2" />
                Get In Touch
              </Button>
              <Button
                variant="outline"
                className="group bg-transparent"
                onClick={() => window.open("https://github.com/ERmohammadabbas/ERmohammadabbas", "_blank")}
              >
                <Github className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                GitHub
              </Button>
              <Button
                variant="outline"
                className="group bg-transparent"
                onClick={() => window.open("https://www.linkedin.com/in/mohd-+917017939209a7824a2b9", "_blank")}
              >
                <Linkedin className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                LinkedIn
              </Button>
              <Button
                variant="outline"
                className="group bg-transparent"
                onClick={() =>
                  window.open(
                    "https://www.geeksforgeeks.org/user/mohdabbas971960176/?_gl=1*2qmsev*_up*MQ..*_gs*MQ..&gclid=Cj0KCQjwqebEBhD9ARIsAFZMbfzgFaHAJOis-nAQ6gKshGNXL3caevNXo6IoTEK4qtTmZCToL5vjvTcaAlfdEALw_wcB&gbraid=0AAAAAC9yBkAvwz0HQutayw8HD_xi3I_pM",
                    "_blank",
                  )
                }
              >
                <ExternalLink className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                GeeksforGeeks
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-2xl flex items-center justify-center border-4 border-white dark:border-slate-600 shadow-2xl overflow-hidden">
                <Image
                  src="/coding-desktop-setup.png"
                  alt="Coding Desktop Setup"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
