"use client"
import {  Shield, Star, Target, Heart } from "lucide-react"

const values = [
  { icon: <Shield size={36} />, title: "Quality First", description: "We never compromise on quality. Every project uses premium materials and expert craftsmanship." },
  { icon: <Heart size={36} />, title: "Customer Care", description: "Your satisfaction is our priority. We listen, understand, and deliver beyond expectations." },
  { icon: <Target size={36} />, title: "Precision Work", description: "Attention to detail in every aspect, from planning to execution and final inspection." },
  { icon: <Star size={36} />, title: "Excellence", description: "Continuous improvement and staying updated with latest roofing technologies and techniques." }
];

export default function AboutPage() {
return ( <>              
  <section className="py-5 md:py-10 lg:py-10 px-4 md:px-6 bg-white">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up pt-20 mb-4">About Us</h2>
  <div className="pt-3 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
  <div className="order-2 md:order-1">
    <p className="text-md md:text-lg mb-3">Founded in 2009, Coimbatore Roofing began as a small family business with a simple mission: to provide honest, reliable roofing services to our community. What started with just two people and a truck has grown into one of Coimbatore's most trusted roofing companies.</p>
    <p className="text-md md:text-lg mb-3">Over the years, we've built our reputation on quality workmanship, fair pricing, and exceptional customer service. We've weathered economic storms and industry changes by staying true to our core values and continuously improving our services.Values and continuously improving our services.</p>
    <p className="text-md md:text-lg mb-3">Today, we're proud to have completed over 500 projects, from simple repairs to complex commercial installations. Our team of certified professionals continues to serve Coimbatore and surrounding areas with the same dedication and attention to detail that founded our company.</p>
  </div>
  <div className="relative order-1 md:order-2 ">
    <img src="/5.jpg" loading="lazy" alt="Our design studio"className="rounded-3xl shadow-2xl w-[300px] md:w-[400px] lg:w-[450px] transition-transform duration-500 ease-in-out hover:scale-105  active:scale-95 motion-safe:animate-fade-in-up"/> 
  </div>
  </div>
  </div>
  </section>

{/* Our Values */}
  <section className="py-10 px-6 bg-gray-50 text-center">
  <div className="max-w-5xl mx-auto">
      <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-light animate-fade-in-up mb-4">Our Values</h2>
      <p className="text-md md:text-lg text-gray-700 max-w-3xl mb-10 mx-auto">These core values guide everything we do and shape the way we approach every project.</p>
    <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
      {values.map((value, index) => (
    <div key={index} className=" p-5 bg-white border border-teal-900 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-center mb-4 space-x-3">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-teal-700">{value.icon}</div>
      <h3 className="text-md md:text-lg font-semibold">{value.title}</h3>
    </div>
    <p className="text-md md:text-lg text-left text-gray-600">{value.description}</p>
    </div>
    ))}
    </div>
  </div>
  </section>
  
{/* Cta section */}
  <section className="py-10 px-6 bg-white">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up mb-4">Ready to Transform Your Space?</h2>
    <p className="text-md md:text-lg text-gray-700 mb-8"> Experience the difference that quality workmanship and exceptional service can make for your roofingproject.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/contact" className="bg-teal-700 text-white px-8 py-3 mb-10 rounded-full transition-all duration-300 hover:scale-105">Start Your Project</a>
      </div>
  </div>
  </section>
</>)
}