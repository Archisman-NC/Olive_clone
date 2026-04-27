"use client"

import { Apple, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const positiveIngredients = [
  "Cholesterol-Free",
  "High Fibre",
  "No MSG",
  "Organic Ingredients",
  "Low PFAS",
  "Plant-Based",
  "Gluten-Free",
  "100% Whole Grain",
  "Non-GMO",
  "Rich in Antioxidants",
]

const negativeIngredients = [
  "Artificial Colors",
  "Sodium Nitrite",
  "TBHQ",
  "Monosodium Glutamate",
  "Potassium Sorbate",
  "BHA",
  "Carrageenan",
  "Potassium Bromate",
  "Aspartame",
  "Saccharin",
  "Palm Oil",
  "Sodium Benzoate",
  "Xanthan Gum",
]

export default function HealthBenefits() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#3D4F27] px-4 py-20 md:py-28 md:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section header */}
        <div 
          className={`mb-16 grid items-center gap-8 lg:grid-cols-2 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl text-white md:text-5xl lg:text-6xl text-balance">
            Health Benefits of Using Olive
          </h2>
          <div className="lg:text-right">
            <p className="mb-6 text-lg text-white/80 leading-relaxed">
              Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family&apos;s health.
            </p>
            <Button variant="outline" className="rounded-full border-white bg-transparent px-8 py-6 text-white hover:bg-white hover:text-[#3D4F27] transition-all duration-300 hover:scale-105">
              <Apple className="mr-2 h-5 w-5" />
              Download for iOS
            </Button>
          </div>
        </div>

        {/* Feature cards */}
        <div className="space-y-6">
          {/* Card 1 - Nutritional Clarity */}
          <div 
            className={`grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="p-8 lg:p-12">
              <h3 className="mb-8 font-serif text-3xl text-[#1a1a1a]">Achieve Nutritional Clarity</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Olive breaks down every ingredient into clear, actionable information.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Olive scores products out of 100 based on additives, seedoils, processing level, and detected toxins.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes.
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative bg-[#F5F5F0] p-8 flex flex-col items-center justify-center overflow-hidden">
              {/* Real product images from grocery store */}
              <div className="relative flex items-center justify-center">
                <Image
                  src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop"
                  alt="Person holding grocery products"
                  width={400}
                  height={300}
                  className="rounded-2xl object-cover shadow-lg hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Product rating card overlay */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 mx-auto max-w-xs rounded-xl bg-white p-4 shadow-lg animate-fade-in-up">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nL3qYPY0YzMNtWDqBrca2EKFAjw67U.png" 
                    alt="Straus Ice Cream"
                    className="h-12 w-10 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a]">Straus Ice Cream</h4>
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-2xl font-bold text-[#1a1a1a]">62</span>
                      <span className="text-sm text-[#6b6b6b]">/100</span>
                      <span className="text-sm text-green-600">Good</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 - Proactive Ingredient Filtering */}
          <div 
            className={`grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="p-8 lg:p-12">
              <h3 className="mb-8 font-serif text-3xl text-[#1a1a1a]">Proactive Ingredient Filtering</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Olive flags harmful additives and controversial ingredients before they become mainstream concerns.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Keeps you ahead of potential food safety concerns.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Gives busy parents the confidence to make safer food choices every time.
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-pink-100 via-pink-50 to-pink-100 p-8">
              {/* Animated floating ingredient tags */}
              <div className="relative h-80 overflow-hidden">
                {/* Positive tags - floating animation */}
                {positiveIngredients.map((ingredient, i) => (
                  <div
                    key={`pos-${i}`}
                    className="absolute inline-flex items-center gap-1.5 rounded-full bg-green-100/90 px-3 py-1.5 text-xs font-medium text-green-800 animate-float backdrop-blur-sm"
                    style={{
                      top: `${(i * 30) % 80}%`,
                      left: `${(i * 25 + 5) % 90}%`,
                      animationDelay: `${i * 0.3}s`,
                      animationDuration: `${3 + (i % 3)}s`,
                    }}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {ingredient}
                  </div>
                ))}
                
                {/* Negative tags - floating animation */}
                {negativeIngredients.map((ingredient, i) => (
                  <div
                    key={`neg-${i}`}
                    className="absolute inline-flex items-center gap-1.5 rounded-full bg-red-100/90 px-3 py-1.5 text-xs font-medium text-red-800 animate-float backdrop-blur-sm"
                    style={{
                      top: `${((i * 25) + 10) % 85}%`,
                      left: `${((i * 30) + 15) % 85}%`,
                      animationDelay: `${i * 0.2 + 0.5}s`,
                      animationDuration: `${4 + (i % 2)}s`,
                    }}
                  >
                    <XCircle className="h-3 w-3" />
                    {ingredient}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3 - Real Health Outcomes */}
          <div 
            className={`grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="p-8 lg:p-12">
              <h3 className="mb-8 font-serif text-3xl text-[#1a1a1a]">Real Health Outcomes for Your Family</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Empowers parents to feel more in control of their family&apos;s health.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Delivers personalized suggestions for healthier food choices.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3D4F27]" />
                  <span className="text-[#6b6b6b] leading-relaxed">
                    Promotes long-term well-being through informed, balanced decisions.
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative bg-gradient-to-br from-amber-50 to-amber-100/80 p-8">
              <div className="flex h-full items-center justify-center">
                <div className="relative flex items-center justify-center gap-4">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dsgNoqG2X1zNQ1xLyxOcXn2rQYdQYh.png" 
                    alt="Larabar"
                    className="h-36 w-auto rounded-xl object-cover shadow-lg transform hover:scale-105 hover:-rotate-2 transition-all duration-300"
                  />
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-msjeklyA92Rv4ZMPAHXzPdzUncau0D.png" 
                    alt="Dave's Bread"
                    className="h-40 w-auto rounded-xl object-cover shadow-lg transform hover:scale-105 hover:rotate-2 transition-all duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
