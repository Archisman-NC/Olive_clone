"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

export default function Pricing() {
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
    <section ref={sectionRef} id="pricing" className="relative bg-[#FAFAF8] px-4 py-20 md:py-28 md:px-6 overflow-hidden">
      {/* Decorative olive shape on right */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
        <svg width="400" height="500" viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="150" cy="220" rx="120" ry="160" fill="#3D4F27"/>
          <path d="M150 20 C150 20 180 0 220 10 C200 40 170 80 150 120 C150 120 150 60 150 20Z" fill="#3D4F27"/>
        </svg>
      </div>
      
      <div className="container relative mx-auto max-w-5xl">
        {/* Header */}
        <div 
          className={`mb-12 text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl text-[#1a1a1a] md:text-5xl lg:text-6xl text-balance">
            Honest Pricing
          </h2>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
          {/* Monthly plan */}
          <div 
            className={`relative overflow-hidden rounded-2xl border border-[#e5e5e0] bg-white p-8 transition-all duration-700 hover:shadow-xl hover:-translate-y-2 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            {/* Olive mascot */}
            <div className="absolute -left-2 -top-2">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
                alt="Olive mascot"
                className="h-16 w-16 object-contain animate-bounce-slow"
              />
            </div>
            
            <div className="mb-2 pt-10">
              <span className="text-sm font-medium text-[#6b6b6b]">Monthly</span>
            </div>
            
            <div className="mb-6">
              <span className="text-5xl font-bold text-[#1a1a1a]">$14.99</span>
              <span className="text-[#6b6b6b]">/monthly</span>
            </div>

            <ul className="mb-8 space-y-4">
              <li className="flex items-center gap-3 group">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 group-hover:scale-110 transition-transform">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="text-sm text-[#6b6b6b]">Unlimited Scans</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 group-hover:scale-110 transition-transform">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="text-sm text-[#6b6b6b]">Unlimited Database Searches</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 group-hover:scale-110 transition-transform">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="text-sm text-[#6b6b6b]">Comprehensive Lab-Testing Data</span>
              </li>
            </ul>

            <Button className="w-full rounded-full bg-[#3D4F27] py-6 text-white hover:bg-[#2C3A1C] transition-all duration-300 hover:shadow-lg">
              Subscribe
            </Button>
          </div>

          {/* Yearly plan */}
          <div 
            className={`relative overflow-hidden rounded-2xl border-2 border-[#3D4F27] bg-[#3D4F27] p-8 text-white transition-all duration-700 hover:shadow-xl hover:-translate-y-2 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            {/* Popular badge */}
            <div className="absolute right-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              Most Popular
            </div>
            
            <div className="mb-2">
              <span className="text-sm font-medium text-white/80">Yearly</span>
            </div>
            
            <div className="mb-1 flex items-baseline gap-3">
              <span className="text-5xl font-bold">$69.99</span>
              <span className="text-lg text-white/60 line-through">$179.88</span>
            </div>
            <div className="mb-6">
              <span className="text-white/80">/yearly</span>
            </div>

            <ul className="mb-8 space-y-4">
              <li className="flex items-center gap-3 group">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 group-hover:scale-110 transition-transform">
                  <Check className="h-3 w-3 text-white" />
                </div>
                <span className="text-sm text-white/90">Everything in monthly plan</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 group-hover:scale-110 transition-transform">
                  <Check className="h-3 w-3 text-white" />
                </div>
                <span className="text-sm text-white/90">Get 7 months free</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 group-hover:scale-110 transition-transform">
                  <Check className="h-3 w-3 text-white" />
                </div>
                <span className="text-sm text-white/90">60% Savings</span>
              </li>
            </ul>

            <Button variant="outline" className="w-full rounded-full border-white bg-white py-6 text-[#3D4F27] hover:bg-white/90 transition-all duration-300 hover:shadow-lg">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
