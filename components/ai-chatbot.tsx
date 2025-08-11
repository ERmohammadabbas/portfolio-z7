"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Bot, Send, User, Minimize2, Maximize2, X, MessageCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hi! I'm Abbas AI Assistant 🤖 I can help you learn about Mohd Abbas's skills, projects, experience, and also solve real programming problems. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const knowledgeBase = {
    personal: {
      name: "Mohd Abbas",
      location: "Fazalpur Khas, Najibabad, Uttar Pradesh, India – 246763",
      phone: "+91-9719601762",
      email: "mohdabbas971960176@gmail.com",
      title: "Python Full Stack Developer | AI Enthusiast | Open Source Contributor",
      education: "B.Tech in CSE from Dev Bhoomi Uttarakhand University (2022–2026)",
      github: "https://github.com/ERmohammadabbas/ERmohammadabbas",
      linkedin: "https://www.linkedin.com/in/mohd-+917017939209a7824a2b9",
      geeksforgeeks:
        "https://www.geeksforgeeks.org/user/mohdabbas971960176/?_gl=1*2qmsev*_up*MQ..*_gs*MQ..&gclid=Cj0KCQjwqebEBhD9ARIsAFZMbfzgFaHAJOis-nAQ6gKshGNXL3caevNXo6IoTEK4qtTmZCToL5vjvTcaAlfdEALw_wcB&gbraid=0AAAAAC9yBkAvwz0HQutayw8HD_xi3I_pM",
    },
    skills: {
      languages: ["Python", "JavaScript", "SQL"],
      webDev: ["Django", "Flask", "React.js", "HTML5", "CSS3", "Bootstrap", "jQuery"],
      aiMl: ["NumPy", "Pandas", "Sklearn", "Matplotlib", "Seaborn", "TensorFlow", "OpenCV"],
      devOps: ["Git", "GitHub", "Postman", "VS Code", "Jupyter", "AWS", "GCP"],
    },
    experience: [
      {
        company: "Bluestock Fintech",
        role: "Software Development Engineer Intern",
        duration: "Dec 2024 – Feb 2025",
        achievements: ["Built REST APIs with 20% faster response times", "Optimized performance by 40%"],
      },
      {
        company: "Prodesk IT",
        role: "Backend Developer Intern",
        duration: "June 2024 – August 2024",
        achievements: ["Developed scalable backend APIs", "Implemented secure authentication systems"],
      },
    ],
    projects: [
      {
        name: "E-commerce Website",
        tech: ["React", "Django", "PostgreSQL", "Stripe"],
        description: "Full-stack e-commerce platform with payment integration",
      },
      {
        name: "AI Chatbot Portfolio Assistant",
        tech: ["OpenAI API", "React", "Flask"],
        description: "AI-powered chatbot for portfolio interaction",
      },
      {
        name: "Video Conferencing App",
        tech: ["WebRTC", "Socket.IO", "Node.js", "React"],
        description: "Real-time video conferencing with screen sharing",
      },
      {
        name: "Diabetes Prediction System",
        tech: ["Python", "Sklearn", "ML"],
        description: "ML model with 83.12% accuracy for healthcare diagnostics",
      },
      {
        name: "School Management System",
        tech: ["Django", "SQLite", "REST API"],
        description: "Role-based school management with automated notifications",
      },
      {
        name: "Face Guard Attendance System",
        tech: ["OpenCV", "Flask", "Python"],
        description: "99% accuracy facial recognition attendance system",
      },
    ],
  }

  const generateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    // Personal information queries
    if (input.includes("name") || input.includes("who is")) {
      return `${knowledgeBase.personal.name} is a ${knowledgeBase.personal.title} from ${knowledgeBase.personal.location}. He's currently pursuing ${knowledgeBase.personal.education}.`
    }

    if (
      input.includes("contact") ||
      input.includes("email") ||
      input.includes("phone") ||
      input.includes("social") ||
      input.includes("profile")
    ) {
      return `You can reach Abbas at:\n📧 ${knowledgeBase.personal.email}\n📞 ${knowledgeBase.personal.phone}\n📍 ${knowledgeBase.personal.location}\n\n🔗 **Social Profiles:**\n• GitHub: ${knowledgeBase.personal.github}\n• LinkedIn: ${knowledgeBase.personal.linkedin}\n• GeeksforGeeks: ${knowledgeBase.personal.geeksforgeeks}`
    }

    // Skills queries
    if (input.includes("skill") || input.includes("technology") || input.includes("tech stack")) {
      return `Abbas has expertise in:\n\n🐍 **Languages**: ${knowledgeBase.skills.languages.join(", ")}\n\n🌐 **Web Development**: ${knowledgeBase.skills.webDev.join(", ")}\n\n🤖 **AI/ML**: ${knowledgeBase.skills.aiMl.join(", ")}\n\n⚙️ **DevOps & Tools**: ${knowledgeBase.skills.devOps.join(", ")}`
    }

    // Experience queries
    if (input.includes("experience") || input.includes("internship") || input.includes("work")) {
      let response = "Abbas has completed 2 internships:\n\n"
      knowledgeBase.experience.forEach((exp, index) => {
        response += `${index + 1}. **${exp.role}** at **${exp.company}** (${exp.duration})\n`
        exp.achievements.forEach((achievement) => {
          response += `   • ${achievement}\n`
        })
        response += "\n"
      })
      return response
    }

    // Projects queries
    if (input.includes("project") || input.includes("portfolio")) {
      let response = "Abbas has built several impressive projects:\n\n"
      knowledgeBase.projects.forEach((project, index) => {
        response += `${index + 1}. **${project.name}**\n   Tech: ${project.tech.join(", ")}\n   ${project.description}\n\n`
      })
      return response
    }

    // Programming help
    if (input.includes("python") && (input.includes("help") || input.includes("code") || input.includes("problem"))) {
      return "I can help you with Python programming! Here are some common solutions:\n\n**Data Structures**: Lists, dictionaries, sets\n**Web Development**: Django, Flask frameworks\n**AI/ML**: NumPy, Pandas, Sklearn\n**APIs**: REST API development\n\nWhat specific Python problem are you facing?"
    }

    if (input.includes("django") || input.includes("web development")) {
      return "Abbas specializes in Django! Here's what he can help with:\n\n• **Models & Database**: ORM, migrations, relationships\n• **Views & URLs**: Function/Class-based views, routing\n• **Templates**: Dynamic HTML rendering\n• **REST APIs**: DRF, serializers, authentication\n• **Deployment**: AWS, GCP hosting\n\nWhat Django concept do you need help with?"
    }

    if (input.includes("machine learning") || input.includes("ml") || input.includes("ai")) {
      return "Abbas has strong ML expertise! He can help with:\n\n🔍 **Data Analysis**: Pandas, NumPy, data preprocessing\n📊 **Visualization**: Matplotlib, Seaborn\n🤖 **Algorithms**: SVM, Random Forest, Neural Networks\n🎯 **Projects**: Diabetes prediction (83.12% accuracy)\n👁️ **Computer Vision**: OpenCV, face recognition\n\nWhat ML problem are you working on?"
    }

    // Database queries
    if (input.includes("database") || input.includes("sql")) {
      return "Abbas can help with database concepts:\n\n• **SQL Queries**: SELECT, JOIN, aggregations\n• **Database Design**: Normalization, relationships\n• **Django ORM**: Models, queries, migrations\n• **PostgreSQL**: Advanced features, optimization\n\nHe's HackerRank SQL certified! What database question do you have?"
    }

    // React/Frontend
    if (input.includes("react") || input.includes("frontend") || input.includes("javascript")) {
      return "Abbas builds modern frontends with:\n\n⚛️ **React.js**: Components, hooks, state management\n🎨 **Styling**: CSS3, Bootstrap, responsive design\n🔗 **Integration**: REST API consumption\n📱 **Mobile**: Responsive, mobile-first design\n\nWhat frontend challenge are you facing?"
    }

    // Career advice
    if (input.includes("career") || input.includes("advice") || input.includes("learning")) {
      return "Based on Abbas's journey:\n\n📚 **Learning Path**: Start with Python → Web frameworks → AI/ML\n💼 **Experience**: Apply for internships early, build projects\n🏆 **Practice**: Solve 250+ DSA problems like Abbas\n🚀 **Projects**: Build full-stack applications\n🤝 **Network**: Contribute to open source\n\nWhat specific career guidance do you need?"
    }

    // Default responses
    const defaultResponses = [
      "I can help you with information about Abbas's skills, projects, experience, or programming questions. Try asking about:\n\n• His technical skills\n• Project details\n• Programming help (Python, Django, ML)\n• Career advice\n• Contact information",
      "Feel free to ask me about Abbas's expertise in Python, Django, React, AI/ML, or any programming problems you're facing!",
      "I'm here to help! You can ask about Abbas's background, technical skills, projects, or get programming assistance.",
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(
      () => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: generateResponse(inputValue),
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const quickQuestions = [
    "What are Abbas's skills?",
    "Tell me about his projects",
    "His work experience?",
    "Help with Python code",
    "Django development tips",
    "Machine learning help",
  ]

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 100 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)]"
          >
            <Card className="shadow-2xl border-0 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <CardTitle className="text-sm font-semibold">Abbas AI Assistant</CardTitle>
                      <p className="text-xs opacity-90">Ask me anything about Abbas!</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsMinimized(!isMinimized)}
                      className="text-white hover:bg-white/20 p-1 h-auto"
                    >
                      {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="text-white hover:bg-white/20 p-1 h-auto"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <AnimatePresence>
                {!isMinimized && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <CardContent className="p-0">
                      {/* Messages */}
                      <div className="h-80 overflow-y-auto p-4 space-y-4">
                        {messages.map((message) => (
                          <div
                            key={message.id}
                            className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[80%] p-3 rounded-lg ${
                                message.type === "user"
                                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                              }`}
                            >
                              <div className="flex items-start gap-2">
                                {message.type === "bot" && (
                                  <Bot className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-600" />
                                )}
                                {message.type === "user" && <User className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                                <div className="text-sm whitespace-pre-line">{message.content}</div>
                              </div>
                            </div>
                          </div>
                        ))}

                        {isTyping && (
                          <div className="flex justify-start">
                            <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg">
                              <div className="flex items-center gap-2">
                                <Bot className="w-4 h-4 text-blue-600" />
                                <div className="flex gap-1">
                                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                  <div
                                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                                    style={{ animationDelay: "0.1s" }}
                                  ></div>
                                  <div
                                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                                    style={{ animationDelay: "0.2s" }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Quick Questions */}
                      {messages.length === 1 && (
                        <div className="p-4 border-t bg-slate-50 dark:bg-slate-900">
                          <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                          <div className="flex flex-wrap gap-1">
                            {quickQuestions.map((question, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900 text-xs"
                                onClick={() => setInputValue(question)}
                              >
                                {question}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Input */}
                      <div className="p-4 border-t">
                        <div className="flex gap-2">
                          <Input
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask about Abbas or get programming help..."
                            className="flex-1"
                          />
                          <Button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim() || isTyping}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
