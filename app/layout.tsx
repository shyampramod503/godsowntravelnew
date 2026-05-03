import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Gods Own Travel Company | Premium Travel Experiences",
  description: "Explore the world with Gods Own Travel Company. Premium flight booking, holiday packages, visa assistance, and custom travel plans.",
  keywords: "travel, flights, holidays, visa, tours, premium travel, luxury travel",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-sand-50 dark:bg-ocean-950 transition-colors duration-300">
        {children}
      </body>
    </html>
  )
}
