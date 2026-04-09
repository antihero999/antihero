"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ScrambledText } from "@/components/ui/text-scramble"
import { RainingLettersBackground } from "@/components/ui/raining-letters"

const WhatsappIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
)

const socialLinks = [
  { icon: WhatsappIcon, href: "https://wa.me/2347065356471", label: "WhatsApp" },
  { icon: Mail,         href: "mailto:georex642@gmail.com", label: "Email" },
]

export function Hero() {
  const [greeting, setGreeting] = useState("Hello")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12)      setGreeting("Good morning")
    else if (hour < 18) setGreeting("Good afternoon")
    else                setGreeting("Good evening")
  }, [])

  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
      <RainingLettersBackground />
      {/* Subtle modern background gradient accent */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      <div className="max-w-3xl z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-secondary border border-border"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{greeting}, I&apos;m</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight min-h-[1.5em] lg:min-h-[1.2em]"
        >
          <span className="gradient-text">
            <ScrambledText phrases={[
              "Geoffrey Chibueze",
              "Digital Creative"
            ]} />
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl lg:text-4xl font-semibold mt-4 text-muted-foreground"
        >
          Crafting sophisticated web experiences
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl text-pretty"
        >
          I am a Full Stack Developer specializing in building exceptional digital experiences. I focus on creating scalable, accessible, and elegantly designed applications that solve real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300">
            <Link href="/contact">Get in Touch</Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="rounded-full hover:bg-secondary/80 transition-all duration-300">
            <Link href="/projects">View Projects</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-14 flex items-center gap-6"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
              aria-label={link.label}
            >
              <link.icon className="size-5" />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute right-[5%] top-1/4 -z-10 hidden lg:block opacity-40 float"
      >
        <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" className="text-foreground/10" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90.1,-16.3,87.6,-1.5C85.1,13.4,77.5,26.8,69.1,39.2C60.7,51.6,51.6,63.1,39.6,71.1C27.6,79.1,13.8,83.6,-0.1,83.8C-14,83.9,-28,79.6,-40.4,71.8C-52.8,64,-63.5,52.6,-71.4,39.5C-79.3,26.4,-84.3,11.6,-83.4,-2.7C-82.5,-17,-75.7,-30.9,-65.8,-41.8C-55.9,-52.7,-42.8,-60.7,-29.4,-68.3C-16,-75.9,-2.4,-83.1,11.1,-82.4C24.5,-81.7,30.5,-83.6,44.7,-76.4Z" transform="translate(100 100) scale(1.1)" />
        </svg>
      </motion.div>
    </section>
  )
}
