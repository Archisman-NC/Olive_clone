"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? "bg-[#FAFAF8]/95 backdrop-blur-md shadow-sm" 
          : "bg-[#FAFAF8]"
      }`}
    >
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0 group">
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
            alt="Olive mascot"
            className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <span className="font-serif text-2xl tracking-tight text-[#3D4F27]">live</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          <button className="flex items-center gap-1 text-sm font-medium text-[#3D4F27] transition-opacity hover:opacity-70">
            Solutions
            <ChevronDown className="h-4 w-4 transition-transform duration-200" />
          </button>
          <Link href="#features" className="text-sm font-medium text-[#3D4F27] transition-opacity hover:opacity-70">
            Features
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-[#3D4F27] transition-opacity hover:opacity-70">
            Pricing
          </Link>
          <button className="flex items-center gap-1 text-sm font-medium text-[#3D4F27] transition-opacity hover:opacity-70">
            Blog
            <ChevronDown className="h-4 w-4 transition-transform duration-200" />
          </button>
          <Link href="#restaurants" className="text-sm font-medium text-[#3D4F27] transition-opacity hover:opacity-70">
            Restaurants
          </Link>
          <button className="flex items-center gap-1 text-sm font-medium text-[#3D4F27] transition-opacity hover:opacity-70">
            Food
            <ChevronDown className="h-4 w-4 transition-transform duration-200" />
          </button>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Link href="#" className="hidden text-sm font-medium text-[#3D4F27] transition-opacity hover:opacity-70 md:block">
            Sign in
          </Link>
          <Button className="rounded-full bg-[#3D4F27] px-6 text-white transition-all duration-300 hover:bg-[#2C3A1C] hover:shadow-lg hover:scale-105">
            Get Olive
            <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Button>
          
          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-[#3D4F27]" />
            ) : (
              <Menu className="h-6 w-6 text-[#3D4F27]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden absolute w-full bg-[#FAFAF8] border-t border-[#e5e5e0] transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container mx-auto flex flex-col gap-4 px-4 py-6">
          <button className="flex items-center justify-between text-sm font-medium text-[#3D4F27]">
            Solutions
            <ChevronDown className="h-4 w-4" />
          </button>
          <Link href="#features" className="text-sm font-medium text-[#3D4F27]">
            Features
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-[#3D4F27]">
            Pricing
          </Link>
          <button className="flex items-center justify-between text-sm font-medium text-[#3D4F27]">
            Blog
            <ChevronDown className="h-4 w-4" />
          </button>
          <Link href="#restaurants" className="text-sm font-medium text-[#3D4F27]">
            Restaurants
          </Link>
          <button className="flex items-center justify-between text-sm font-medium text-[#3D4F27]">
            Food
            <ChevronDown className="h-4 w-4" />
          </button>
          <Link href="#" className="text-sm font-medium text-[#3D4F27]">
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  )
}
