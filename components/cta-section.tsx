"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const slides = [
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop",
]

export default function CTASection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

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
      <div className="container mx-auto max-w-5xl">
        <div 
          className={`overflow-hidden rounded-3xl bg-[#3D4F27] transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Image slider */}
          <div className="relative h-64 md:h-80 overflow-hidden">
            {slides.map((slide, index) => (
              <Image
                key={index}
                src={slide}
                alt={`Slide ${index + 1}`}
                fill
                className={`object-cover transition-all duration-1000 ${
                  index === currentSlide 
                    ? "opacity-100 scale-100" 
                    : "opacity-0 scale-105"
                }`}
              />
            ))}
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3D4F27]/50 to-transparent" />
            
            {/* Slide indicators */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === currentSlide 
                      ? "bg-white w-8" 
                      : "bg-white/50 w-2 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Content */}
          <div className="p-8 text-center md:p-12">
            <h2 className="mb-6 font-serif text-3xl text-white md:text-4xl lg:text-5xl text-balance">
              Protect Your Family<br />From Hidden Toxins
            </h2>
            <Button variant="outline" className="rounded-full border-white bg-white px-8 py-6 text-[#3D4F27] hover:bg-white/90 transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Sign up for Olive today
            </Button>
          </div>
        </div>

        {/* Independent message */}
        <div 
          className={`mt-12 text-center transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="mb-2 font-serif text-3xl text-[#1a1a1a] md:text-4xl">
            100% Independent.
          </h3>
          <p className="mb-4 text-2xl text-[#1a1a1a] md:text-3xl">Always.</p>
          <p className="mx-auto max-w-xl text-[#6b6b6b] leading-relaxed">
            We never monetize through brand deals, affiliate links, or ads — so you can trust our recommendations are always aligned with our users.
          </p>
        </div>
      </div>
    </section>
  )
}
