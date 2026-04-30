import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { ProjectsSection } from "@/components/projects-section"
import { StudioSection } from "@/components/studio-section"
import { EditorialBreak } from "@/components/editorial-break"
import { RestaurantSection } from "@/components/restaurant-section"
import { ApproachSection } from "@/components/approach-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navigation />
      <Hero />
      <ProjectsSection />
      <EditorialBreak />
      <StudioSection />
      <RestaurantSection />
      <ApproachSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
