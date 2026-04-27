"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-[#FAFAF8] px-4 pb-8 pt-12 md:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Footer Links - Green Background */}
        <div className="grid gap-8 rounded-3xl bg-[#3D4F27] p-8 md:grid-cols-3 md:p-12">
          {/* Explore More */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Explore More Olive Tools</h3>
            <ul className="space-y-2">
              {[
                "Explore Foods",
                "Allergy Scanner App",
                "Gluten Free Scanner",
                "Dairy Free App",
                "Food Ingredient Checker"
              ].map((item) => (
                <li key={item}>
                  <Link 
                    href="#" 
                    className="text-sm text-white/70 hover:text-white transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-4 font-semibold text-white">About</h3>
            <ul className="space-y-2">
              {["Blog", "Email us", "Contact us"].map((item) => (
                <li key={item}>
                  <Link 
                    href="#" 
                    className="text-sm text-white/70 hover:text-white transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="mb-4 flex items-center gap-0 group">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
                alt="Olive"
                className="h-10 w-10 object-contain group-hover:scale-110 transition-transform duration-300"
              />
              <span className="font-serif text-2xl text-white">live</span>
            </div>
            <p className="mb-4 text-sm text-white/80">
              Get the latest lab testing data sent directly to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email address"
                className="flex-1 rounded-full border-0 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
              />
              <Button 
                type="submit"
                variant="outline" 
                className={`rounded-full border-white px-6 transition-all duration-300 ${
                  isSubscribed 
                    ? "bg-white text-[#3D4F27]" 
                    : "bg-transparent text-white hover:bg-white hover:text-[#3D4F27]"
                }`}
              >
                {isSubscribed ? "Subscribed!" : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#e5e5e0] pt-8 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#6b6b6b]">
            {[
              "Terms of Service",
              "Privacy Policy",
              "Refund Policy",
              "Medical Consent",
              "Sign in"
            ].map((item) => (
              <Link 
                key={item}
                href="#" 
                className="hover:text-[#3D4F27] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
          <span className="text-sm text-[#6b6b6b]">© 2026 Olive Inc.</span>
        </div>
      </div>
    </footer>
  )
}
