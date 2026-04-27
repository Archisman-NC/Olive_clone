"use client"

import { Apple, Heart, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const productImages = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-msjeklyA92Rv4ZMPAHXzPdzUncau0D.png", alt: "Organic Bagels" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nL3qYPY0YzMNtWDqBrca2EKFAjw67U.png", alt: "Cocao-nectar Bar" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GttsA8s28LCvWuLrsFKuWTrAC0pGDH.png", alt: "Strawberry Vanilla Sparkling Tonic" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vHHCSdTU47U4rG9oW9IgXdsO7V8Pyo.png", alt: "Fig and Olive Crackers" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dsgNoqG2X1zNQ1xLyxOcXn2rQYdQYh.png", alt: "Larabar" },
]

const avatars = [
  { name: "John Doe", img: "https://i.pravatar.cc/36?img=11" },
  { name: "Robert Johnson", img: "https://i.pravatar.cc/36?img=12" },
  { name: "Jane Smith", img: "https://i.pravatar.cc/36?img=5" },
  { name: "Emily Davis", img: "https://i.pravatar.cc/36?img=9" },
]

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-8 pt-8 md:px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Trust badges */}
        <div className="mb-8 flex flex-col items-center justify-center animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {avatars.map((avatar, index) => (
                <div 
                  key={index}
                  className="h-9 w-9 overflow-hidden rounded-full border-2 border-white"
                >
                  <Image
                    src={avatar.img}
                    alt={avatar.name}
                    width={36}
                    height={36}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
              {/* 5k+ badge */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#3D4F27] text-[9px] font-semibold text-white">
                5k+
              </div>
            </div>
            <span className="text-sm text-[#6b6b6b]">Trusted by thousands of healthy families</span>
          </div>
        </div>

        {/* Headline */}
        <div className="mx-auto max-w-3xl text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h1 className="mb-6 font-serif text-5xl leading-[1.1] tracking-tight text-[#1a1a1a] md:text-6xl lg:text-7xl text-balance">
            The Safest Way to Shop for Groceries
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-[#6b6b6b] md:text-lg text-pretty">
            Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family&apos;s Diet and Get Expert-Backed Food Insights
          </p>
          
          {/* CTA */}
          <div className="flex justify-center">
            <Button className="rounded-full bg-[#3D4F27] px-6 py-6 text-sm font-medium text-white hover:bg-[#2C3A1C] transition-all duration-300 hover:scale-105">
              <Apple className="mr-2 h-4 w-4" />
              Download for iOS
            </Button>
          </div>
        </div>

        {/* Phone Mockup with Product Carousel */}
        <div className="relative mx-auto mt-12 max-w-6xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
          {/* Background product images - animated carousel */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div className="flex w-[200%] animate-slide-products items-center justify-center gap-6 px-4">
              {/* First set of products */}
              {[...productImages, ...productImages].map((product, index) => (
                <div 
                  key={index}
                  className={`flex-shrink-0 transition-all duration-500 ${index === 2 || index === 7 ? 'opacity-0 w-80' : 'opacity-30 hover:opacity-50'}`}
                >
                  {index !== 2 && index !== 7 && (
                    <img 
                      src={product.src}
                      alt={product.alt}
                      className="h-32 w-auto rounded-2xl object-cover md:h-40"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center py-8">
            {/* Phone */}
            <div className="relative z-10 mx-4 w-72 md:w-80 transform hover:scale-[1.02] transition-transform duration-500">
              {/* Phone frame */}
              <div className="rounded-[2.5rem] bg-white p-2 shadow-2xl">
                <div className="rounded-[2rem] bg-[#F8F8F6] px-4 pb-4 pt-2">
                  {/* Dynamic Island */}
                  <div className="mx-auto mb-3 flex items-center justify-center">
                    <div className="h-7 w-28 rounded-full bg-black" />
                  </div>

                  {/* Product carousel preview inside phone */}
                  <div className="mb-4 overflow-hidden px-1">
                    <div className="flex animate-scroll items-center gap-2">
                      {[...productImages, ...productImages].map((product, index) => (
                        <img 
                          key={index}
                          src={product.src}
                          alt={product.alt}
                          className={`flex-shrink-0 rounded-lg object-cover transition-all duration-300 ${
                            index === 2 || index === 7 
                              ? 'h-20 w-16 shadow-md' 
                              : index === 1 || index === 3 || index === 6 || index === 8
                                ? 'h-16 w-12 opacity-70'
                                : 'h-14 w-11 opacity-50'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Product info card */}
                  <div className="rounded-xl bg-white p-3 shadow-sm">
                    <div className="flex items-start gap-3">
                      <img 
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dsgNoqG2X1zNQ1xLyxOcXn2rQYdQYh.png"
                        alt="Larabar"
                        className="h-14 w-12 flex-shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold leading-tight text-[#1a1a1a]">
                          Larabar Chocolate Chip Cookie Dough Fruit & Nu...
                        </h3>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-xs text-[#6b6b6b]">Larabar</span>
                          <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[8px] font-medium text-blue-700">General Mills</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                            <span className="text-base font-bold text-[#1a1a1a]">92/100</span>
                            <span className="text-[10px] text-green-600">Excellent</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Heart className="h-4 w-4 text-gray-300 hover:text-red-400 cursor-pointer transition-colors" />
                            <Share2 className="h-4 w-4 text-gray-300 hover:text-[#3D4F27] cursor-pointer transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Oliver Says section */}
                  <div className="mt-3 rounded-xl bg-white p-3 shadow-sm">
                    <div className="mb-2 flex items-center gap-2">
                      <img 
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
                        alt="Oliver"
                        className="h-7 w-7 object-contain"
                      />
                      <span className="text-xs font-semibold text-[#1a1a1a]">Oliver Says:</span>
                    </div>
                    <p className="text-[10px] leading-relaxed text-[#6b6b6b]">
                      &quot;This product, which includes ingredients like cashews and dates, scored well mainly because it doesn&apos;t contain processed sugars, harmful additives, or seed oils, making it a healthier choice for your family, especially as an occasional treat. The slight deduction for processing indicates it&apos;s not entirely raw, but it&apos;s still a good option that aligns with your goals of avoiding overly processed foods.&quot;
                    </p>
                  </div>

                  {/* Breakdown section */}
                  <div className="mt-3 border-t border-gray-100 pt-3">
                    <span className="text-xs font-semibold text-[#1a1a1a]">Breakdown</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
