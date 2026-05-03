"use client"

import { motion } from "framer-motion"
import { Plane, Palmtree, FileCheck, Route, Ticket, Compass, Map, Shield } from "lucide-react"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Plane,
    title: "Flight Booking",
    description: "Best deals on domestic and international flights with 24/7 support and flexible cancellation policies.",
    color: "text-ocean-600",
    bgColor: "bg-ocean-50 dark:bg-ocean-900/30",
  },
  {
    icon: Palmtree,
    title: "Holiday Packages",
    description: "Curated vacation packages including accommodation, transfers, and guided tours at unbeatable prices.",
    color: "text-gold-600",
    bgColor: "bg-gold-50 dark:bg-gold-900/20",
  },
  {
    icon: FileCheck,
    title: "Visa Assistance",
    description: "Hassle-free visa processing with expert guidance for all major destinations worldwide.",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
  },
  {
    icon: Route,
    title: "Custom Travel Plans",
    description: "Personalized itineraries tailored to your preferences, budget, and travel style.",
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
  },
  {
    icon: Ticket,
    title: "Tour Tickets",
    description: "Skip-the-line tickets for popular attractions, shows, and experiences around the globe.",
    color: "text-rose-600",
    bgColor: "bg-rose-50 dark:bg-rose-900/20",
  },
  {
    icon: Compass,
    title: "Travel Insurance",
    description: "Comprehensive travel insurance coverage for peace of mind on every journey.",
    color: "text-amber-600",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
  },
  {
    icon: Map,
    title: "Group Tours",
    description: "Expertly organized group tours with like-minded travelers to the world's most exciting destinations.",
    color: "text-teal-600",
    bgColor: "bg-teal-50 dark:bg-teal-900/20",
  },
  {
    icon: Shield,
    title: "24/7 Support",
    description: "Round-the-clock assistance before, during, and after your trip for a worry-free experience.",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-sand-50 dark:bg-ocean-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 map-texture opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="text-gold-600 font-medium tracking-widest uppercase text-sm">What We Offer</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-ocean-900 dark:text-white mt-3">
            Our Premium Services
          </h2>
          <p className="text-sand-600 dark:text-sand-300 mt-4 max-w-2xl mx-auto text-lg">
            From flights to visas, we handle every detail so you can focus on creating memories.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full bg-white dark:bg-ocean-900/50 border-sand-200 dark:border-ocean-800 hover:border-gold-400 dark:hover:border-gold-400 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-xl ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className={`w-7 h-7 ${service.color}`} />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-ocean-900 dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sand-600 dark:text-sand-300 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
