"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"

const experiences = [
  {
    period: "2024 - Present",
    role: "Front-end Web Developer & UI/UX Designer",
    company: "Nexis.ng",
    companyUrl: "#", // Add URL if available
    description:
      "Developing and maintaining client-facing applications, and collaborating with teams to design and implement responsive, user-friendly interfaces.",
    technologies: ["React", "UI/UX Design", "Frontend Development"],
    highlights: [
      "Built and optimized interactive user interfaces",
      "Designed layouts focusing on user experience",
      "Ensured accessibility and high performance across devices",
    ],
  },
  {
    period: "2022 - Present",
    role: "Game Developer & Video Editor",
    company: "Georex innovations",
    companyUrl: "#", // Add URL if available
    description:
      "Created engaging game experiences and produced high-quality video content for various projects.",
    technologies: ["Game Development", "Video Editing", "Content Creation"],
    highlights: [
      "Developed captivating gameplay mechanics and levels",
      "Edited and produced promotional and engaging video content",
      "Managed asset pipelines and project workflows",
    ],
  },
]

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <SectionHeading number="04" title="Where I've Worked" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-16 relative mx-auto max-w-4xl"
      >
        {/* Timeline line */}
        <div className="absolute left-0 md:left-32 top-0 bottom-0 w-px timeline-line hidden md:block opacity-50" />

        <div className="space-y-16">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.period}
              variants={itemVariants}
              className="relative group md:pr-12 md:pl-48"
            >
              {/* Timeline Dot */}
              <div className="absolute left-32 w-3 h-3 rounded-full bg-primary ring-4 ring-background hidden md:block -translate-x-[6px] top-1.5 transition-transform duration-300 group-hover:scale-125" />

              <div className="flex flex-col md:flex-row md:items-start md:gap-0">
                <div className="md:absolute left-0 md:w-28 mt-1 mb-4 md:mb-0">
                  <span className="text-sm font-mono text-muted-foreground uppercase tracking-wider group-hover:text-primary transition-colors duration-300">
                    {exp.period}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground mb-1">
                    {exp.role}{" "}
                    <span className="text-primary font-normal">
                      @{" "}
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline"
                      >
                        {exp.company}
                      </a>
                    </span>
                  </h3>

                  <p className="text-foreground/70 leading-relaxed mb-5 mt-3 text-sm md:text-base">
                    {exp.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-foreground/80 text-sm md:text-base">
                        <span className="mt-1.5 shrink-0 text-primary">
                          <svg className="size-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                        <span className="leading-snug">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="skill-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
