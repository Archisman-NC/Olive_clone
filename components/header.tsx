"use client"

import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAFAF8]/95 backdrop-blur supports-[backdrop-filter]:bg-[#FAFAF8]/80">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0">
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
            alt="Olive mascot"
            className="h-10 w-10 object-contain"
          />
          <span className="font-serif text-2xl tracking-tight text-[#3D4F27]">live</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <button className="flex items-center gap-1 text-sm font-medium text-[#3D4F27] hover:opacity-80">
            Solutions
            <ChevronDown className="h-4 w-4" />
          </button>
          <Link href="#features" className="text-sm font-medium text-[#3D4F27] hover:opacity-80">
            Features
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-[#3D4F27] hover:opacity-80">
            Pricing
          </Link>
          <button className="flex items-center gap-1 text-sm font-medium text-[#3D4F27] hover:opacity-80">
            Blog
            <ChevronDown className="h-4 w-4" />
          </button>
          <Link href="#restaurants" className="text-sm font-medium text-[#3D4F27] hover:opacity-80">
            Restaurants
          </Link>
          <button className="flex items-center gap-1 text-sm font-medium text-[#3D4F27] hover:opacity-80">
            Food
            <ChevronDown className="h-4 w-4" />
          </button>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Link href="#" className="hidden text-sm font-medium text-[#3D4F27] hover:opacity-80 md:block">
            Sign in
          </Link>
          <Button className="rounded-full bg-[#3D4F27] px-6 text-white hover:bg-[#2C3A1C]">
            Get Olive
            <span className="ml-1">→</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
