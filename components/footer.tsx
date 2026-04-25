"use client"

import { Apple, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-[#FAFAF8] px-4 pb-8 pt-12 md:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* CTA Section with family image */}
        <div className="relative mb-16 overflow-hidden rounded-3xl">
          <Image
            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=600&fit=crop"
            alt="Family enjoying dinner"
            width={1200}
            height={600}
            className="h-[400px] w-full object-cover"
          />
          {/* Decorative olive outline */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-30">
            <svg width="200" height="240" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="50" cy="65" rx="40" ry="50" stroke="white" strokeWidth="2" fill="none"/>
              <path d="M50 5 C50 5 55 0 65 3 C60 10 55 18 50 25 C50 25 50 15 50 5Z" stroke="white" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute left-8 top-1/2 -translate-y-1/2 max-w-md md:left-16">
            <h2 className="mb-6 font-serif text-3xl text-white md:text-4xl lg:text-5xl">
              Keep your family safe with Olive
            </h2>
            <ul className="mb-8 space-y-3">
              <li className="flex items-center gap-2 text-white/90">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>Effortless food scanning</span>
              </li>
              <li className="flex items-center gap-2 text-white/90">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>Peace of mind for parents</span>
              </li>
              <li className="flex items-center gap-2 text-white/90">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>Healthy product recommendations</span>
              </li>
            </ul>
            <Button className="rounded-full bg-white px-8 py-6 text-[#3D4F27] hover:bg-white/90">
              <Apple className="mr-2 h-5 w-5" />
              Download for iOS
            </Button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid gap-8 rounded-3xl bg-[#3D4F27] p-8 md:grid-cols-3 md:p-12">
          {/* Explore More */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Explore More Olive Tools</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Explore Foods
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Allergy Scanner App
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Gluten Free Scanner
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Dairy Free App
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Food Ingredient Checker
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-4 font-semibold text-white">About</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Email us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
                alt="Olive"
                className="h-10 w-10 object-contain"
              />
              <span className="font-serif text-2xl text-white">live</span>
            </div>
            <p className="mb-4 text-sm text-white/80">
              Get the latest lab testing data sent directly to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter Email address"
                className="flex-1 rounded-full border-0 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Button variant="outline" className="rounded-full border-white bg-transparent px-6 text-white hover:bg-white hover:text-[#3D4F27]">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#6b6b6b]">
            <Link href="#" className="hover:text-[#3D4F27]">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-[#3D4F27]">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-[#3D4F27]">
              Refund Policy
            </Link>
            <Link href="#" className="hover:text-[#3D4F27]">
              Medical Consent
            </Link>
            <Link href="#" className="hover:text-[#3D4F27]">
              Sign in
            </Link>
          </div>
          <span className="text-sm text-[#6b6b6b]">© 2026 Olive Inc.</span>
        </div>
      </div>
    </footer>
  )
}
