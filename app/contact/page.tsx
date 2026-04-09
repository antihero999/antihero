import { Navigation } from "@/components/portfolio/navigation"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"

export const metadata = {
  title: "Contact | Georex",
  description: "Get in touch with Umunnabuike Geoffrey Chibueze A.K.A Georex for projects, collaborations, or just to say hi.",
}

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <div className="container mx-auto px-6 lg:px-12 pt-28 page-in">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}
