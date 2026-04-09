"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Mail, MapPin, Calendar, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { SectionHeading } from "./section-heading"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24">
      <SectionHeading number="05" title="Get In Touch" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8"
      >
        {/* Contact info */}
        <div className="space-y-10 lg:pr-12">
          <div>
            <h3 className="text-3xl font-bold mb-6 tracking-tight">
              Let&apos;s build something <span className="text-primary italic">great</span> together
            </h3>
            <p className="text-foreground/70 leading-relaxed text-lg">
              Although I&apos;m not currently looking for any new opportunities, my inbox is always open. Whether you have a question, want to collaborate, or just want to say hi, I&apos;ll try my best to get back to you!
            </p>
          </div>

          <div className="space-y-6">
            <a
              href="mailto:georex642@gmail.com"
              className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors group"
            >
              <span className="flex items-center justify-center size-12 rounded-full glass shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-primary/10">
                <Mail className="size-5" />
              </span>
              <span className="font-mono">georex642@gmail.com</span>
            </a>

            <div className="flex items-center gap-4 text-foreground/80 group">
              <span className="flex items-center justify-center size-12 rounded-full glass shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-primary/10">
                <MapPin className="size-5" />
              </span>
              <span className="font-mono">Global Remote</span>
            </div>

            <div className="flex items-center gap-4 text-foreground/80 group">
              <span className="flex items-center justify-center size-12 rounded-full glass shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-primary/10">
                <Calendar className="size-5" />
              </span>
              <span className="font-mono">
                <span className="text-primary/90 font-medium">Available</span> for select projects
              </span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="glass card-hover border border-border/50 rounded-2xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow for the glass card */}
          <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -z-10 mix-blend-screen opacity-50 pointer-events-none" />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <div className="size-20 rounded-full flex items-center justify-center mb-6 bg-primary/10 text-primary">
                <CheckCircle2 className="size-10" />
              </div>
              <h4 className="text-2xl font-bold mb-3 tracking-tight">Message Sent!</h4>
              <p className="text-foreground/70 mb-8 max-w-sm">
                Thank you for reaching out. I&apos;ll review your message and get back to you shortly.
              </p>
              <Button
                variant="outline"
                className="rounded-full shadow-sm hover:bg-secondary transition-all px-8"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground/70 uppercase tracking-widest pl-1">Name</label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  className="pro-input bg-background/50 border-border/60 rounded-xl h-12"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground/70 uppercase tracking-widest pl-1">Email</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="pro-input bg-background/50 border-border/60 rounded-xl h-12"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground/70 uppercase tracking-widest pl-1">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or just say hi..."
                  rows={4}
                  required
                  className="pro-input bg-background/50 border-border/60 rounded-xl resize-none py-4"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-xl h-12 shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all duration-300 group"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 font-medium tracking-wide">
                    Say Hello
                    <Send className="size-4 ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                )}
              </Button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  )
}
