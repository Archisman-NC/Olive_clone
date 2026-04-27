"use client"

import { CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const recipes = [
  "Veggie Spaghetti Squash",
  "Chhole (Chickpea Curry)",
  "Lentil and Spinach Soup",
  "Stuffed Bell Peppers with Rice",
  "Mediterranean Quinoa Salad",
]

const productImages = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-msjeklyA92Rv4ZMPAHXzPdzUncau0D.png", alt: "Organic Bagels" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nL3qYPY0YzMNtWDqBrca2EKFAjw67U.png", alt: "Cocao-nectar Bar" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GttsA8s28LCvWuLrsFKuWTrAC0pGDH.png", alt: "Strawberry Vanilla Sparkling Tonic" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vHHCSdTU47U4rG9oW9IgXdsO7V8Pyo.png", alt: "Fig and Olive Crackers" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dsgNoqG2X1zNQ1xLyxOcXn2rQYdQYh.png", alt: "Larabar" },
]

export default function HowItWorks() {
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
    <section ref={sectionRef} className="bg-[#FAFAF8] px-4 py-20 md:py-28 md:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section header */}
        <div 
          className={`mb-16 flex items-center justify-center gap-4 flex-wrap transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-center font-serif text-4xl text-[#1a1a1a] md:text-5xl text-balance">
            How the Olive Food Scanner App Works
          </h2>
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
            alt="Oliver mascot"
            className="h-14 w-14 object-contain animate-bounce-slow"
          />
        </div>

        {/* Three cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Card 1 - Scan & Detect */}
          <div 
            className={`rounded-3xl bg-[#F5F5F0] p-8 transition-all duration-700 hover:shadow-xl hover:-translate-y-2 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <h3 className="mb-6 text-xl font-semibold text-[#1a1a1a]">Scan & Detect</h3>
            
            {/* Avocado with barcode illustration */}
            <div className="relative mb-6 flex h-52 items-center justify-center">
              {/* Corner brackets */}
              <div className="absolute left-8 top-8 h-10 w-10 border-l-2 border-t-2 border-[#3D4F27] rounded-tl-lg" />
              <div className="absolute right-8 top-8 h-10 w-10 border-r-2 border-t-2 border-[#3D4F27] rounded-tr-lg" />
              <div className="absolute bottom-8 left-8 h-10 w-10 border-b-2 border-l-2 border-[#3D4F27] rounded-bl-lg" />
              <div className="absolute bottom-8 right-8 h-10 w-10 border-b-2 border-r-2 border-[#3D4F27] rounded-br-lg" />
              
              {/* Stars decoration */}
              <div className="absolute left-14 top-14 text-lg text-[#3D4F27] animate-pulse">&#10022;</div>
              <div className="absolute left-16 top-24 text-xs text-[#3D4F27] animate-pulse" style={{ animationDelay: "0.5s" }}>&#10022;</div>
              <div className="absolute left-12 top-28 text-sm text-[#3D4F27] animate-pulse" style={{ animationDelay: "1s" }}>&#10022;</div>
              
              {/* Avocado */}
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=120&h=160&fit=crop"
                  alt="Avocado"
                  width={80}
                  height={100}
                  className="rounded-2xl object-cover"
                  style={{ width: '80px', height: '96px' }}
                />
              </div>
              
              {/* Scan line - animated */}
              <div className="absolute left-1/2 top-1/2 h-0.5 w-40 -translate-x-1/2 bg-[#1a1a1a] animate-scan-line" />
              
              {/* Barcode */}
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-[#1a1a1a]"
                      style={{
                        width: i % 3 === 0 ? 2 : 1,
                        height: 18 + (i % 4) * 2,
                      }}
                    />
                  ))}
                </div>
                <div className="mt-1 text-center text-[8px] tracking-wider text-[#1a1a1a]">4 6291 37625</div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#6b6b6b]">
              When you open Olive simply scan the barcode to instantly detect product ingredients. Olive&apos;s intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.
            </p>
          </div>

          {/* Card 2 - Data Analysis & Validation */}
          <div 
            className={`rounded-3xl bg-[#F5F5F0] p-8 transition-all duration-700 hover:shadow-xl hover:-translate-y-2 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <h3 className="mb-6 text-xl font-semibold text-[#1a1a1a]">Data Analysis & Validation</h3>
            
            {/* Product images with safe badge */}
            <div className="relative mb-6 h-52">
              {/* Animated product carousel */}
              <div className="flex h-32 items-center justify-center gap-2 overflow-hidden">
                <div className="flex animate-scroll items-center gap-3">
                  {[...productImages, ...productImages].map((product, index) => (
                    <img 
                      key={index}
                      src={product.src}
                      alt={product.alt}
                      className={`flex-shrink-0 rounded-xl object-cover transition-all duration-500 ${
                        index === 2 || index === 7 
                          ? 'h-24 w-20 opacity-100 shadow-md scale-110' 
                          : 'h-20 w-16 opacity-40'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              {/* Safe badge */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-md animate-fade-in-up">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium text-[#1a1a1a]">Safe to consume</span>
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#6b6b6b]">
              After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess
            </p>
          </div>

          {/* Card 3 - Actionable Insights */}
          <div 
            className={`rounded-3xl bg-[#F5F5F0] p-8 transition-all duration-700 hover:shadow-xl hover:-translate-y-2 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <h3 className="mb-6 text-xl font-semibold text-[#1a1a1a]">Actionable Insights & Recommendations</h3>
            
            {/* Recipe recommendations with products */}
            <div className="relative mb-6 h-52 overflow-hidden rounded-2xl">
              {/* Scrolling recipe names background */}
              <div className="absolute inset-0 bg-[#E8E4DF]">
                <div className="animate-scroll-vertical flex flex-col">
                  {[...recipes, ...recipes, ...recipes].map((recipe, i) => (
                    <div key={i} className="flex-shrink-0 border-b border-gray-200/50 px-4 py-3 text-center">
                      <span className="text-sm text-[#6b6b6b]">{recipe}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Product images overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-white via-white/80 to-transparent">
                <div className="flex items-end gap-2 pt-12">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vHHCSdTU47U4rG9oW9IgXdsO7V8Pyo.png" 
                    alt="Product"
                    className="h-24 w-20 rounded-xl object-cover shadow-lg transform hover:scale-105 transition-transform"
                  />
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dsgNoqG2X1zNQ1xLyxOcXn2rQYdQYh.png" 
                    alt="Product"
                    className="h-28 w-22 rounded-xl object-cover shadow-lg transform hover:scale-105 transition-transform"
                  />
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nL3qYPY0YzMNtWDqBrca2EKFAjw67U.png" 
                    alt="Product"
                    className="h-24 w-20 rounded-xl object-cover shadow-lg transform hover:scale-105 transition-transform"
                  />
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#6b6b6b]">
              Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family&apos;s health & nutrition.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
