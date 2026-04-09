"use client"

import { motion } from "framer-motion"

interface SectionHeadingProps {
  number: string
  title: string
}

export function SectionHeading({ number, title }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex items-center gap-6"
    >
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
        <span className="text-xl md:text-2xl font-mono font-medium text-primary tracking-normal">
          {number}.
        </span>
        {title}
      </h2>
      <div className="flex-1 h-px bg-border/60 max-w-[300px]" />
    </motion.div>
  )
}
