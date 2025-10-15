"use client"
import { Shield, Award, Users , Home, Building2, Wrench, Hammer, Zap  , CheckCircle,  Clock, Star} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import  CountUp from "@/components/ui/CountUp";
// import Particles from "@/components/ui/Particles";
import Prism from "@/components/ui/Prism";

const features = ["Licensed and insured roofing contractors", "Premium quality materials from trusted suppliers", "Expert craftsmanship with attention to detail", "Comprehensive warranty on all work", "Free estimates and competitive pricing", "Emergency repair services available"];
const services = [
  { icon: Home, title: "Residential Roofing", description: "Complete roofing solutions for homes including installation, repair, and maintenance of all roof types.", features: ["Tile Roofing", "Metal Roofing", "Asphalt Shingles", "Flat Roofing"] },
  { icon: Building2, title: "Commercial Roofing", description: "Professional commercial roofing services for businesses, warehouses, and industrial buildings.", features: ["Industrial Roofing", "Warehouse Roofing", "Office Buildings", "Retail Spaces"] },
  { icon: Wrench, title: "Roof Repair", description: "Quick and reliable roof repair services to fix leaks, damaged tiles, and structural issues.", features: ["Leak Repair", "Tile Replacement", "Structural Repair", "Emergency Service"] },
  { icon: Hammer, title: "Roof Installation", description: "New roof installation with premium materials and expert craftsmanship for lasting protection.", features: ["New Construction", "Roof Replacement", "Material Selection", "Quality Guarantee"] },
  { icon: Shield, title: "Waterproofing", description: "Advanced waterproofing solutions to protect your property from water damage and leaks.", features: ["Membrane Installation", "Sealant Application", "Drainage Systems", "Preventive Care"] },
  { icon: Zap, title: "Emergency Services", description: "24/7 emergency roofing services for urgent repairs and storm damage restoration.", features: ["Storm Damage", "Urgent Repairs", "24/7 Availability", "Quick Response"] }
];
const testimonials = [
  { name: "Rajesh Kumar", location: "RS Puram, Coimbatore", rating: 5, text: "Excellent service! They replaced our entire roof and the quality is outstanding. The team was professional and completed the work on time. Highly recommended!" },
  { name: "Priya Sharma", location: "Saibaba Colony, Coimbatore", rating: 5, text: "Had a leak in our roof during monsoon. They responded quickly and fixed it perfectly. No issues since then. Great customer service and fair pricing." },
  { name: "Murugan Industries", location: "Peelamedu, Coimbatore", rating: 5, text: "We needed commercial roofing for our warehouse. Coimbatore Roofing delivered exceptional work with quality materials. Very satisfied with their service." },
  { name: "Lakshmi Devi", location: "Gandhipuram, Coimbatore", rating: 5, text: "Professional team with great attention to detail. They explained everything clearly and the final result exceeded our expectations. Worth every rupee!" },
  { name: "Arjun Textiles", location: "Tirupur Road, Coimbatore", rating: 5, text: "Reliable and trustworthy company. They've been maintaining our factory roofs for 3 years now. Always prompt and professional in their service." },
  { name: "Meera Krishnan", location: "Race Course, Coimbatore", rating: 5, text: "Amazing work on our home renovation. The new roof looks fantastic and has improved our home's value. Thank you for the excellent service!" }
];

