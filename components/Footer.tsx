import { Facebook, Instagram } from "lucide-react"
export default function Footer() {
return (
  <footer className="bg-black text-white py-10 md:py-10 lg:py-5 px-4 md:px-6 ">
  <div className="max-w-7xl mx-auto">
    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12 mb-8 md:mb-12 pt-5">
    <div className="sm:col-span-2 md:col-span-2">
      <span className="text-xl md:text-2xl font-semibold ">Coimbatore Roofing</span>
      <p className="text-sm md:text-base text-gray-300 mt-4 mb-4 md:mb-6 max-w-md leading-relaxed"> Professional roofing services in Coimbatore with over 15 years of experience. Quality materials, expert craftsmanship, and reliable service.</p>
      <div className="flex space-x-3 md:space-x-4">
        <a href="https://facebook.com"target="_blank" rel="noopener noreferrer" className="w-8 md:w-10 h-8 md:h-10 bg-accent rounded-full flex items-center justify-center"><Facebook className="text-white w-4 h-4 md:w-5 md:h-5" /></a>
        <a href="https://www.instagram.com/coimbatore_roofing/?igsh=cjQ3aDNhbGt3YWZn#" target="_blank" rel="noopener noreferrer"className="w-8 md:w-10 h-8 md:h-10  bg-accent rounded-full flex items-center justify-center"><Instagram className="text-white w-4 h-4 md:w-5 md:h-5" /></a>
      </div>
    </div>

    <div><h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6">Services</h3><ul className="space-y-2 md:space-y-3">
      <li><a href="/services" className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">Roof Installation</a></li>
      <li><a href="/services" className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">Roof Repair</a></li>
      <li><a href="/services" className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">Commercial Roofing</a></li>
      <li><a href="/services" className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"> Residential Roofing</a></li>
      <li><a href="/services" className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">Roof Maintenance </a></li></ul>
    </div>

    <div><h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6">Contact</h3>
      <div className="flex flex-col space-y-2 md:space-y-4">
        <p className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">Peelamedu, Maheshwari Nagar, Coimbatore, Tamil Nadu 641004</p>
        <a href="tel:9840344396" className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">8838008067</a>
        <a href="mailto:vborncreation@gmail.com" className="text-sm md:text-base text-gray-300 hover:text-white transition-colors" >coimbatoreroofing@gmail.com</a>
        <p className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">Mon - Sat : 9.30am - 7.00 pm</p>
      </div>
    </div>
    </div>
        
    <div className="border-t border-gray-800 pt-3  flex flex-col md:flex-row justify-between items-center">
      <p className="text-gray-300 text-xs md:text-sm hover:text-white transition-colors">© Copyright 2025. All rights reserved.</p>
      <div className="flex space-x-1 md:space-x-1 text-xs md:text-sm"><p className="text-gray-300 hover:text-white transition-colors">Powered by Nandhithaa SK  </p></div>
    </div>
  </div>
  </footer>
  )
}