import { Navigation } from "@/components/portfolio/navigation"
import { TestimonialsContent } from "@/components/portfolio/testimonials-content"
import { Footer } from "@/components/portfolio/footer"

export const metadata = {
  title: "Testimonials | Georex Innovations",
  description: "Read what clients and peers have to say about working with Geoffrey Chibueze.",
}

export default function TestimonialsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        <div className="container mx-auto px-6 lg:px-12">
          <TestimonialsContent />
        </div>
      </main>
      <Footer />
    </>
  )
}
