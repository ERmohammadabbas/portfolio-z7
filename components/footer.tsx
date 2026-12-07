"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code,
  Heart,
  ArrowUp,
  ExternalLink,
  Download,
  Calendar,
} from "lucide-react"
import { motion } from "framer-motion"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/ERmohammadabbas/ERmohammadabbas",
      color: "hover:text-[#c4f56b]",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/mohd-+917017939209a7824a2b9",
      color: "hover:text-[#c4f56b]",
    },
    {
      name: "GeeksforGeeks",
      icon: Code,
      url: "https://www.geeksforgeeks.org/user/mohdabbas971960176/?_gl=1*2qmsev*_up*MQ..*_gs*MQ..&gclid=Cj0KCQjwqebEBhD9ARIsAFZMbfzgFaHAJOis-nAQ6gKshGNXL3caevNXo6IoTEK4qtTmZCToL5vjvTcaAlfdEALw_wcB&gbraid=0AAAAAC9yBkAvwz0HQutayw8HD_xi3I_pM",
      color: "hover:text-[#c4f56b]",
    },
  ]

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Achievements", href: "#certifications" },
    { name: "Education", href: "#education" },
    { name: "GitHub", href: "#github-activity" },
    { name: "Contact", href: "#contact" },
  ]

  const services = [
    "Full Stack Development",
    "AI/ML Solutions",
    "Web Applications",
    "API Development",
    "Database Design",
    "System Architecture",
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-[#101210] text-white relative overflow-hidden border-t border-white/[0.08]">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10"></div>

      {/* Main Footer Content */}
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#c4f56b]">
                Mohd Abbas
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Full Stack Engineer building dependable web products, backend services, and AI-enabled applications with Python, Django, and React.
              </p>
            </div>

            {/* Status Badge */}
            <Badge className="border-[#c4f56b]/30 bg-[#c4f56b]/[0.06] text-[#c4f56b]">Open to professional conversations</Badge>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-4 h-4 text-[#c4f56b]" />
                <span className="text-sm">Fazalpur Khas, Najibabad, UP</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-4 h-4 text-[#c4f56b]" />
                <span className="text-sm">+91-9719601762</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-4 h-4 text-[#c4f56b]" />
                <span className="text-sm">mohdabbas971960176@gmail.com</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#c4f56b] transition-colors duration-300 text-sm flex items-center gap-2 group"
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="text-gray-300 text-sm flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#c4f56b]"></div>
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Let's Connect</h4>

              {/* Social Links */}
              <div className="flex gap-4 mb-6">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-full border border-[#2b3129] bg-[#171b17] p-3 backdrop-blur-sm transition-all duration-300 hover:bg-[#20251f] ${link.color}`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <link.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Button
                className="w-full border-0 bg-[#c4f56b] text-[#141810] hover:bg-[#d5fa91]"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Mail className="w-4 h-4 mr-2" />
                Hire Me
              </Button>

              <Button
                variant="outline"
                className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                onClick={() =>
                  window.open("https://drive.google.com/file/d/1LNBQlpvheGscCF9HFU3PU4E3og-6McWj/view", "_blank")
                }
              >
                <Download className="w-4 h-4 mr-2" />
                View Resume
              </Button>
            </div>

            {/* Availability */}
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-[#c4f56b]" />
                <span className="text-sm font-medium text-white">Next Available</span>
              </div>
              <p className="text-xs text-gray-300">For project inquiries, use the contact form or email.</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <span>© {currentYear} Mohd Abbas. Made with</span>
              <Heart className="w-4 h-4 text-[#c4f56b] fill-current" />
              <span>Full-stack development · Django · React</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-gray-400 text-xs">Portfolio · 2026</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToTop}
                className="text-gray-300 hover:text-white hover:bg-white/10"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        className="fixed bottom-20 right-8 z-40 rounded-full bg-[#c4f56b] p-3 text-[#141810] shadow-lg transition-all duration-300 hover:bg-[#d5fa91] hover:shadow-xl"
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  )
}
