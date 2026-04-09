"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <SectionHeading number="01" title="About" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="mt-12 max-w-2xl relative z-10"
      >
        <div className="prose prose-lg dark:prose-invert">
          <p className="text-foreground/80 leading-relaxed">
            Hello! I&apos;m Geoffrey, a young developer who enjoys building things that live on the internet. My interest in development started back in 2022 when I first dove into editing code and figuring out how digital structures come together. 
          </p>

          <p className="text-foreground/80 leading-relaxed mt-4">
            Fast-forward to today, and I&apos;ve had the privilege of working on a variety of amazing projects. My main focus these days is continuous learning and building accessible, inclusive digital experiences.
          </p>

          <p className="text-foreground/80 leading-relaxed mt-4">
            When I&apos;m not at the computer, I&apos;m usually hanging out with friends, reading, or discovering new hobbies.
          </p>
        </div>
      </motion.div>

      {/* Decorative background element */}
      <motion.div
        initial={{ opacity: 0, x: 50, rotate: 12 }}
        whileInView={{ opacity: 0.5, x: 0, rotate: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute -right-[10%] top-20 -z-10 hidden lg:block text-foreground/10"
      >
        <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="9" y1="21" x2="9" y2="9"></line>
        </svg>
      </motion.div>
    </section>
  )
}