export default function Hero() {
return ( <>
{/* hero section */}
  <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-[#0B0B15]   pt-24 sm:pt-32 lg:pt-40">
  <div className="absolute inset-0 z-0">
    {/* <Particles
      particleColors={['#ffffff']}
      particleCount={700}
      particleSpread={10}
      speed={1}
      particleBaseSize={100}
      moveParticlesOnHover={true}
      particleHoverFactor={10}
      disableRotation={false}
      alphaParticles={true}
      sizeRandomness={0.8}
    /> */}
    <Prism animationType="rotate" timeScale={0.5} scale={3.6} height={3.5} baseWidth={5.5} noise={0}glow={1} hueShift={0} colorFrequency={1}/>
  </div>
  <div className="absolute inset-0 z-10 " />
    <div className="relative z-[99] text-center px-4 max-w-3xl">
      <p className="text-md uppercase tracking-widest text-white mb-5">✨ Coimbatore Roofing Solutions ✨</p>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold mb-5 leading-tight">Protect Your Home with <br/><span className="text-accent">Coimbatore Roofing</span></h1>
      <p className="text-lg text-center leading-relaxed mb-5 mx-auto"> Professional roofing services in Coimbatore with over 15 years of experience.<br/> Quality materials, expert craftsmanship, and reliable service for residential and commercial properties.</p>
    <div className="flex flex-row flex-wrap gap-4 justify-center">
      <a href="/contact"><button className="bg-accent hover:bg-accent/90 px-6 py-3 rounded-md text-sm font-semibold transition-transform transform hover:scale-105 min-w-[110px] text-white shadow-lg">Get Quote</button></a>
      <a href="/projects"><button className="bg-accent hover:bg-accent/90 px-6 py-3 rounded-md text-sm font-semibold transition-transform transform hover:scale-105 min-w-[110px] text-white  shadow-lg">View Project</button></a>
    </div>
  </div>
  </section>

{/* about section */}
  <section className="py-16 sm:py-20 bg-gray-50 text-gray-800">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center max-w-3xl mx-auto space-y-4">
      <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up"> Why Choose Coimbatore Roofing?</h2>
      <p className="text-sm sm:text-base md:text-lg leading-relaxed">With over 15 years of experience serving Coimbatore and surrounding areas, we've built a reputation for excellence in roofing services. Our commitment to quality and customer satisfaction sets us apart.</p>
    </div>
    <div className="space-y-4 sm:space-y-5 mt-8 sm:mt-10 max-w-md mx-auto">
      {features.map((feature, index) => (
      <div key={index} className="flex items-start space-x-2">
        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
        <span className="text-sm sm:text-base">{feature}</span>
      </div>
      ))}
    </div> 
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-10 max-w-3xl mx-auto">
      <div className="text-center">
        <div className="flex justify-center items-center space-x-2 mb-2">
          <Clock className="h-5 w-5 text-accent" /><span className="text-2xl font-bold text-foreground">
          <CountUp to={15} duration={2} />+</span>
        </div>
        <span className="text-sm sm:text-base text-muted-foreground">Years Experience</span>
      </div>
      <div className="text-center">
        <div className="flex justify-center items-center space-x-2 mb-2">
          <Users className="h-5 w-5 text-accent" /><span className="text-2xl font-bold text-foreground">
          <CountUp  to={500} duration={2} />+</span>
        </div>
        <span className="text-sm sm:text-base text-muted-foreground">Happy Customers</span>
      </div>
      <div className="text-center">
        <div className="flex justify-center items-center space-x-2 mb-2">
          <Award className="h-5 w-5 text-accent" /><span className="text-2xl font-bold text-foreground">
          <CountUp to={100} duration={2} />%</span>
        </div>
        <span className="text-sm sm:text-base text-muted-foreground">Satisfaction Rate</span>
      </div>
    </div>
    <div className="text-center">
      <a href="/about" className="inline-block bg-teal-700 text-white px-8 py-3 rounded-full transition-all duration-300 hover:scale-105">Learn More About us </a>
    </div>
  </div>
</section>

{/* service */}
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center space-y-4 mb-16">
      <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up mt-15 mb-4"> Our Roofing Services</h2>
      <p className="text-lg text-gray-800 leading-relaxed"> Comprehensive roofing solutions for residential and commercial properties in Coimbatore. Quality workmanship with premium materials and expert installation.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {services.map((service, index) => (
    <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border hover:border-accent/50">
    <CardHeader className="space-y-4">
    <div className="flex items-center space-x-4">
      <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
        <service.icon className="h-6 w-6 text-accent" />
      </div>
      <CardTitle className="text-xl font-semibold text-foreground mt-0 pt-0 leading-normal">{service.title}</CardTitle>
    </div>
    <CardDescription className="text-muted-foreground leading-relaxed">{service.description}</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <ul className="space-y-2">
        {service.features.map((feature, featureIndex) => (
        <li key={featureIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="h-1.5 w-1.5 bg-accent rounded-full" /><span>{feature}</span>
        </li>
        ))}
      </ul>
    </CardContent>
    </Card>
    ))}
  </div>
  <div className="text-center mt-10 mb-15">
    <a href="/services"><button className="bg-teal-700 text-white px-8 py-3  rounded-full transition-all duration-300 hover:scale-105"> View All Services</button></a>
  </div>
  </div>

{/* review */}
  <section className="py-15 bg-gray-50">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center space-y-4 mb-16">
      <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up mb-4"> What Our Customers Say</h2>
      <p className="text-md md:text-lg">Don't just take our word for it. Here's what our satisfied customers across Coimbatore have to say about our roofing services.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {testimonials.map((testimonial, index) => (
      <Card key={index} className="border-gray-200 shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center space-x-1">
          {[...Array(testimonial.rating)].map((_, i) => ( <Star key={i} className="h-5 w-5 fill-yellow-500 text-yellow-500" /> ))}
        </div>
        <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p><hr/>
        <div className="font-semibold text-teal-800">{testimonial.name}<span className="font-normal text-sm text-muted-foreground "> - {testimonial.location}</span></div>
      </CardContent>
      </Card>
      ))}
    </div>
    </div>
  </section>

{/* cta section */}
  <section className="py-10 px-6 bg-white">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up mb-4">Ready to Protect Your Property?</h2>
    <p className="text-md md:text-lg text-gray-700 mb-8"> Get a free quote today and discover why Coimbatore residents trust us with their roofing needs. Professional service, quality materials, and competitive pricing guaranteed.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/contact" className="bg-teal-700 text-white px-8 py-3 mb-10 rounded-full transition-all duration-300 hover:scale-105">Start Your Project</a>
      </div>
      <div className="text-center space-y-2">
        <p className="text-md">Licensed & Insured • Free Estimates • Emergency Services Available</p>
        <p className="text-md">Serving Coimbatore, Tirupur, Erode, and surrounding areas</p>
      </div>
  </div>
  </section>
</> )
}