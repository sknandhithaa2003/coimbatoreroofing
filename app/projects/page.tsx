"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Star} from "lucide-react"
import CountUp from "@/components/ui/CountUp";

const projects = [ 
 { title: "Modern Villa Roofing", location: "RS Puram, Coimbatore", type: "Residential", date: "December 2024", img: "/11.jpg", description: "Complete roof replacement with premium clay tiles and modern waterproofing system.", features: ["Clay Tile Roofing", "Waterproofing", "Gutter System", "Insulation"] },
 { title: "Industrial Warehouse Roofing", location: "Peelamedu, Coimbatore", type: "Commercial", date: "November 2024", img: "/86.webp", description: "Large-scale industrial roofing project with metal roofing and advanced drainage system.", features: ["Metal Roofing", "Industrial Grade", "Ventilation"] }, 
 { title: "Apartment Complex Renovation", location: "Saibaba Colony, Coimbatore", type: "Residential", date: "October 2024", img: "/80.webp", description: "Multi-building apartment complex roof renovation with waterproofing and repairs.", features: ["Roof Renovation", "Waterproofing", "Leak Repair", "Maintenance"] },
 { title: "Office Building Roofing", location: "Gandhipuram, Coimbatore", type: "Commercial", date: "September 2024", img: "/27.jpg", description: "Modern office building with flat roof system and energy-efficient materials.", features: ["Flat Roofing", "Energy Efficient", "Modern Design", "Warranty"] }, 
 { title: "Heritage Home Restoration", location: "Race Course, Coimbatore", type: "Residential", date: "August 2024", img: "/2.jpg", description: "Careful restoration of heritage home roof maintaining original architectural style.", features: ["Heritage Restoration",  "Architectural Preservation", "Custom Work"] },
 { title: "Solar Installation", location: "Hopes College, Coimbatore", type: "Commercial", date: "July 2024", img: "/58.jpg", description: "Commercial-scale solar panel installation with structural support for long-term efficiency.",  features:["Solar Panels", "Waterproofing", "Structural Support"] }
];
const stats = [
 { number: 500, label: "Total Projects", description: "Successfully completed" },
 { number: 300, label: "Residential", description: "Homes protected" },
 { number: 200, label: "Commercial", description: "Business properties" },
 { number: 50, label: "Emergency Repairs", description: "Urgent fixes completed" },
];
const testimonials = [
 { name: "Rajesh Kumar", location: "RS Puram, Coimbatore", rating: 5, text: "Excellent service! They replaced our entire roof and the quality is outstanding. The team was professional and completed the work on time. Highly recommended!" },
 { name: "Priya Sharma", location: "Saibaba Colony, Coimbatore", rating: 5, text: "Had a leak in our roof during monsoon. They responded quickly and fixed it perfectly. No issues since then. Great customer service and fair pricing." },
 { name: "Murugan Industries", location: "Peelamedu, Coimbatore", rating: 5, text: "We needed commercial roofing for our warehouse. Coimbatore Roofing delivered exceptional work with quality materials. Very satisfied with their service." },
 { name: "Lakshmi Devi", location: "Gandhipuram, Coimbatore", rating: 5, text: "Professional team with great attention to detail. They explained everything clearly and the final result exceeded our expectations. Worth every rupee!" },
 { name: "Arjun Textiles", location: "Tirupur Road, Coimbatore", rating: 5, text: "Reliable and trustworthy company. They've been maintaining our factory roofs for 3 years now. Always prompt and professional in their service." },
 { name: "Meera Krishnan", location: "Race Course, Coimbatore", rating: 5, text: "Amazing work on our home renovation. The new roof looks fantastic and has improved our home's value. Thank you for the excellent service!" }
];

const TestimonialsSection = () => {
  return (
  <section className="py-10 bg-gray-50"> 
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
 )
}

export default function ProjectsPage() {
return ( <>
  <section className="py-5 md:py-10 lg:py-10 px-4 md:px-6 ">
  <div className="text-center mx-auto">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up pt-20 mb-4">Our Recent Projects </h2>
    <p className="text-md md:text-lg"> Explore our portfolio of successful roofing projects across Coimbatore. From residential homes to commercial buildings, see the quality and craftsmanship we deliver.</p>
  </div>
  </section>

  <section className="py-10 bg-gray-50">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {projects.map((project, index) => (
    <Card key={index} className="group shadow-xl hover:shadow-2xl transition-all duration-300 border-border overflow-hidden">
    <div className="relative -mt-6 h-96">
      <img src={project.img || "/placeholder.svg"} alt={project.title} width={400} height={300} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
      <Badge className={`absolute top-4 left-4 ${ project.type === "Commercial" ? "bg-accent text-accent-foreground": "bg-secondary text-secondary-foreground"}`}>{project.type}</Badge>
    </div>
    <CardContent className="p-5 space-y-2 -mt-6">
      <h3 className="text-xl font-semibold transition-colors">{project.title}</h3>
      <p className="text-muted-foreground leading-relaxed">{project.description}</p>
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <div className="flex items-center space-x-2"><MapPin className="h-4 w-4 text-teal-800" /><span>{project.location}</span></div>
        <div className="flex items-center space-x-2"><Calendar className="h-4 w-4 text-teal-800" /><span>{project.date}</span></div>
      </div>
      <div className="space-y-2">
        <h4 className="font-medium mt-5 text-foreground">Project Features:</h4>
        <div className="flex flex-wrap gap-2">
          {project.features.map((feature, featureIndex) => (<Badge key={featureIndex} variant="outline" className="text-xs">{feature}</Badge>))}
        </div>
      </div>  
    </CardContent>
    </Card>
    ))}
  </div>
  </div>
  </section>

{/* Stats Section */}
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-15 ">
  <div className="text-center space-y-4 mb-10">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up">Project Statistics</h2>
    <p className="text-md md:text-lg"> Our track record of successful projects across different categories.</p>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
  {stats.map((stat, index) => (
    <div key={index} className="text-center space-y-4">
    <div className="text-4xl font-bold text-teal-600 flex items-center justify-center">
      <CountUp from={0} to={stat.number} duration={2} /><span className="ml-1">+</span>
    </div>
    <div className="text-lg font-semibold text-foreground">{stat.label}</div>
    <div className="text-muted-foreground">{stat.description}</div>
    </div>
    ))}
  </div>
  </div>

<TestimonialsSection />

{/* CTA Section */}
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-15"> 
  <div className="text-center space-y-8 max-w-3xl mx-auto">
    <h2 className="text-xl sm:text-3xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up">Ready to Start Your Project?</h2>
    <p className="text-md md:text-lg"> Join our satisfied customers and experience the quality workmanship that has made us Coimbatore's trusted roofing company.</p>
  <div className="flex flex-col sm:flex-row gap-4 justify-center">
    <a href="/contact"><button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg shadow-xl font-semibold transition duration-300"> Get Quote</button></a> 
    <a href="tel:9840344396" className="text-sm md:text-base bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg shadow-xl font-semibold transition-colors">8838008067</a> 
  </div>
  </div>
  </div>
</>)
}