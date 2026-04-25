import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import HowItWorks from "@/components/how-it-works"
import HealthBenefits from "@/components/health-benefits"
import Testimonials from "@/components/testimonials"
import Comparison from "@/components/comparison"
import Pricing from "@/components/pricing"
import CTASection from "@/components/cta-section"
import FAQ from "@/components/faq"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF8]">
      <Header />
      <HeroSection />
      <HowItWorks />
      <HealthBenefits />
      <Testimonials />
      <Comparison />
      <Pricing />
      <CTASection />
      <FAQ />
      <Footer />
    </main>
  )
}
