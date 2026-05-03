"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function RouteLines() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1200 800"
        fill="none"
        preserveAspectRatio="none"
      >
        {/* Route from India to Europe */}
        <motion.path
          d="M 600 700 Q 500 500 400 300 T 200 100"
          stroke="url(#gradient1)"
          strokeWidth="2"
          strokeDasharray="8 8"
          fill="none"
          style={{ pathLength }}
        />

        {/* Route from India to Asia */}
        <motion.path
          d="M 600 700 Q 700 500 800 300 T 1000 150"
          stroke="url(#gradient2)"
          strokeWidth="2"
          strokeDasharray="8 8"
          fill="none"
          style={{ pathLength }}
        />

        {/* Route from India to Middle East */}
        <motion.path
          d="M 600 700 Q 550 550 500 400"
          stroke="url(#gradient3)"
          strokeWidth="2"
          strokeDasharray="8 8"
          fill="none"
          style={{ pathLength }}
        />

        {/* Destination dots */}
        <motion.circle cx="200" cy="100" r="6" fill="#f99a07" style={{ opacity: scrollYProgress }} />
        <motion.circle cx="1000" cy="150" r="6" fill="#f99a07" style={{ opacity: scrollYProgress }} />
        <motion.circle cx="500" cy="400" r="6" fill="#f99a07" style={{ opacity: scrollYProgress }} />
        <motion.circle cx="600" cy="700" r="8" fill="#0c4574" />

        <defs>
          <linearGradient id="gradient1" x1="600" y1="700" x2="200" y2="100">
            <stop offset="0%" stopColor="#0c4574" />
            <stop offset="100%" stopColor="#f99a07" />
          </linearGradient>
          <linearGradient id="gradient2" x1="600" y1="700" x2="1000" y2="150">
            <stop offset="0%" stopColor="#0c4574" />
            <stop offset="100%" stopColor="#f99a07" />
          </linearGradient>
          <linearGradient id="gradient3" x1="600" y1="700" x2="500" y2="400">
            <stop offset="0%" stopColor="#0c4574" />
            <stop offset="100%" stopColor="#f99a07" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
