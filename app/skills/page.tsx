import { Navigation } from "@/components/portfolio/navigation"
import { Skills } from "@/components/portfolio/skills"
import { Footer } from "@/components/portfolio/footer"

export const metadata = {
  title: "Skills | Georex",
  description: "Explore Umunnabuike Geoffrey Chibueze A.K.A Georex's technical skills and technology stack.",
}

export default function SkillsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <div className="container mx-auto px-6 lg:px-12 pt-28 page-in">
          <Skills />
        </div>
      </main>
      <Footer />
    </>
  )
}
