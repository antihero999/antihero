import { Navigation } from "@/components/portfolio/navigation"
import { About } from "@/components/portfolio/about"
import { Footer } from "@/components/portfolio/footer"

export const metadata = {
  title: "About | Georex",
  description: "Learn about Umunnabuike Geoffrey Chibueze A.K.A Georex — full stack developer, background, and values.",
}

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <div className="container mx-auto px-6 lg:px-12 pt-28 page-in">
          <About />
        </div>
      </main>
      <Footer />
    </>
  )
}
