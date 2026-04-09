"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, Folder } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionHeading } from "./section-heading"

const featuredProjects = [
  {
    title: "CloudSync",
    description:
      "A real-time collaboration platform enabling teams to work together seamlessly. Features include live document editing, video conferencing, and team workspaces with deep integrations.",
    tech: ["React", "TypeScript", "WebSocket", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "FinTrack",
    description:
      "A sophisticated personal finance management application with AI-powered insights. Helps users track expenses, set budgets, and achieve financial goals with intelligent automated recommendations.",
    tech: ["Next.js", "Python", "TensorFlow", "Stripe"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "DevHub",
    description:
      "A developer community platform featuring code sharing, technical discussions, and mentorship connections. Built to foster knowledge sharing among developers globally.",
    tech: ["React", "Node.js", "GraphQL", "MongoDB"],
    github: "https://github.com",
    live: "https://example.com",
  },
]

const otherProjects = [
  {
    title: "CLI Workflow Tool",
    description: "A minimal command-line utility for managing daily tasks with local storage and cloud sync.",
    tech: ["Go", "SQLite", "Cobra"],
    github: "https://github.com",
  },
  {
    title: "Weather Interface",
    description: "Beautiful minimal weather widget with location-based forecasts and dynamic visualizations.",
    tech: ["React", "D3.js", "Weather API"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Markdown Studio",
    description: "A distraction-free markdown editor with live preview, syntax highlighting and export options.",
    tech: ["Vue.js", "Electron", "CodeMirror"],
    github: "https://github.com",
  },
  {
    title: "Rate Limiter Pro",
    description: "Redis-based highly scalable rate limiting middleware for enterprise Node.js applications.",
    tech: ["Node.js", "Redis", "TypeScript"],
    github: "https://github.com",
  },
]

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <SectionHeading number="03" title="Selected Work" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-16 space-y-24"
      >
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            variants={itemVariants}
            className={`flex flex-col ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            } gap-8 lg:gap-12 items-center group`}
          >
            {/* Project Image Placeholder */}
            <div className="w-full lg:w-7/12 relative">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden glass shadow-xl transition-all duration-500 group-hover:shadow-primary/10 group-hover:-translate-y-2">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-multiply" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-muted/50 via-muted to-background flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
                   <Folder className="size-20 text-muted-foreground/30" strokeWidth={1} />
                </div>
              </div>
            </div>

            {/* Project Info */}
            <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? "lg:text-left" : "lg:text-right"} relative z-20`}>
              <p className="text-primary text-sm font-mono tracking-wider font-medium mb-2 uppercase">
                Featured Project
              </p>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              
              <div className={`glass p-6 md:p-8 rounded-xl shadow-lg relative ${index % 2 === 0 ? "lg:-ml-12" : "lg:-mr-12"}`}>
                <p className="text-foreground/80 leading-relaxed text-sm md:text-base">
                  {project.description}
                </p>
              </div>

              <div className={`flex flex-wrap gap-3 mt-6 ${index % 2 === 0 ? "" : "lg:justify-end"}`}>
                {project.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                    {tech}
                  </span>
                ))}
              </div>

              <div className={`flex gap-5 mt-8 ${index % 2 === 0 ? "" : "lg:justify-end"}`}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-primary transition-colors hover:-translate-y-1 transform duration-300"
                  aria-label="View source code"
                >
                  <Github className="size-5" />
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-primary transition-colors hover:-translate-y-1 transform duration-300"
                  aria-label="View live site"
                >
                  <ExternalLink className="size-5" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Other projects grid */}
      <div className="mt-32">
        <h3 className="text-2xl font-bold text-center mb-12 tracking-tight">
          Other Noteworthy Projects
        </h3>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {otherProjects.map((project) => (
            <motion.div key={project.title} variants={itemVariants} className="h-full">
              <Card className="h-full glass card-hover flex flex-col justify-between border-transparent">
                <CardHeader>
                  <div className="flex items-start justify-between mb-6">
                    <Folder className="size-10 text-primary stroke-[1.5]" />
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="View source"
                      >
                        <Github className="size-5" />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          aria-label="View live"
                        >
                          <ExternalLink className="size-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-3 tracking-tight">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-foreground/70 leading-relaxed text-sm">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-3 mt-4">
                    {project.tech.map((tech) => (
                      <span key={tech} className="text-xs font-mono text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
