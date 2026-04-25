"use client"

import { Apple, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const positiveIngredients1 = [
  "Cholesterol-Free",
  "High Fibre",
  "No MSG",
  "Organic Ingredients",
  "Low PFAS",
  "Plant-Based",
  "Gluten-Free",
]

const positiveIngredients2 = [
  "100% Whole Grain",
  "Cholesterol-Free",
  "Gluten-Free",
  "Non-GMO",
  "Rich in Antioxidants",
]

const negativeIngredients1 = [
  "Artificial Colors",
  "Sodium Nitrite",
  "TBHQ",
  "Monosodium Glutamate",
  "Potassium Sorbate",
  "BHA",
  "Carrageenan",
]

const negativeIngredients2 = [
  "Potassium Bromate",
  "Aspartame",
  "Saccharin",
  "Palm Oil",
  "Sodium Benzoate",
  "Xanthan Gum",
]

export default function HealthBenefits() {
  return (
    <section className="bg-[#3D4F27] px-4 py-20 md:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-16 grid items-center gap-8 lg:grid-cols-2">
          <h2 className="font-serif text-4xl text-white md:text-5xl lg:text-6xl text-balance">
            Health Benefits of Using Olive
          </h2>
          <div className="lg:text-right">
            <p className="mb-6 text-lg text-white/80 leading-relaxed">
              Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family&apos;s health.
            </p>
            <Button variant="outline" className="rounded-full border-white bg-transparent px-8 py-6 text-white hover:bg-white hover:text-[#3D4F27]">
              <Apple className="mr-2 h-5 w-5" />
              Download for iOS
            </Button>
          </div>
        </div>

        {/* Feature cards */}
        <div className="space-y-6">
          {/* Card 1 - Nutritional Clarity */}
          <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2">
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
            <div className="relative bg-[#F5F5F0] p-8 flex flex-col items-center justify-center">
              {/* Product images */}
              <div className="mb-6 flex items-end justify-center gap-3">
                <img 
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GttsA8s28LCvWuLrsFKuWTrAC0pGDH.png" 
                  alt="S.Pellegrino"
                  className="h-24 w-auto rounded-xl object-cover shadow-md"
                />
                <img 
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nL3qYPY0YzMNtWDqBrca2EKFAjw67U.png" 
                  alt="Straus Ice Cream"
                  className="h-32 w-auto rounded-xl object-cover shadow-lg"
                />
                <img 
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vHHCSdTU47U4rG9oW9IgXdsO7V8Pyo.png" 
                  alt="Good Crisp"
                  className="h-24 w-auto rounded-xl object-cover shadow-md"
                />
              </div>
              
              {/* Product rating card */}
              <div className="mx-auto max-w-xs rounded-xl bg-white p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nL3qYPY0YzMNtWDqBrca2EKFAjw67U.png" 
                    alt="Straus Ice Cream"
                    className="h-12 w-10 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a]">Straus Ice Cream</h4>
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                      <span className="text-2xl font-bold text-[#1a1a1a]">62</span>
                      <span className="text-sm text-[#6b6b6b]">/100</span>
                      <span className="text-sm text-green-600">Excellent</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Positives/Negatives labels */}
              <div className="mt-4 flex justify-center gap-8">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-[#1a1a1a]">Positives</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm font-medium text-[#1a1a1a]">Negatives</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 - Proactive Ingredient Filtering */}
          <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2">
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
              {/* Animated scrolling ingredient tags */}
              <div className="relative h-80 overflow-hidden">
                {/* Row 1 - Positive (scrolling right) */}
                <div className="absolute left-0 right-0 top-0 overflow-hidden">
                  <div className="flex animate-scroll-right gap-3 whitespace-nowrap">
                    {[...positiveIngredients1, ...positiveIngredients1, ...positiveIngredients1].map((ingredient, i) => (
                      <div
                        key={i}
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-green-100/80 px-3 py-1.5 text-xs font-medium text-green-800"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {ingredient}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Row 2 - Positive (scrolling left) */}
                <div className="absolute left-0 right-0 top-10 overflow-hidden">
                  <div className="flex animate-scroll-left gap-3 whitespace-nowrap">
                    {[...positiveIngredients2, ...positiveIngredients2, ...positiveIngredients2, ...positiveIngredients2].map((ingredient, i) => (
                      <div
                        key={i}
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-green-100/80 px-3 py-1.5 text-xs font-medium text-green-800"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {ingredient}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Row 3 - Negative (scrolling right) */}
                <div className="absolute left-0 right-0 top-24 overflow-hidden">
                  <div className="flex animate-scroll-right-slow gap-3 whitespace-nowrap">
                    {[...negativeIngredients1, ...negativeIngredients1, ...negativeIngredients1].map((ingredient, i) => (
                      <div
                        key={i}
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-red-100/80 px-3 py-1.5 text-xs font-medium text-red-800"
                      >
                        <XCircle className="h-3 w-3" />
                        {ingredient}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Row 4 - Negative (scrolling left) */}
                <div className="absolute left-0 right-0 top-36 overflow-hidden">
                  <div className="flex animate-scroll-left-slow gap-3 whitespace-nowrap">
                    {[...negativeIngredients2, ...negativeIngredients2, ...negativeIngredients2, ...negativeIngredients2].map((ingredient, i) => (
                      <div
                        key={i}
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-red-100/80 px-3 py-1.5 text-xs font-medium text-red-800"
                      >
                        <XCircle className="h-3 w-3" />
                        {ingredient}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Row 5 - Negative (scrolling right) */}
                <div className="absolute left-0 right-0 top-48 overflow-hidden">
                  <div className="flex animate-scroll-right gap-3 whitespace-nowrap">
                    {[...negativeIngredients1.slice(3), ...negativeIngredients2, ...negativeIngredients1.slice(3), ...negativeIngredients2].map((ingredient, i) => (
                      <div
                        key={i}
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-red-100/80 px-3 py-1.5 text-xs font-medium text-red-800"
                      >
                        <XCircle className="h-3 w-3" />
                        {ingredient}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Row 6 - Negative (scrolling left) */}
                <div className="absolute left-0 right-0 top-60 overflow-hidden">
                  <div className="flex animate-scroll-left gap-3 whitespace-nowrap">
                    {[...negativeIngredients2, ...negativeIngredients1, ...negativeIngredients2, ...negativeIngredients1].map((ingredient, i) => (
                      <div
                        key={i}
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-red-100/80 px-3 py-1.5 text-xs font-medium text-red-800"
                      >
                        <XCircle className="h-3 w-3" />
                        {ingredient}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 - Real Health Outcomes */}
          <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2">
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
                    className="h-36 w-auto rounded-xl object-cover shadow-lg"
                  />
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-msjeklyA92Rv4ZMPAHXzPdzUncau0D.png" 
                    alt="Dave's Bread"
                    className="h-40 w-auto rounded-xl object-cover shadow-lg"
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
