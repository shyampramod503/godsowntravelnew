"use client"

import { motion } from "framer-motion"
import { Heart, Globe, Shield, Users, Award, Clock } from "lucide-react"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { Compass } from "@/components/animations/compass"

const values = [
  {
    icon: Heart,
    title: "Personalized Care",
    description: "Every journey is unique. We tailor each trip to match your dreams and preferences.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Partnerships with top airlines, hotels, and local guides across 50+ countries.",
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description: "Licensed, insured, and committed to your safety and satisfaction on every trip.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our travel consultants have visited the destinations they recommend.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized as India's top travel agency for 3 consecutive years.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock assistance via phone, email, and WhatsApp.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-ocean-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image & Compass */}
          <ScrollReveal className="relative">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Travel Experience"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Compass */}
              <motion.div
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-white dark:bg-ocean-800 rounded-2xl shadow-xl p-4"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Compass className="w-full h-full text-ocean-700 dark:text-ocean-300" />
              </motion.div>

              {/* Experience Badge */}
              <motion.div
                className="absolute -top-4 -left-4 bg-gold-500 text-white rounded-2xl p-4 shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-3xl font-serif font-bold">15+</div>
                <div className="text-xs uppercase tracking-wider">Years</div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Right - Content */}
          <div>
            <ScrollReveal>
              <span className="text-gold-600 font-medium tracking-widest uppercase text-sm">About Us</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-ocean-900 dark:text-white mt-3 mb-6">
                Crafting Memories,{" "}
                <span className="text-gold-500 italic">One Journey</span> at a Time
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-sand-600 dark:text-sand-300 text-lg leading-relaxed mb-6">
                Founded in 2009, Gods Own Travel Company began with a simple mission: to make world travel 
                accessible, enjoyable, and stress-free for everyone. What started as a small desk in Kochi 
                has grown into one of India&apos;s most trusted travel partners.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-sand-600 dark:text-sand-300 text-lg leading-relaxed mb-8">
                We believe that travel is not just about reaching a destination - it is about the experiences, 
                the people you meet, and the memories you create. Our team of passionate travelers works 
                tirelessly to ensure every trip is nothing short of extraordinary.
              </p>
            </ScrollReveal>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} delay={0.1 * index}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-sand-50 dark:hover:bg-ocean-900 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-ocean-100 dark:bg-ocean-800 flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-5 h-5 text-ocean-600 dark:text-ocean-300" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-ocean-900 dark:text-white text-sm">{value.title}</h4>
                      <p className="text-sand-500 dark:text-sand-400 text-xs mt-1 leading-relaxed">{value.description}</p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
