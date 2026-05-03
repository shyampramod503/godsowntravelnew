"use client"

import { Plane, MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Twitter, Youtube } from "lucide-react"

const quickLinks = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "Destinations", href: "#destinations" },
  { name: "Book Now", href: "#booking" },
  { name: "About Us", href: "#about" },
  { name: "Contact", href: "#contact" },
]

const services = [
  "Flight Booking",
  "Holiday Packages",
  "Visa Assistance",
  "Custom Tours",
  "Travel Insurance",
  "Group Tours",
]

export function Footer() {
  return (
    <footer className="bg-ocean-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 map-texture opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Plane className="w-8 h-8 text-gold-400" />
              <div>
                <span className="font-serif text-xl font-bold">Gods Own</span>
                <span className="block text-xs tracking-widest uppercase text-ocean-300">Travel Company</span>
              </div>
            </div>
            <p className="text-ocean-300 text-sm leading-relaxed mb-6">
              Your trusted partner for premium travel experiences. We turn your travel dreams into reality with personalized service and expert guidance.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-ocean-800 hover:bg-gold-500 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-gold-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-ocean-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-gold-400">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-ocean-300 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-gold-400">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-ocean-300 text-sm">
                  MG Road, Kochi, Kerala<br />
                  India - 682011
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-ocean-300 hover:text-gold-400 transition-colors text-sm">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <a href="mailto:hello@godsowntravel.com" className="text-ocean-300 hover:text-gold-400 transition-colors text-sm">
                  hello@godsowntravel.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-ocean-300 hover:text-gold-400 transition-colors text-sm">
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-ocean-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-ocean-400 text-sm">
            Copyright 2024 Gods Own Travel Company. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-ocean-400 hover:text-gold-400 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-ocean-400 hover:text-gold-400 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-ocean-400 hover:text-gold-400 text-sm transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
