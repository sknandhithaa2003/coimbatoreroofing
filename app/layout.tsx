import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import "./globals.css"

export const metadata: Metadata = { title: "Coimbatore Roofing - Professional Roofing Services", icons: { icon: "/0.png",}, }
export default function RootLayout({ children,}: Readonly<{ children: React.ReactNode}>) 
{
return (
  <html lang="en">
  <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
  <Navbar />
  <main>
    <Suspense fallback={null}>{children}<Analytics /></Suspense>
  </main>
  <Footer />  
  </body>
  </html>
  )
}