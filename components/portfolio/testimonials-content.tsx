"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, ThumbsUp, Flame, MessageSquare, Send, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Testimonial {
  id: string
  name: string
  comment: string
  date: string
  reactions: {
    heart: number
    like: number
    fire: number
  }
}

const initialTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Faith Oghenero",
    comment: "Geoffrey is an exceptional developer. He took our rough ideas and turned them into a stunning, high-performance web application. Truly impressed with his attention to detail!",
    date: "April 5, 2024",
    reactions: { heart: 12, like: 8, fire: 5 }
  },
  {
    id: "2",
    name: "David Smith",
    comment: "The animations and overall UI design are top-notch. It's rare to find a developer who understands both the technical and creative aspects so well. Highly recommended!",
    date: "March 28, 2024",
    reactions: { heart: 9, like: 15, fire: 7 }
  }
]

export function TestimonialsContent() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials)
  const [newName, setNewName] = useState("")
  const [newComment, setNewComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("georex_testimonials")
    if (saved) {
      setTestimonials(JSON.parse(saved))
    }
  }, [])

  // Save to local storage when testimonials change
  useEffect(() => {
    localStorage.setItem("georex_testimonials", JSON.stringify(testimonials))
  }, [testimonials])

  const handleReaction = (id: string, type: keyof Testimonial["reactions"]) => {
    setTestimonials(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          reactions: {
            ...t.reactions,
            [type]: t.reactions[type] + 1
          }
        }
      }
      return t
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim() || !newComment.trim()) return

    setIsSubmitting(true)
    
    // Simulate API delay
    setTimeout(() => {
      const nextTestimonial: Testimonial = {
        id: Math.random().toString(36).substring(2, 9),
        name: newName,
        comment: newComment,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        reactions: { heart: 0, like: 0, fire: 0 }
      }

      setTestimonials(prev => [nextTestimonial, ...prev])
      setNewName("")
      setNewComment("")
      setIsSubmitting(false)
    }, 800)
  }

  return (
    <div className="py-24 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
        >
          Community <span className="gradient-text">Feedback</span>
        </motion.h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          I value every bit of feedback. Hear what others have to say about working with me, or leave your own mark below.
        </p>
      </div>

      {/* Form Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card mb-20 p-8 rounded-2xl border border-border/50 shadow-2xl overflow-hidden relative"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <MessageSquare className="size-5 text-primary" />
          Leave a Satisfaction Note
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-muted-foreground ml-1">Your Name</label>
              <input
                id="name"
                type="text"
                placeholder="Geoffrey Chibueze"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="comment" className="text-sm font-medium text-muted-foreground ml-1">Your Feedback</label>
            <textarea
              id="comment"
              placeholder="What was your experience working with me?"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={4}
              className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              required
            />
          </div>
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full md:w-auto px-8 py-6 rounded-xl group relative overflow-hidden transition-all active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              {isSubmitting ? "Posting..." : "Post Satisfactory Note"}
              {!isSubmitting && <Send className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
            </span>
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Button>
        </form>
      </motion.div>

      {/* Testimonials List */}
      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ delay: index * 0.05 }}
              className="glass-card p-6 md:p-8 rounded-2xl border border-border/40 hover:border-primary/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <User className="size-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground leading-none">{t.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{t.date}</p>
                  </div>
                </div>
              </div>

              <p className="text-foreground/80 leading-relaxed text-balance italic">
                &quot;{t.comment}&quot;
              </p>

              <div className="mt-8 flex items-center gap-4">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest mr-2">Reactions</span>
                <ReactionButton 
                  icon={Heart} 
                  count={t.reactions.heart} 
                  color="text-red-500" 
                  onClick={() => handleReaction(t.id, 'heart')}
                  label="Love"
                />
                <ReactionButton 
                  icon={ThumbsUp} 
                  count={t.reactions.like} 
                  color="text-blue-500" 
                  onClick={() => handleReaction(t.id, 'like')}
                  label="Like"
                />
                <ReactionButton 
                  icon={Flame} 
                  count={t.reactions.fire} 
                  color="text-orange-500" 
                  onClick={() => handleReaction(t.id, 'fire')}
                  label="Fire"
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

function ReactionButton({ icon: Icon, count, color, onClick, label }: any) {
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    setClicked(true)
    onClick()
    setTimeout(() => setClicked(false), 300)
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-border/50 hover:border-border transition-all hover:bg-secondary active:scale-90",
        clicked && "ring-2 ring-primary/20"
      )}
      aria-label={label}
    >
      <motion.div
        animate={clicked ? { scale: [1, 1.4, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <Icon className={cn("size-4 transition-colors", count > 0 ? color : "text-muted-foreground")} fill={count > 0 ? "currentColor" : "none"} />
      </motion.div>
      <span className="text-xs font-medium tabular-nums">{count}</span>
    </button>
  )
}
