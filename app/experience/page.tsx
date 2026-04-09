import { Navigation } from "@/components/portfolio/navigation"
import { Experience } from "@/components/portfolio/experience"
import { Footer } from "@/components/portfolio/footer"

export const metadata = {
  title: "Experience | Georex",
  description: "Umunnabuike Geoffrey Chibueze A.K.A Georex's work history and professional experience.",
}

export default function ExperiencePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <div className="container mx-auto px-6 lg:px-12 pt-28 page-in">
          <Experience />
        </div>
      </main>
      <Footer />
    </>
  )
}
