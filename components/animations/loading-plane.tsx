"use client"

import { motion } from "framer-motion"

export function LoadingPlane() {
  return (
    <motion.div
      initial={{ x: "-100%", opacity: 0 }}
      animate={{ x: "100vw", opacity: [0, 1, 1, 0] }}
      transition={{ duration: 3, ease: "easeInOut" }}
      className="fixed top-1/2 left-0 z-[100] pointer-events-none"
    >
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" className="text-ocean-600">
        <path
          d="M2 12h20M2 12l4-4M2 12l4 4M22 12l-4-4M22 12l-4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
          fill="currentColor"
          opacity="0.2"
        />
      </svg>
    </motion.div>
  )
}
