"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const destinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    price: "₹1,25,000",
    rating: 4.9,
    reviews: 234,
    tag: "Trending",
    description: "White-washed buildings, stunning sunsets, and crystal-clear waters await.",
  },
  {
    id: 2,
    name: "Bali, Indonesia",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    price: "₹85,000",
    rating: 4.8,
    reviews: 189,
    tag: "Popular",
    description: "Tropical paradise with lush rice terraces, ancient temples, and vibrant culture.",
  },
  {
    id: 3,
    name: "Swiss Alps",
    country: "Switzerland",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    price: "₹2,10,000",
    rating: 4.9,
    reviews: 312,
    tag: "Luxury",
    description: "Majestic mountains, pristine lakes, and world-class skiing experiences.",
  },
  {
    id: 4,
    name: "Kyoto, Japan",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    price: "₹1,65,000",
    rating: 4.7,
    reviews: 156,
    tag: "Cultural",
    description: "Ancient temples, traditional gardens, and the art of Japanese hospitality.",
  },
  {
    id: 5,
    name: "Maldives",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    price: "₹1,95,000",
    rating: 4.9,
    reviews: 278,
    tag: "Honeymoon",
    description: "Overwater villas, turquoise lagoons, and ultimate romantic escapes.",
  },
  {
    id: 6,
    name: "Dubai, UAE",
    country: "UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    price: "₹95,000",
    rating: 4.6,
    reviews: 445,
    tag: "Shopping",
    description: "Modern marvels, luxury shopping, and desert adventures in one dynamic city.",
  },
]

export function Destinations() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % Math.ceil(destinations.length / 3))
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + Math.ceil(destinations.length / 3)) % Math.ceil(destinations.length / 3))
  }

  return (
    <section id="destinations" className="py-24 bg-white dark:bg-ocean-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-gold-600 font-medium tracking-widest uppercase text-sm">Top Destinations</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-ocean-900 dark:text-white mt-3">
            Popular Places to Visit
          </h2>
          <p className="text-sand-600 dark:text-sand-300 mt-4 max-w-2xl mx-auto text-lg">
            Handpicked destinations that promise unforgettable experiences and lasting memories.
          </p>
        </ScrollReveal>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <ScrollReveal key={dest.id} delay={index * 0.1}>
              <motion.div
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredId(dest.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Image */}
                <div className="aspect-[4/5] relative overflow-hidden">
                  <motion.img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover"
                    animate={{ scale: hoveredId === dest.id ? 1.1 : 1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Tag */}
                  <Badge variant="gold" className="absolute top-4 left-4">
                    {dest.tag}
                  </Badge>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <AnimatePresence>
                      {hoveredId === dest.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          className="mb-3"
                        >
                          <p className="text-white/90 text-sm">{dest.description}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-1 mb-2">
                      <MapPin className="w-4 h-4 text-gold-400" />
                      <span className="text-white/80 text-sm">{dest.country}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-2">{dest.name}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
                        <span className="text-white font-medium">{dest.rating}</span>
                        <span className="text-white/60 text-sm">({dest.reviews})</span>
                      </div>
                      <div className="text-right">
                        <p className="text-gold-400 font-bold text-lg">{dest.price}</p>
                        <p className="text-white/60 text-xs">per person</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden">
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide">
              {destinations.map((dest) => (
                <div
                  key={dest.id}
                  className="flex-shrink-0 w-80 snap-center"
                >
                  <div className="relative rounded-2xl overflow-hidden">
                    <div className="aspect-[3/4] relative">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <Badge variant="gold" className="absolute top-4 left-4">
                        {dest.tag}
                      </Badge>
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="flex items-center gap-1 mb-2">
                          <MapPin className="w-4 h-4 text-gold-400" />
                          <span className="text-white/80 text-sm">{dest.country}</span>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-white mb-2">{dest.name}</h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
                            <span className="text-white font-medium">{dest.rating}</span>
                          </div>
                          <p className="text-gold-400 font-bold">{dest.price}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* View All Button */}
        <ScrollReveal className="text-center mt-12">
          <Button variant="outline" size="lg" className="gap-2 border-ocean-700 text-ocean-700 hover:bg-ocean-700 hover:text-white">
            View All Destinations
            <ArrowRight className="w-4 h-4" />
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
