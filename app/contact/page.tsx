"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactCards = [
  { icon: <MapPin size={26}/>, title: "Visit Us", description: <>Peelamedu, Maheshwari Nagar, Coimbatore, Tamil Nadu 641004</> },
  { icon: <Phone size={26} />, title: "Call Us", description: <><a href="tel:8838008067" className="hover:underline">8838008067</a> ; <a href="tel:9976528292" className="hover:underline">9976528292</a></> },
  { icon: <Mail size={26} />, title: "Email Us", description: <><a href="mailto:coimbatoreroofing@gmail.com" className="hover:underline">coimbatoreroofing@gmail.com</a><br/><a href="mailto:universalengineering@gmail.com" className="hover:underline">universalengineering@gmail.com</a></> },
  { icon: <Clock size={26} />, title: "Working Hours", description: <>Mon - Sat: 9:30 AM - 7:00 PM<br />Sunday: 10:00 AM - 6:00 PM</> }
];

export default function ContactPage() {
return ( <>
  <section className="py-5 bg-white md:py-10 lg:py-5 px-4 md:px-6">
  <div className="text-center mx-auto">
    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up pt-20 mb-4">Lets Get in Touch </h2>
    <p className="text-md md:text-lg mb-7">Ready to start your roofing project? Get in touch with our expert team for a free consultation and quote.</p>
  </div>
  <div className="max-w-5xl mx-auto border-teal-800">
  <Tabs defaultValue="contact">
    <TabsList className="grid w-full grid-cols-2 mb-8"><TabsTrigger value="contact">Contact Us</TabsTrigger><TabsTrigger value="quote">Get Quote</TabsTrigger></TabsList>
  <TabsContent value="contact">
  <Card className="shadow-xl border border-teal-800 animate-fade-in-up"><CardHeader>
    <CardTitle>Send us a Message</CardTitle>
    <CardDescription>Have questions about our roofing services? We'd love to hear from you.</CardDescription>
  </CardHeader>
  <CardContent>
  <form className="space-y-6">
    <div className="grid md:grid-cols-2 gap-4">
      <div><label htmlFor="name" className="block text-sm font-medium mb-2">Full Name</label><input id="name" type="text" placeholder="Your full name" required className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
      <div><label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label><input id="email" type="email" placeholder="your@email.com" required className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
    </div>
    <div className="grid md:grid-cols-2 gap-4">
      <div><label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number</label><input id="phone" type="tel" placeholder="+91 98765 43210" className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
      <div><label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label><input id="subject" placeholder="How can we help?" className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
    </div>
    <div><label htmlFor="message" className="block text-sm font-medium mb-2">Message</label><textarea id="message" placeholder="Tell us about your roofing needs..." rows={2} required className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md"></textarea></div>
    <button type="submit" className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-md">Send Message</button>
  </form>
  </CardContent></Card>
  </TabsContent>
    
  <TabsContent value="quote">
  <Card className="border-teal-800"><CardHeader>
    <CardTitle>Get Free Quote</CardTitle>
    <CardDescription>Tell us about your project and we'll provide you with a detailed quote within 24 hours.</CardDescription>
  </CardHeader>
  <CardContent>
  <form className="space-y-6">
    <div className="grid md:grid-cols-2 gap-4">
      <div><label htmlFor="quote-name" className="block text-sm font-medium mb-2">Full Name</label><input id="quote-name" placeholder="Your full name" required className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
      <div><label htmlFor="quote-email" className="block text-sm font-medium mb-2">Email Address</label><input id="quote-email" type="email" placeholder="your@email.com" required className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
    </div>
    <div className="grid md:grid-cols-2 gap-4">
      <div><label htmlFor="quote-phone" className="block text-sm font-medium mb-2">Phone Number</label><input id="quote-phone" type="tel" placeholder="+91 98765 43210" required className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
      <div><label htmlFor="property-type" className="block text-sm font-medium mb-2">Property Type</label><select id="property-type" className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md">
        <option value="">Select property type</option>
        <option value="residential">Residential</option>
        <option value="commercial">Commercial</option>
        <option value="industrial">Industrial</option>
      </select></div>
    </div>
    <div className="grid md:grid-cols-2 gap-4">
      <div><label htmlFor="service-type" className="block text-sm font-medium mb-2">Service Required *</label><select id="service-type" className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" required>
        <option value="">Select service</option>
        <option value="new-installation">New Roof Installation</option>
        <option value="repair">Roof Repair</option>
        <option value="replacement">Roof Replacement</option>
        <option value="maintenance">Maintenance</option>
        <option value="inspection">Roof Inspection</option>
        <option value="waterproofing">Waterproofing</option>
      </select></div>
      <div><label htmlFor="roof-area" className="block text-sm font-medium mb-2">Approximate Roof Area (sq ft)</label><input id="roof-area" type="number" placeholder="e.g, 1500" className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md" /></div>
    </div>
    <div><label htmlFor="address" className="block text-sm font-medium mb-2">Property Address *</label><textarea id="address" placeholder="Enter your complete address..." rows={3} required className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md"></textarea></div>
    <div><label htmlFor="project-details" className="block text-sm font-medium mb-2">Project Details</label><textarea id="project-details" placeholder="Describe your roofing project, any specific requirements, timeline, etc..." rows={3} className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md"></textarea></div>
    <div><label htmlFor="budget" className="block text-sm font-medium mb-2">Budget Range</label><select id="budget" className="w-full px-3 py-2 border border-gray-300 bg-gray-50 rounded-md">
      <option value="">Select budget range</option>
      <option value="under-50k">Under ₹50,000</option>
      <option value="50k-1l">₹50,000 - ₹1,00,000</option>
      <option value="1l-2l">₹1,00,000 - ₹2,00,000</option>
      <option value="2l-5l">₹2,00,000 - ₹5,00,000</option>
      <option value="above-5l">Above ₹5,00,000</option>
    </select></div>
  <button type="submit" className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-md">Get quote</button>
  </form>
  </CardContent></Card>
  </TabsContent></Tabs>
  </div>
  </section>

  <section className="py-10 bg-white px-4 md:px-8 animate-fade-in-up">
    <div className="container mx-auto max-w-7xl">
    <div className="text-center mb-12">
      <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-teal-800 text-center font-light animate-fade-in-up mb-4">Find Us </h2>
      <p className="text-md md:text-lg mb-7">Visit our office in Coimbatore — Peelamedu.</p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {contactCards.map(({ icon, title, description }, index) => (
        <Card key={index} className="text-center p-4 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 rounded-2xl border border-teal-800">
        <div className="flex flex-col space-y-3">
        <div className="flex items-center justify-start  space-x-2">
          <span className="text-teal-800 text-xl">{icon}</span>
          <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
        </div>
        <p className="text-sm text-gray-600">{description}</p>
        </div>
        </Card>
      ))}
      </div>

      <div className="rounded-2xl overflow-hidden shadow-2xl h-[400px]">
        <iframe title="Coimbatore Roofing Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.446969880217!2d77.02827117461768!3d11.01835095575819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba857c4a46bbbc3%3A0x37a1e61f1a9632b!2sPeelamedu%2C%20Coimbatore%2C%20Tamil%20Nadu%20641004!5e0!3m2!1sen!2sin!4v1696426935224!5m2!1sen!2sin"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </div>
    </div>
  </section>
  </>
  );
}