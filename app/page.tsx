"use client"

import { LoadingScreen } from "@/components/loading-screen"
import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Destinations } from "@/components/sections/destinations"
import { Booking } from "@/components/sections/booking"
import { Testimonials } from "@/components/sections/testimonials"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"

export default function Home() {
  return (
    <LoadingScreen>
      <main className="relative">
        <Navbar />
        <Hero />
        <Services />
        <Destinations />
        <Booking />
        <Testimonials />
        <About />
        <Contact />
        <Footer />
        <FloatingWhatsApp />
      </main>
    </LoadingScreen>
  )
}
