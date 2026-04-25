"use client"

import { Star, ArrowRight } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    quote: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry.",
    name: "Megan L.",
    avatar: "https://i.pravatar.cc/80?img=1",
  },
  {
    quote: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy.",
    name: "Tina B.",
    avatar: "https://i.pravatar.cc/80?img=5",
  },
  {
    quote: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly.",
    name: "Lila M.",
    avatar: "https://i.pravatar.cc/80?img=9",
  },
]

export default function Testimonials() {
  return (
    <section className="relative bg-[#FAFAF8] px-4 py-20 md:px-6 overflow-hidden">
      {/* Decorative blob shape */}
      <div className="absolute -left-32 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#E8F0E0] opacity-60" />
      
      <div className="container relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left side - Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=600&h=700&fit=crop"
                alt="Mother with children"
                width={600}
                height={700}
                className="h-[500px] w-full object-cover grayscale"
              />
            </div>
          </div>

          {/* Right side - Testimonials */}
          <div>
            <h2 className="mb-4 font-serif text-4xl text-[#1a1a1a] md:text-5xl lg:text-6xl">
              Real Mothers<br />Real Results
            </h2>
            <a href="#" className="mb-8 inline-flex items-center gap-2 text-sm text-[#3D4F27] hover:opacity-80">
              read all 3,147+ reviews
              <ArrowRight className="h-4 w-4" />
            </a>

            {/* Testimonial cards stacked */}
            <div className="mt-8 space-y-4">
              {testimonials.slice(1).map((testimonial, index) => (
                <div 
                  key={index} 
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <p className="mb-4 text-sm text-[#6b6b6b] leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-[#1a1a1a]">{testimonial.name}</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
