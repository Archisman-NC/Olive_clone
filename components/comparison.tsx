"use client"

import { Apple, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const features = [
  { name: "Detailed Product Breakdown", olive: true, yuka: false, ewg: false },
  { name: "Comprehensive Water Data", olive: true, yuka: false, ewg: false },
  { name: "Seed Oil Free Dining Map", olive: true, yuka: false, ewg: false },
  { name: "Seed Oil Flagging", olive: true, yuka: true, ewg: true },
  { name: "Certified Lab-Testing Data", olive: true, yuka: false, ewg: false },
]

export default function Comparison() {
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
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div 
          className={`mb-12 text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="mb-8 font-serif text-4xl text-[#1a1a1a] md:text-5xl text-balance">
            Olive Food Scanner App vs. The Rest
          </h2>
          <Button className="rounded-full bg-[#3D4F27] px-8 py-6 text-base text-white hover:bg-[#2C3A1C] transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <Apple className="mr-2 h-5 w-5" />
            Download for iOS
          </Button>
        </div>

        {/* Comparison table */}
        <div 
          className={`overflow-hidden rounded-2xl border border-[#e5e5e0] bg-white shadow-sm transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Header row */}
          <div className="grid grid-cols-4 border-b border-[#e5e5e0] bg-[#F5F5F0]">
            <div className="p-4" />
            <div className="flex items-center justify-center border-l border-[#e5e5e0] p-4">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
                alt="Olive"
                className="h-8 w-8 object-contain"
              />
            </div>
            <div className="flex items-center justify-center border-l border-[#e5e5e0] p-4">
              <span className="text-sm font-medium text-[#6b6b6b]">Yuka</span>
            </div>
            <div className="flex items-center justify-center border-l border-[#e5e5e0] p-4">
              <span className="text-sm font-medium text-[#6b6b6b]">EWG</span>
            </div>
          </div>

          {/* Feature rows */}
          {features.map((feature, index) => (
            <div
              key={feature.name}
              className={`grid grid-cols-4 transition-all duration-500 hover:bg-[#F5F5F0]/50 ${
                index !== features.length - 1 ? "border-b border-[#e5e5e0]" : ""
              } ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="flex items-center p-4">
                <span className="text-sm text-[#1a1a1a]">{feature.name}</span>
              </div>
              <div className="flex items-center justify-center border-l border-[#e5e5e0] p-4">
                {feature.olive ? (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 transition-transform hover:scale-110">
                    <Check className="h-4 w-4 text-green-600" />
                  </div>
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100">
                    <X className="h-4 w-4 text-red-600" />
                  </div>
                )}
              </div>
              <div className="flex items-center justify-center border-l border-[#e5e5e0] p-4">
                {feature.yuka ? (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 transition-transform hover:scale-110">
                    <Check className="h-4 w-4 text-green-600" />
                  </div>
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100">
                    <X className="h-4 w-4 text-red-600" />
                  </div>
                )}
              </div>
              <div className="flex items-center justify-center border-l border-[#e5e5e0] p-4">
                {feature.ewg ? (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 transition-transform hover:scale-110">
                    <Check className="h-4 w-4 text-green-600" />
                  </div>
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100">
                    <X className="h-4 w-4 text-red-600" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
