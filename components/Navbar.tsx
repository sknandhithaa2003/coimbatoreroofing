"use client"
import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

return (
  <header className="fixed bg-black text-white top-0 z-9999 w-full ">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">
  <div className="flex h-16 items-center justify-between">
    <a href="/" className="flex items-center space-x-2"><img src="/0.png"alt="Logo" className="h-10 w-10 object-contain"/><span className="font-bold text-xl">Coimbatore Roofing</span></a>
    <nav className="hidden md:flex items-center space-x-8">
      <a href="/" >Home</a>
      <a href="/about" >About</a>
      <a href="/services" >Services</a>
      <a href="/products" >Products</a>
      <a href="/projects">Projects</a>
      <a href="/contact ">Contact</a>
    </nav>
    <div className="hidden lg:flex items-center space-x-4">
      <a href="tel:8838008067"className="flex items-center space-x-2 text-md underline hover:text-teal-700 transition-colors"><Phone className="h-4 w-4" /><span>+91 88380 08067</span></a>
      <a href="/contact"><button className="bg-accent hover:bg-accent/90  px-4 py-2 rounded-md"> Get Quote</button></a>
    </div>
    <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
  </div>
  {isMenuOpen && (
  <div className="md:hidden z-[999] bg-black py-4 border-t border-border">
    <nav className="flex flex-col space-y-4">
      <a href="/" >Home</a>
      <a href="/about" >About</a>
      <a href="/services" >Services</a>
      <a href="/products ">Products</a>
      <a href="/projects ">Projects</a>
      <a href="/contact ">Contact</a>
      <a href="tel:8838008067"className="flex items-center space-x-2 text-md underline hover:text-teal-700 transition-colors"><Phone className="h-4 w-4" /><span>+91 88380 08067</span></a>
      <a href="/contact"><button className="bg-accent hover:bg-accent/90  px-4 py-2 rounded-md"> Get Quote</button></a>
    </nav>
  </div>
  )}
  </div>
  </header>
  )
}