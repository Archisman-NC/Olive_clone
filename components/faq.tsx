"use client"

import { useEffect, useRef, useState } from "react"
import { Apple } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is the Food Scanner App and how does it work?",
    answer: "The Olive Food Scanner App uses your phone's camera to scan product barcodes. Once scanned, we analyze the ingredients against our comprehensive database and provide you with a health score, ingredient breakdown, and personalized recommendations.",
  },
  {
    question: "How does Olive ensure the accuracy of the Food Scanner App results?",
    answer: "Our team of registered holistic health experts regularly reviews and updates our ingredient database. We also use certified lab-testing data to ensure accuracy in our assessments.",
  },
  {
    question: "Which products can I scan with the Food Scanner App?",
    answer: "You can scan any packaged food product with a barcode. Our database contains information on hundreds of thousands of products from major retailers and brands.",
  },
  {
    question: "Can the Food Scanner App be customized to my family's dietary needs?",
    answer: "Yes! You can set dietary preferences and restrictions in your profile, and Olive will tailor its recommendations and warnings based on your family's specific needs.",
  },
  {
    question: "Is my data secure when I use the Olive?",
    answer: "Absolutely. We take data security seriously and use industry-standard encryption to protect your personal information. We never sell your data to third parties.",
  },
  {
    question: "When will the Android version of the Food Scanner App be available?",
    answer: "We're actively working on the Android version. Sign up for our newsletter to be notified when it launches.",
  },
]

export default function FAQ() {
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
    <section ref={sectionRef} className="bg-[#FFF9E8] px-4 py-20 md:py-28 md:px-6">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div 
          className={`mb-12 flex flex-col items-center gap-4 text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <h2 className="font-serif text-4xl text-[#1a1a1a] md:text-5xl text-balance">
              Frequently Asked Questions by Parents
            </h2>
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYwnclPB3Ewz92laD8BghCq1DTK1F9.png" 
              alt="Olive mascot"
              className="h-12 w-12 object-contain animate-bounce-slow"
            />
          </div>
          <Button className="mt-4 rounded-full bg-[#3D4F27] px-8 py-6 text-base text-white transition-all duration-300 hover:bg-[#2C3A1C] hover:shadow-lg hover:scale-105">
            <Apple className="mr-2 h-5 w-5" />
            Download for iOS
          </Button>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-0">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className={`border-b border-[#e5e5e0] bg-transparent px-0 py-2 transition-all duration-500 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <AccordionTrigger className="py-5 text-left text-[#1a1a1a] hover:no-underline group">
                <span className="pr-4 text-base font-medium transition-colors group-hover:text-[#3D4F27]">
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[#6b6b6b] leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
