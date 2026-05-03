"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Plane } from "lucide-react"
import { useState, useEffect } from "react"

export function LoadingScreen({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-ocean-950 flex flex-col items-center justify-center"
          >
            {/* Plane Animation */}
            <motion.div
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <motion.div
                animate={{ 
                  x: [0, 20, -10, 15, 0],
                  y: [0, -15, 10, -5, 0],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Plane className="w-20 h-20 text-gold-400" />
              </motion.div>

              {/* Trail */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 200 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute top-1/2 right-full h-0.5 bg-gradient-to-r from-transparent to-gold-400/50"
              />
            </motion.div>

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-center"
            >
              <h1 className="font-serif text-3xl font-bold text-white">Gods Own</h1>
              <p className="text-gold-400 text-sm tracking-widest uppercase mt-1">Travel Company</p>
            </motion.div>

            {/* Loading Bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="mt-8 h-1 bg-gold-400 rounded-full"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-4 text-ocean-400 text-sm"
            >
              Preparing your journey...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && children}
    </>
  )
}
