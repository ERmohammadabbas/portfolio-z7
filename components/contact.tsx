"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, CheckCircle, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import { SectionIntro } from "@/components/section-intro"
import { submitContactForm } from "@/app/actions/contact"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "mohdabbas971960176@gmail.com",
      description: "For project and professional inquiries",
      color: "text-[#c4f56b]",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91-9719601762",
      description: "Call or message for a discussion",
      color: "text-[#c4f56b]",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Fazalpur Khas, Najibabad",
      description: "Uttar Pradesh, India - 246763",
      color: "text-[#c4f56b]",
    },
  ]

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: "" })

    try {
      const result = await submitContactForm(formData)

      if (result.success) {
        setSubmitStatus({
          type: "success",
          message: result.message || "Message sent successfully!",
        })
        // Reset form
        const form = document.getElementById("contact-form") as HTMLFormElement
        if (form) form.reset()
      } else {
        setSubmitStatus({
          type: "error",
          message: result.error || "Something went wrong. Please try again.",
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-4xl sm:mb-16"
        >
          <SectionIntro
            eyebrow="CONTACT"
            title="Let's Work Together"
            description="Share your goals, requirements, and timeline. I’ll follow up to discuss a practical technical approach for your product."
          />
        </motion.div>

        <div className="grid items-stretch lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-full space-y-6 lg:space-y-8"
          >
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 md:gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#252d21] sm:h-10 sm:w-10 md:h-12 md:w-12">
                        <info.icon className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 ${info.color}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-xs sm:text-sm md:text-base">{info.title}</h3>
                        <p className="text-xs sm:text-sm font-medium text-muted-foreground break-words">{info.value}</p>
                        <p className="text-xs text-muted-foreground hidden sm:block">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Contact Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-r from-[#171b17] to-[#20251f] dark:from-[#171b17] dark:to-[#20251f] border-none">
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <h3 className="font-semibold mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#c4f56b]" />
                    Quick Contact
                  </h3>
                  <div className="space-y-2 sm:space-y-3">
                    <Button
                      className="w-full justify-start border-[#2b3129] bg-[#20251f] py-2 text-xs text-[#f4f6f1] hover:bg-[#252d21] sm:py-3 sm:text-sm"
                      onClick={() => window.open("mailto:mohdabbas971960176@gmail.com", "_blank")}
                    >
                      <Mail className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-[#c4f56b]" />
                      Send Email
                    </Button>
                    <Button
                      className="w-full justify-start border-[#2b3129] bg-[#20251f] py-2 text-xs text-[#f4f6f1] hover:bg-[#252d21] sm:py-3 sm:text-sm"
                      onClick={() =>
                        window.open(
                          "https://wa.me/919719601762?text=Hi Abbas! I'm interested in discussing a project with you.",
                          "_blank",
                        )
                      }
                    >
                      <Phone className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-[#c4f56b]" />
                      WhatsApp
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 sm:mt-3 text-center">
                    Please include your preferred time and a short note about your inquiry.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-full lg:col-span-2"
          >
            <Card className="h-full flex flex-col">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-xl sm:text-2xl flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#c4f56b]" />
                  Send me a message
                </CardTitle>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Tell me what you’re building and how to reach you. I’ll review your message and respond as soon as I can.
                </p>
              </CardHeader>
              <CardContent className="flex-1 space-y-4 sm:space-y-6 p-4 sm:p-6 pt-0">
                {/* Status Messages */}
                {submitStatus.type && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg flex items-center gap-3 ${
                      submitStatus.type === "success"
                        ? "border border-[#c4f56b]/30 bg-[#c4f56b]/10 text-[#c4f56b]"
                        : "border border-red-500/30 bg-red-500/10 text-red-300"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    )}
                    <p className="text-sm">{submitStatus.message}</p>
                  </motion.div>
                )}

                <form id="contact-form" action={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Name *</label>
                      <Input
                        name="name"
                        placeholder="Your full name"
                        className="border-[#3a4335] bg-[#20251f] text-[#f4f6f1] placeholder:text-[#899282] focus-visible:border-[#c4f56b] focus-visible:ring-[#c4f56b]/25"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email *</label>
                      <Input
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="border-[#3a4335] bg-[#20251f] text-[#f4f6f1] placeholder:text-[#899282] focus-visible:border-[#c4f56b] focus-visible:ring-[#c4f56b]/25"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone</label>
                      <Input
                        name="phone"
                        placeholder="+91 9876543210"
                        className="border-[#3a4335] bg-[#20251f] text-[#f4f6f1] placeholder:text-[#899282] focus-visible:border-[#c4f56b] focus-visible:ring-[#c4f56b]/25"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Project Type</label>
                      <select
                        name="projectType"
                        className="w-full rounded-lg border border-[#3a4335] bg-[#20251f] px-3 py-2 text-sm text-[#f4f6f1] focus:border-[#c4f56b] focus:outline-none focus:ring-2 focus:ring-[#c4f56b]/25"
                        disabled={isSubmitting}
                      >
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
                    <select
                      name="budget"
                      className="w-full rounded-lg border border-[#3a4335] bg-[#20251f] px-3 py-2 text-sm text-[#f4f6f1] focus:border-[#c4f56b] focus:outline-none focus:ring-2 focus:ring-[#c4f56b]/25"
                      disabled={isSubmitting}
                    >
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
                      name="message"
                      placeholder="Tell me about your project, requirements, timeline, and any specific technologies you have in mind..."
                      rows={6}
                      className="border-[#3a4335] bg-[#20251f] text-[#f4f6f1] placeholder:text-[#899282] focus-visible:border-[#c4f56b] focus-visible:ring-[#c4f56b]/25"
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="newsletter"
                      name="newsletter"
                      className="mt-1 rounded accent-[#c4f56b]"
                      disabled={isSubmitting}
                    />
                    <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                      I'd like to receive updates about your latest projects and tech insights
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#c4f56b] py-4 text-[#141810] hover:bg-[#d5fa91] sm:py-6"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    <div className="flex items-center justify-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Responses are sent by email</span>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
