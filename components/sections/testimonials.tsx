"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { ScrollReveal } from "@/components/animations/scroll-reveal"

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, India",
    avatar: "PS",
    rating: 5,
    text: "Absolutely seamless experience! Everything was perfectly planned from flights to hotel transfers. The team at Gods Own Travel went above and beyond to make our honeymoon special. Highly recommended!",
    trip: "Maldives Honeymoon",
  },
  {
    id: 2,
    name: "James Anderson",
    location: "London, UK",
    avatar: "JA",
    rating: 5,
    text: "I have traveled with many agencies, but none compare to the personalized service here. They handled my visa, flights, and even suggested hidden gems in Bali that weren't in any guidebook.",
    trip: "Bali Adventure",
  },
  {
    id: 3,
    name: "Anita Patel",
    location: "Ahmedabad, India",
    avatar: "AP",
    rating: 5,
    text: "Took my parents on a Europe tour and it was magical. The attention to detail was incredible - from wheelchair accessibility to vegetarian meal preferences. They truly care about their clients.",
    trip: "Europe Family Tour",
  },
  {
    id: 4,
    name: "Michael Chen",
    location: "Singapore",
    avatar: "MC",
    rating: 5,
    text: "Booked a last-minute business trip to Dubai and they managed everything within 48 hours. The rates were better than what I found online. Professional and reliable service every time.",
    trip: "Dubai Business Trip",
  },
  {
    id: 5,
    name: "Sarah Williams",
    location: "Sydney, Australia",
    avatar: "SW",
    rating: 5,
    text: "The custom itinerary for our Japan trip was phenomenal. They included experiences we never would have found ourselves - tea ceremonies, local food tours, and even a stay in a traditional ryokan.",
    trip: "Japan Cultural Tour",
  },
  {
    id: 6,
    name: "Rahul Kapoor",
    location: "Delhi, India",
    avatar: "RK",
    rating: 5,
    text: "Best travel agency I have ever used. The WhatsApp support is a game-changer - I could reach them anytime during my trip. They even helped me when I lost my passport in Thailand!",
    trip: "Thailand Backpacking",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-sand-100 dark:bg-ocean-900 relative overflow-hidden">
      <div className="absolute inset-0 map-texture opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="text-gold-600 font-medium tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-ocean-900 dark:text-white mt-3">
            What Travelers Say
          </h2>
          <p className="text-sand-600 dark:text-sand-300 mt-4 max-w-2xl mx-auto text-lg">
            Real stories from real travelers who trusted us with their journeys.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-ocean-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative"
              >
                {/* Quote Icon */}
                <Quote className="absolute top-4 right-4 w-8 h-8 text-gold-200 dark:text-gold-800" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-ocean-700 dark:text-ocean-200 text-sm leading-relaxed mb-6">
                  &quot;{testimonial.text}&quot;
                </p>

                {/* Trip Badge */}
                <div className="inline-block px-3 py-1 rounded-full bg-ocean-50 dark:bg-ocean-700 text-ocean-600 dark:text-ocean-300 text-xs font-medium mb-4">
                  {testimonial.trip}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-sand-200 dark:border-ocean-700">
                  <div className="w-10 h-10 rounded-full bg-ocean-700 dark:bg-ocean-600 flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-ocean-900 dark:text-white text-sm">{testimonial.name}</p>
                    <p className="text-sand-500 dark:text-sand-400 text-xs">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
