"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, MessageCircle, Calendar, MapPin, User, Wallet, Plane } from "lucide-react"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { TicketAnimation } from "@/components/animations/ticket-animation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    destination: "",
    date: "",
    budget: "",
  })
  const [showTicket, setShowTicket] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowTicket(true)
    // In production, send email here
  }

  const handleWhatsApp = () => {
    const message = `Hello Gods Own Travel! I would like to book a trip:%0A%0AName: ${formData.name || "Not provided"}%0ADestination: ${formData.destination || "Not selected"}%0ADate: ${formData.date || "Not decided"}%0ABudget: ${formData.budget || "Flexible"}`
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="booking" className="py-24 bg-ocean-900 dark:bg-ocean-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 map-texture opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ocean-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <ScrollReveal>
            <span className="text-gold-400 font-medium tracking-widest uppercase text-sm">Start Your Journey</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-3 mb-6">
              Book Your Dream{" "}
              <span className="text-gold-400 italic">Vacation</span>
            </h2>
            <p className="text-ocean-200 text-lg mb-8 leading-relaxed">
              Fill in your details and let us craft the perfect travel experience for you.
              Our travel experts will get back to you within 24 hours with personalized options.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                { icon: Plane, text: "Best flight deals guaranteed" },
                { icon: Calendar, text: "Flexible booking & cancellation" },
                { icon: Wallet, text: "Transparent pricing, no hidden fees" },
                { icon: MessageCircle, text: "24/7 WhatsApp support" },
              ].map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <span className="text-ocean-100">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          {/* Booking Form */}
          <ScrollReveal delay={0.2}>
            <motion.div
              className="bg-white dark:bg-ocean-800 rounded-2xl p-8 shadow-2xl"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-ocean-100 dark:bg-ocean-700 flex items-center justify-center">
                  <Plane className="w-6 h-6 text-ocean-600 dark:text-ocean-300" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-ocean-900 dark:text-white">Quick Booking</h3>
                  <p className="text-sand-500 dark:text-sand-400 text-sm">Plan your trip in minutes</p>
                </div>
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Full Name
                  </label>
                  <Input
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Destination
                  </label>
                  <Input
                    name="destination"
                    placeholder="e.g., Bali, Paris, Maldives"
                    value={formData.destination}
                    onChange={handleChange}
                    className="h-12"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Travel Date
                    </label>
                    <Input
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="h-12"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200 flex items-center gap-2">
                      <Wallet className="w-4 h-4" />
                      Budget (INR)
                    </label>
                    <Input
                      name="budget"
                      type="number"
                      placeholder="50000"
                      value={formData.budget}
                      onChange={handleChange}
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2 bg-ocean-700 hover:bg-ocean-800"
                  >
                    <Send className="w-4 h-4" />
                    Send Email
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    className="w-full gap-2 border-green-500 text-green-600 hover:bg-green-50"
                    onClick={handleWhatsApp}
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </Button>
                </div>
              </form>

              <p className="text-center text-xs text-sand-400 mt-4">
                By booking, you agree to our Terms & Conditions
              </p>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>

      {/* Ticket Animation Modal */}
      <TicketAnimation
        isOpen={showTicket}
        onClose={() => setShowTicket(false)}
        bookingData={formData}
      />
    </section>
  )
}
