"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote, Calendar, MapPin } from "lucide-react"
import { motion } from "framer-motion"

export function Clients() {
  const clients = [
    {
      name: "TechStart Solutions",
      project: "E-commerce Platform",
      review:
        "Abbas delivered an exceptional e-commerce platform with React and Django. The payment integration with Stripe was flawless, and the admin panel exceeded our expectations. Highly professional and skilled developer!",
      rating: 5,
      role: "CTO",
      location: "Mumbai, India",
      date: "December 2024",
      technologies: ["React.js", "Django", "PostgreSQL", "Stripe"],
      avatar: "TS",
    },
    {
      name: "EduTech Innovations",
      project: "School Management System",
      review:
        "The school management system Abbas built for us has revolutionized our operations. The automated notifications and mobile compatibility have saved us 90% of admin work. Outstanding quality and delivery!",
      rating: 5,
      role: "Principal",
      location: "Delhi, India",
      date: "November 2024",
      technologies: ["Django", "SQLite", "REST API", "Bootstrap"],
      avatar: "EI",
    },
    {
      name: "HealthCare Analytics",
      project: "Diabetes Prediction System",
      review:
        "Abbas created a highly accurate ML model for diabetes prediction with 83.12% accuracy. The EDA visualizations and deployment using Pickle made it perfect for our healthcare diagnostics. Excellent work!",
      rating: 5,
      role: "Data Science Lead",
      location: "Bangalore, India",
      date: "October 2024",
      technologies: ["Python", "Sklearn", "Pandas", "Matplotlib"],
      avatar: "HA",
    },
    {
      name: "SecureAttend Corp",
      project: "Face Recognition Attendance",
      review:
        "The face recognition system Abbas developed achieved 99% accuracy with sub-1 second processing. The Flask dashboard and secure authentication system are top-notch. Highly recommend his AI expertise!",
      rating: 5,
      role: "HR Director",
      location: "Pune, India",
      date: "September 2024",
      technologies: ["OpenCV", "Flask", "Python", "SQLite"],
      avatar: "SA",
    },
    {
      name: "ConnectPro Meetings",
      project: "Video Conferencing App",
      review:
        "Abbas built a robust video conferencing platform with WebRTC and Socket.IO. The screen sharing, chat features, and room management work seamlessly. Professional delivery and great communication!",
      rating: 5,
      role: "Product Manager",
      location: "Hyderabad, India",
      date: "August 2024",
      technologies: ["WebRTC", "Socket.IO", "Node.js", "React"],
      avatar: "CP",
    },
    {
      name: "ChatBot Solutions",
      project: "AI Portfolio Assistant",
      review:
        "The AI chatbot Abbas created for our portfolio is incredible! It answers complex queries about projects and provides real-time problem-solving. The OpenAI integration is seamless and user-friendly.",
      rating: 5,
      role: "Founder",
      location: "Gurgaon, India",
      date: "January 2025",
      technologies: ["OpenAI API", "React", "Flask", "NLP"],
      avatar: "CS",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <div className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Client Success Stories
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Trusted by businesses across India to deliver high-quality web applications, AI-powered solutions, and
            innovative software projects. Each collaboration is driven by a deep understanding of client needs, a
            commitment to excellence, and a focus on creating solutions that deliver measurable results and lasting
            impact.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
            <div className="text-gray-600 dark:text-gray-400">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
            <div className="text-gray-600 dark:text-gray-400">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">6+</div>
            <div className="text-gray-600 dark:text-gray-400">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">5.0</div>
            <div className="text-gray-600 dark:text-gray-400">Average Rating</div>
          </div>
        </motion.div>

        {/* Client Reviews */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {clients.map((client, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        {client.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{client.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{client.role}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {[...Array(client.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  {/* Project */}
                  <div className="mb-4">
                    <Badge variant="secondary" className="mb-2">
                      {client.project}
                    </Badge>
                  </div>

                  {/* Review */}
                  <div className="mb-4">
                    <Quote className="w-5 h-5 text-gray-400 mb-2" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{client.review}</p>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {client.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{client.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{client.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Ready to Start Your Project?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                Join these satisfied clients and let's build something amazing together. From web applications to AI
                solutions, I deliver quality results on time.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Start Your Project Today
              </motion.button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
