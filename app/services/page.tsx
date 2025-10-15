"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Building2, Wrench, Hammer, Shield, Zap, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const services = [
  { id: 1, icon: Home, title: "Residential Roofing", description: "Complete roofing solutions for homes with premium materials and expert installation.", images: ["/16.jpg", "/13.jpg", "/11.jpg", "/17.jpg"], features: ["Tile Roofing Installation", "Metal Roofing Systems", "Asphalt Shingle Roofing", "Flat Roof Solutions", "Roof Ventilation Systems", "Gutter Installation"], pricing: "Starting from ₹500/sq ft", popular: true },
  { id: 2, icon: Building2, title: "Commercial Roofing", description: "Professional commercial roofing services for businesses and industrial properties.", images: ["/80.webp","/81.webp", "/82.webp","/83.webp" ], features: ["Industrial Roofing Solutions", "Warehouse Roofing", "Office Building Roofs", "Retail Space Roofing", "Factory Roof Systems", "Large-Scale Projects"], pricing: "Custom Quote Required", popular: true },
  { id: 3, icon: Wrench, title: "Roof Repair Services", description: "Quick and reliable roof repair services to fix leaks and structural damage.", images: ["/38.jpg", "/33.jpg", "/26.jpg"], features: ["Leak Detection & Repair", "Tile Replacement", "Structural Damage Repair", "Storm Damage Restoration", "Preventive Maintenance", "Emergency Repairs"], pricing: "Starting from ₹2,500", popular: true },
  { id: 4, icon: Hammer, title: "New Roof Installation", description: "Complete new roof installation with premium materials and expert craftsmanship.", images: ["/84.webp", "/85.webp", "/86.webp"], features: ["New Construction Roofing", " Roof Replacement", "Material Guidance", "Structural Assessment", "Quality Installation", "Warranty Coverage"], pricing: "Starting from ₹200/sq ft", popular: true },
  { id: 5, icon: Shield, title: "Waterproofing Solutions", description: "Advanced waterproofing to protect your property from water damage.", images: ["/36.jpg", "/2.jpg", "/04.jpg"], features: ["Membrane Waterproofing", "Liquid Waterproofing", "Terrace Waterproofing", "Basement Waterproofing", "Sealant Application", "Drainage Solutions"], pricing: "Starting from ₹400/sq ft", popular: true },
  { id: 6, icon: Zap, title: "Emergency Services", description: "24/7 emergency roofing services for urgent repairs and storm damage.", images: ["/5.jpg", "/18.jpg", "/11.jpg"], features: ["24/7 Emergency Response", "Storm Damage Assessment", "Temporary Repairs", "Insurance Claim Support", "Rapid Response Team", "Priority Scheduling"], pricing: "Emergency rates apply", popular: true }
];

export default function ServicesPage() {
return (<>
  <section className="py-5 md:py-10 lg:py-10 px-4 md:px-6 ">
  <div className="text-center mx-auto">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light pt-20 mb-4">Our Roofing Services </h2>
    <p className="text-md md:text-lg"> Comprehensive roofing solutions for residential and commercial properties in Coimbatore. Quality workmanship, premium materials, and expert installation guaranteed..</p>
  </div>
  </section>

  <section className="py-10 bg-gray-50">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {services.map((service) => {
    const ServiceIcon = service.icon;
    return (
    <Card key={service.id} className="group shadow-xl hover:shadow-2xl transition-all duration-300 border-border overflow-hidden">
    <Carousel plugins={[ Autoplay({ delay: 3000, stopOnInteraction: true,}),]} opts={{ align: "start", loop: true,}} className="relative -mt-6 w-full h-[300px]">
      <CarouselContent className="h-[300px] m-0">
        {service.images.map((imagePath, index) => (
        <CarouselItem key={index} className="p-0">
          <img src={imagePath || "/placeholder.svg"} alt={`${service.title} slide ${index + 1}`} className="w-full h-full object-cover"/>
        </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 text-white bg-black/50 hover:bg-black/75 z-20" />
      <CarouselNext className="absolute right-4 text-white bg-black/50 hover:bg-black/75 z-20" />
        {service.popular && (<Badge className="absolute top-4 left-4 bg-teal-600 hover:bg-teal-700 text-white z-20 shadow-md">Most Popular</Badge>)}
    </Carousel>
    <CardHeader className="space-y-4">
      <div className="flex items-center space-x-3">
        <div className="h-10 w-10 bg-teal-100 rounded-lg flex items-center justify-center"><ServiceIcon className="h-5 w-5 text-teal-600" /></div>
        <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
      </div>
      <CardDescription className="text-gray-700 leading-relaxed">{service.description}</CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
    <div className="space-y-3">
      <h4 className="font-semibold text-gray-800">What's Included:</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {service.features.map((feature, featureIndex) => (
          <div key={featureIndex} className="flex items-center space-x-2 text-sm"><CheckCircle className="h-4 w-4 text-teal-500 flex-shrink-0" /><span className="text-muted-foreground">{feature}</span></div>
        ))}
      </div>
    </div>
    <div className="flex items-center justify-between pt-4 border-t border-border">
      <div className="space-y-1">
        <div className="text-sm text-muted-foreground">Starting Price</div>
        <div className="text-lg font-semibold text-teal-600">{service.pricing}</div>
      </div>
    <a href="/contact"><button className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-4 py-2 rounded-lg shadow-md"> Get Quote</button></a>
    </div>
    </CardContent>
    </Card>
    );
  })}
  </div>
  </div>
  </section>

{/* Process Section */}
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
  <div className="text-center space-y-4 mb-10">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light">Our Service Process</h2>
    <p className="text-md md:text-lg text-gray-600">We follow a systematic approach to ensure quality results and customer satisfaction.</p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  {[{ step: "01", title: "Free Inspection", description: "Comprehensive roof assessment and damage evaluation" },
    { step: "02", title: "Detailed Quote", description: "Transparent pricing with material and labor breakdown" },
    { step: "03", title: "Expert Installation", description: "Professional installation by certified roofing specialists" },
    { step: "04", title: "Quality Assurance", description: "Final inspection and warranty coverage for peace of mind" }
  ].map((process, index) => (
  <div key={index} className="text-center space-y-4 p-4 border-t-4 border-teal-500 border rounded-lg bg-white shadow-lg hover:scale-105 hover:shadow-2xl">
  <div className="h-16 w-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto -mt-10 mb-4 shadow-xl"><span className="text-2xl font-bold text-white">{process.step}</span></div>
    <h3 className="text-xl font-semibold text-gray-900">{process.title}</h3>
    <p className="text-gray-600 leading-relaxed">{process.description}</p>
  </div>
  ))}
  </div>
  </div>
</>)
}