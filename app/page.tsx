import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Clients } from "@/components/clients"
import { Certifications } from "@/components/certifications"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { AIChatbot } from "@/components/ai-chatbot"
import { Education } from "@/components/education"
import { GitHubActivity } from "@/components/github-activity"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-hidden bg-[#101210] text-[#f4f6f1]">
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="clients">
          <Clients />
        </section>
        <section id="certifications">
          <Certifications />
        </section>
        <section id="education">
          <Education />
        </section>
        <GitHubActivity />
        <section id="contact">
          <Contact />
        </section>
        <AIChatbot />
      </main>
      <Footer />
    </>
  )
}
