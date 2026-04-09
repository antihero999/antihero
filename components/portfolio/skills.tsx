"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"

const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend & Systems",
    skills: ["Node.js", "Python"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["Git", "Vercel"],
  },
  {
    title: "Architecture & Tools",
    skills: ["Figma"],
  },
]

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <SectionHeading number="02" title="Expertise" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12"
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.title}
            variants={itemVariants}
            className="space-y-5 p-6 rounded-2xl glass card-hover"
          >
            <div className="flex items-center gap-3">
              <div className="h-1 w-6 bg-primary rounded-full" />
              <h3 className="text-lg font-semibold tracking-tight">
                {category.title}
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2 pt-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="skill-pill"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
