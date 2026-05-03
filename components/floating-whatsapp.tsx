"use client"

import { motion } from "framer-motion"
import { MessageCircle, X } from "lucide-react"
import { useState } from "react"

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Bubble */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="mb-4 bg-white dark:bg-ocean-800 rounded-2xl shadow-2xl p-4 w-72 border border-sand-200 dark:border-ocean-700"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm text-ocean-900 dark:text-white">Gods Own Travel</p>
                <p className="text-xs text-green-500">Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-sand-100 dark:hover:bg-ocean-700 rounded-full">
              <X className="w-4 h-4 text-sand-500" />
            </button>
          </div>
          <div className="bg-sand-50 dark:bg-ocean-900 rounded-xl p-3 mb-3">
            <p className="text-sm text-ocean-700 dark:text-ocean-200">
              Hello! How can we help you plan your next adventure?
            </p>
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="block w-full bg-green-500 hover:bg-green-600 text-white text-center py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            Start Chat
          </a>
        </motion.div>
      )}

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center text-white"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </motion.button>
    </div>
  )
}
