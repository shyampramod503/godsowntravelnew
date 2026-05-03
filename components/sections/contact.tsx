"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, MessageCircle, Clock, Send } from "lucide-react"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-ocean-900 dark:bg-ocean-950 relative overflow-hidden">
      <div className="absolute inset-0 map-texture opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="text-gold-400 font-medium tracking-widest uppercase text-sm">Get in Touch</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-3">
            Let&apos;s Plan Your Next Adventure
          </h2>
          <p className="text-ocean-200 mt-4 max-w-2xl mx-auto text-lg">
            Have questions? We&apos;d love to hear from you. Reach out and our team will respond within 24 hours.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <ScrollReveal>
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: Phone,
                    title: "Phone",
                    info: "+91 98765 43210",
                    sub: "Mon-Sat, 9am-8pm IST",
                    action: "tel:+919876543210",
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    info: "hello@godsowntravel.com",
                    sub: "We reply within 24 hours",
                    action: "mailto:hello@godsowntravel.com",
                  },
                  {
                    icon: MapPin,
                    title: "Office",
                    info: "MG Road, Kochi, Kerala",
                    sub: "India - 682011",
                    action: "#",
                  },
                  {
                    icon: Clock,
                    title: "Working Hours",
                    info: "Mon - Saturday",
                    sub: "9:00 AM - 8:00 PM IST",
                    action: "#",
                  },
                ].map((item) => (
                  <motion.a
                    key={item.title}
                    href={item.action}
                    whileHover={{ scale: 1.03 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center mb-4 group-hover:bg-gold-500/30 transition-colors">
                      <item.icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-ocean-200 text-sm">{item.info}</p>
                    <p className="text-ocean-400 text-xs mt-1">{item.sub}</p>
                  </motion.a>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 bg-green-600 hover:bg-green-700 rounded-xl p-5 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg">Chat on WhatsApp</h3>
                  <p className="text-green-100 text-sm">Get instant replies for quick queries</p>
                </div>
              </motion.a>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal delay={0.2}>
            <div className="bg-white dark:bg-ocean-800 rounded-2xl p-8 shadow-2xl">
              <h3 className="font-serif text-2xl font-bold text-ocean-900 dark:text-white mb-6">
                Send us a Message
              </h3>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200">First Name</label>
                    <Input placeholder="John" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200">Last Name</label>
                    <Input placeholder="Doe" className="h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200">Email</label>
                  <Input type="email" placeholder="john@example.com" className="h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200">Phone</label>
                  <Input type="tel" placeholder="+91 98765 43210" className="h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-ocean-800 dark:text-ocean-200">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your dream trip..."
                    className="w-full rounded-md border border-sand-300 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-sand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500 focus-visible:ring-offset-2 resize-none"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full gap-2 bg-ocean-700 hover:bg-ocean-800">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            </div>
          </ScrollReveal>
        </div>

        {/* Map Embed */}
        <ScrollReveal className="mt-12">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.5870406277794!2d76.2836143147947!3d9.967449992871665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d4c9c4b8c4f%3A0x7e0d5e5e5e5e5e5e!2sMG%20Road%2C%20Kochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
