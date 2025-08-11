"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Github, Linkedin, Code, Send, MessageCircle, Globe, Calendar } from "lucide-react"
import { motion } from "framer-motion"

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "mohdabbas971960176@gmail.com",
      description: "Best way to reach me",
      color: "text-red-500",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91-9719601762",
      description: "Available 9 AM - 9 PM IST",
      color: "text-green-500",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Fazalpur Khas, Najibabad",
      description: "Uttar Pradesh, India - 246763",
      color: "text-blue-500",
    },
    {
      icon: Globe,
      title: "Timezone",
      value: "IST (UTC +5:30)",
      description: "Available for global projects",
      color: "text-purple-500",
    },
  ]

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/ERmohammadabbas/ERmohammadabbas",
      color: "hover:text-gray-900 dark:hover:text-white",
      description: "Check out my repositories",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/mohd-+917017939209a7824a2b9",
      color: "hover:text-blue-600",
      description: "Professional network",
    },
    {
      name: "GeeksforGeeks",
      icon: Code,
      url: "https://www.geeksforgeeks.org/user/mohdabbas971960176/?_gl=1*2qmsev*_up*MQ..*_gs*MQ..&gclid=Cj0KCQjwqebEBhD9ARIsAFZMbfzgFaHAJOis-nAQ6gKshGNXL3caevNXo6IoTEK4qtTmZCToL5vjvTcaAlfdEALw_wcB&gbraid=0AAAAAC9yBkAvwz0HQutayw8HD_xi3I_pM",
      color: "hover:text-green-600",
      description: "Coding achievements",
    },
  ]

  const services = [
    "Full Stack Web Development",
    "AI/ML Solutions",
    "API Development & Integration",
    "Database Design & Optimization",
    "Mobile-Responsive Applications",
    "System Architecture Consulting",
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Ready to turn your ideas into reality? Let's discuss your project and create something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 lg:space-y-8"
          >
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${info.color}`} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm sm:text-base">{info.title}</h3>
                        <p className="text-sm font-medium text-muted-foreground break-words">{info.value}</p>
                        <p className="text-xs text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="h-fit">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-xl sm:text-2xl flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  Send me a message
                </CardTitle>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Have a project in mind? Fill out the form below and I'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6 pt-0">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Name *</label>
                    <Input placeholder="Your full name" className="bg-gray-50 dark:bg-gray-900" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email *</label>
                    <Input type="email" placeholder="your.email@example.com" className="bg-gray-50 dark:bg-gray-900" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone</label>
                    <Input placeholder="+1 (555) 000-0000" className="bg-gray-50 dark:bg-gray-900" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Project Type</label>
                    <select className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm">
                      <option>Web Development</option>
                      <option>AI/ML Project</option>
                      <option>Mobile App</option>
                      <option>API Development</option>
                      <option>Consulting</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Budget Range</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm">
                    <option>Under $1,000</option>
                    <option>$1,000 - $5,000</option>
                    <option>$5,000 - $10,000</option>
                    <option>$10,000+</option>
                    <option>Let's discuss</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Project Details *</label>
                  <Textarea
                    placeholder="Tell me about your project, requirements, timeline, and any specific technologies you have in mind..."
                    rows={6}
                    className="bg-gray-50 dark:bg-gray-900"
                  />
                </div>

                <div className="flex items-start gap-2">
                  <input type="checkbox" id="newsletter" className="rounded mt-1" />
                  <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                    I'd like to receive updates about your latest projects and tech insights
                  </label>
                </div>

                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 sm:py-6">
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Send Message
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>I typically respond within 24 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
