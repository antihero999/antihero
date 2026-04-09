import { Navigation } from "@/components/portfolio/navigation"
import { Projects } from "@/components/portfolio/projects"
import { Footer } from "@/components/portfolio/footer"

export const metadata = {
  title: "Projects | Georex",
  description: "Browse Umunnabuike Geoffrey Chibueze A.K.A Georex's featured and other noteworthy projects.",
}

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <div className="container mx-auto px-6 lg:px-12 pt-28 page-in">
          <Projects />
        </div>
      </main>
      <Footer />
    </>
  )
}
