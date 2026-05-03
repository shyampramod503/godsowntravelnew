"use client"

import { motion } from "framer-motion"

export function Compass({ className = "" }: { className?: string }) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className={className}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Outer ring */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />

        {/* Cardinal directions */}
        <text x="50" y="12" textAnchor="middle" className="text-xs font-bold" fill="currentColor">N</text>
        <text x="50" y="92" textAnchor="middle" className="text-xs font-bold" fill="currentColor">S</text>
        <text x="12" y="54" textAnchor="middle" className="text-xs font-bold" fill="currentColor">W</text>
        <text x="88" y="54" textAnchor="middle" className="text-xs font-bold" fill="currentColor">E</text>

        {/* Compass needle */}
        <motion.g
          animate={{ rotate: [0, 15, -10, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon points="50,15 45,50 50,85 55,50" fill="currentColor" opacity="0.8" />
          <polygon points="50,15 47,50 50,50 53,50" fill="#f99a07" />
        </motion.g>

        {/* Center dot */}
        <circle cx="50" cy="50" r="4" fill="currentColor" />
      </svg>
    </motion.div>
  )
}
