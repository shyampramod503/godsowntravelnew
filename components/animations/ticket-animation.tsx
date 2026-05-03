"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Plane, Calendar, MapPin, User, X } from "lucide-react"

interface TicketAnimationProps {
  isOpen: boolean
  onClose: () => void
  bookingData: {
    name: string
    destination: string
    date: string
  }
}

export function TicketAnimation({ isOpen, onClose, bookingData }: TicketAnimationProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -300, scale: 0.8, rotateX: 45 }}
            animate={{ y: 0, scale: 1, rotateX: 0 }}
            exit={{ y: 300, scale: 0.8, rotateX: -45 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="relative w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ticket Container */}
            <div className="relative bg-white dark:bg-ocean-900 rounded-lg overflow-hidden shadow-2xl">
              {/* Perforated top edge */}
              <div className="absolute top-0 left-0 right-0 h-4 flex justify-between px-2">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="w-3 h-3 rounded-full bg-black/60 -mt-1.5" />
                ))}
              </div>

              {/* Ticket Header */}
              <div className="bg-ocean-700 text-white p-6 pt-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Plane className="w-6 h-6" />
                    <span className="font-serif text-lg font-bold">Gods Own Travel</span>
                  </div>
                  <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-ocean-200 text-sm uppercase tracking-widest">Boarding Pass</p>
                  <h3 className="text-2xl font-serif font-bold mt-1">{bookingData.destination || "Your Destination"}</h3>
                </div>
              </div>

              {/* Perforated middle */}
              <div className="relative h-8 bg-sand-50 dark:bg-ocean-800">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-black/60 rounded-r-full" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-black/60 rounded-l-full" />
                <div className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-sand-300 dark:border-ocean-600" />
              </div>

              {/* Ticket Body */}
              <div className="p-6 bg-sand-50 dark:bg-ocean-800">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-sand-500 dark:text-ocean-400 uppercase tracking-wider">Passenger</p>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-ocean-600" />
                      <p className="font-medium text-ocean-900 dark:text-white">{bookingData.name || "Guest"}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-sand-500 dark:text-ocean-400 uppercase tracking-wider">Date</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-ocean-600" />
                      <p className="font-medium text-ocean-900 dark:text-white">{bookingData.date || "TBD"}</p>
                    </div>
                  </div>
                  <div className="space-y-1 col-span-2">
                    <p className="text-xs text-sand-500 dark:text-ocean-400 uppercase tracking-wider">Destination</p>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-ocean-600" />
                      <p className="font-medium text-ocean-900 dark:text-white">{bookingData.destination || "Select Destination"}</p>
                    </div>
                  </div>
                </div>

                {/* Barcode */}
                <div className="mt-6 flex justify-center">
                  <div className="flex gap-1">
                    {Array.from({ length: 40 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-ocean-800 dark:bg-white"
                        style={{
                          width: Math.random() > 0.5 ? 2 : 4,
                          height: 40,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-center text-xs text-sand-400 mt-2 font-mono">GOTC-{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
              </div>

              {/* Perforated bottom edge */}
              <div className="absolute bottom-0 left-0 right-0 h-4 flex justify-between px-2">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="w-3 h-3 rounded-full bg-black/60 -mb-1.5" />
                ))}
              </div>
            </div>

            {/* Success Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-center"
            >
              <p className="text-white text-lg font-medium">Your journey begins here!</p>
              <p className="text-white/70 text-sm mt-1">We will contact you shortly to confirm your booking.</p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
