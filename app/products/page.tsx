"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay" 

const products = [
  { id: 1, name: "Mangalore Clay Tiles", price: "₹90 per sq ft", description: "Traditional terracotta clay tiles", images: ["/11.jpg", "/12.jpg", "/13.jpg", "/14.jpg"]},
  { id: 2, name: "Terracotta Roof Tiles", price: "₹95 per sq ft", description: "Natural fired clay roofing tiles",images: ["/15.jpg", "/16.jpg", "/17.jpg", "/18.jpg"] },
  { id: 3, name: "Concrete Roof Tiles", price: "₹60 per sq ft", description: "Precast concrete tiles for heavy rain resistance",images: ["/19.jpg", "/20.jpg", "/21.jpg", "/22.jpg"] },
  { id: 4, name: "Galvanized Steel Roofing Sheets", price: "₹130 per sq ft", description: "Corrosion-resistant steel sheets" ,images: ["/23.jpg", "/24.jpg", "/25.jpg", "/26.jpg"]},
  { id: 5, name: "Color Coated Metal Roofing", price: "₹150 per sq ft", description: "Colored galvanized steel sheets" ,images: ["/27.jpg", "/28.jpg", "/29.jpg", "/30.jpg"]},
  { id: 6, name: "Stone Coated Metal Sheets", price: "₹200 per sq ft", description: "Metal sheets coated with stone chips" ,images: ["/31.jpg", "/32.jpg", "/33.jpg", "/28.jpg"]},
  { id: 7, name: "UPVC Roofing Sheets", price: "₹0 per sq ft", description: "Lightweight plastic roofing sheets" ,images: ["/34.jpg", "/22.jpg", "/29.jpg", "/30.jpg"]},
  { id: 8, name: "Fiber Cement Sheets", price: "₹50 per sq ft", description: "Fire-resistant fiber cement roofing" ,images: ["/35.jpg", "/19.jpg", "/25.jpg", "/26.jpg"]},
  { id: 9, name: "Polycarbonate Sheets", price: "₹95 per sq ft", description: "Transparent roofing sheets for natural light",images: ["/39.jpg", "/36.jpg", "/37.jpg", "/38.jpg"] },
  { id: 10, name: "Bitumen Roofing Sheets", price: "₹90 per sq ft", description: "Flexible waterproof roofing sheets" ,images: ["/40.jpg", "/41.jpg", "/42.jpg", "/43.jpg"]},
  { id: 11, name: "Asbestos Cement Sheets", price: "₹110 per sq ft", description: "Durable asbestos cement sheets" ,images: ["/44.jpg", "/45.jpg","/46.jpg","/47.jpg", ]},
  { id: 12, name: "Aluminum Roofing Sheets", price: "₹150 per sq ft", description: "Lightweight aluminum sheets" ,images: ["/48.jpg", "/24.jpg", "/49.jpg", "/50.jpg"]},
  { id: 13, name: "Wooden Shingles", price: "₹400 per sq ft", description: "Premium natural wood shingles" ,images: ["/50.jpg", "/51.jpg", "/52.jpg", "/53.jpg"]},
  { id: 14, name: "Solar Roof Tiles", price: "₹450 per sq ft", description: "Integrated solar energy roof tiles" ,images: ["/55.jpg", "/56.jpg", "/57.jpg", "/58.jpg"]},
  { id: 15, name: "Metal Deck Roofing Sheets", price: "₹175 per sq ft", description: "Strong metal panels for commercial roofing",images: ["/59.jpg", "/24.jpg", "/23.jpg", "/25.jpg"] },
  { id: 16, name: "Thermocol Sandwich Panels", price: "₹160 per sq ft", description: "Insulated roofing panels with thermocol core" ,images: ["/60.jpg", "/61.jpg", "/62.jpg", "/63.jpg"]},
  { id: 17, name: "PVC Roofing Sheets", price: "₹70 per sq ft", description: "Durable PVC plastic sheets" ,images: ["/25.jpg", "/29.jpg", "/34.jpg", "/50.jpg"]},
  { id: 18, name: "Corrugated GI Sheets", price: "₹90 per sq ft", description: "Galvanized iron corrugated sheets" ,images: ["/26.jpg", "/29.jpg", "/34.jpg", "/35.jpg"]},
  { id: 19, name: "Clay Tile Roofing Moulds", price: "₹85 per sq ft", description: "Moulded clay tiles for traditional roofs",images: ["/2.jpg", "/11.jpg", "/17.jpg", "/13.jpg"] },
  { id: 20, name: "Pre-Painted Galvalume Sheets", price: "₹140 per sq ft", description: "Pre-painted steel with aluminum-zinc coating",images: ["/64.jpg", "/28.jpg", "/65.jpg", "/29.jpg"] },
  { id: 21, name: "Fiberglass Roofing Sheets", price: "₹100 per sq ft", description: "Light-transmitting fiberglass sheets",images: ["/66.jpg", "/67.jpg", "/68.jpg", "/36.jpg"] },
  { id: 22, name: "Metal Roof Panels (1500 mm)", price: "₹165 per sq ft", description: "Wide metal roofing panels" ,images: ["/2.jpg", "/2.jpg", "/2.jpg", "/2.jpg"]},
  { id: 23, name: "Stone Coated Steel Shingles", price: "₹210 per sq ft", description: "Steel shingles coated with stone chips",images: ["/31.jpg", "/32.jpg", "/33.jpg", "/28.jpg"] },
  { id: 25, name: "Terracotta Flat Roof Tiles", price: "₹95 per sq ft", description: "Flat clay roofing tiles for sloped roofs",images: ["/15.jpg", "/16.jpg", "/17.jpg", "/18.jpg"] },
  { id: 26, name: "Aluminum Composite Panels", price: "₹400 per sq ft", description: "Composite roofing panels with aluminum" ,images: ["/48.jpg", "/24.jpg", "/49.jpg", "/50.jpg"]},
  { id: 27, name: "Insulated PU Panels", price: "₹250 per sq ft", description: "Polyurethane insulated roofing panels",images: ["/62.jpg", "/69.jpg", "/60.jpg", "/61.jpg"] },
  { id: 28, name: "Bitumen Felt Roofing", price: "₹50 per sq ft", description: "Bitumen-based felt sheets for waterproofing" ,images: ["/40.jpg", "/41.jpg", "/42.jpg", "/43.jpg"]},
  { id: 29, name: "Zinc Alloy Roofing Sheets", price: "₹180 per sq ft", description: "Zinc-coated alloy sheets" ,images: ["/59.jpg", "/24.jpg", "/23.jpg", "/25.jpg"]},
  { id: 30, name: "Copper Roofing Sheets", price: "₹600 per sq ft", description: "Premium copper sheets for roofing" ,images: ["/70.jpg", "/72.jpg", "/71.jpg", "/73.jpg"]},
  { id: 31, name: "Polycarbonate Multi-wall Sheets", price: "₹110 per sq ft", description: "Insulating multi-wall polycarbonate sheets" ,images: ["/39.jpg", "/36.jpg", "/37.jpg", "/38.jpg"]},
  { id: 33, name: "Clay Barrel Roof Tiles", price: "₹100 per sq ft", description: "Curved barrel shaped clay tiles" ,images: ["/2.jpg", "/11.jpg", "/17.jpg", "/13.jpg"]},
  { id: 35, name: "PVC Transparent Sheets", price: "₹85 per sq ft", description: "Clear PVC sheets for roofing and verandas" ,images: ["/66.jpg", "/67.jpg", "/68.jpg", "/36.jpg"]},
  { id: 36, name: "PVC Slate Roofing Sheets", price: "₹90 per sq ft", description: "PVC sheets mimicking slate tiles" ,images: ["/25.jpg", "/29.jpg", "/34.jpg", "/50.jpg"]},
  { id: 37, name: "Epoxy Coated Metal Sheets", price: "₹175 per sq ft", description: "Metal sheets coated with epoxy resin" ,images: ["/74.jpg", "/72.jpg", "/75.jpg", "/71.jpg"]},
  { id: 38, name: "Fiber Reinforced Plastic Sheets", price: "₹130 per sq ft", description: "FRP sheets with glass fiber reinforcement",images: ["/66.jpg", "/67.jpg", "/68.jpg", "/36.jpg"] },
  { id: 41, name: "Lightweight Aluminum Tiles", price: "₹200 per sq ft", description: "Aluminum roofing tiles for modern look" ,images: ["/48.jpg", "/24.jpg", "/49.jpg", "/50.jpg"]},  
  { id: 46, name: "Natural Slate Tiles", price: "₹130 per sq ft", description: "Premium natural stone slate roofing tiles" ,images: ["/12.jpg", "/17.jpg", "/19.jpg", "/11.jpg"]},
  { id: 47, name: "Clay Roof Tile Accessories", price: "₹10 per piece", description: "Curved accessories for clay tile roofs",images: ["/2.jpg", "/11.jpg", "/17.jpg", "/13.jpg"] },
  { id: 48, name: "Solar Integrated Roof Panels", price: "₹460 per sq ft", description: "Roof panels integrated with solar energy systems",images: ["/55.jpg", "/56.jpg", "/57.jpg", "/58.jpg"] },
];

const ProductsGrid = () => {
  return (
  <section className="py-10 bg-gray-50">
  <div className="container mx-auto px-2 sm:px-6 lg:px-0">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {products.map((product) => (
    <Card key={product.id}className="group shadow-xl hover:shadow-2xl transition-all duration-300 border-gray-300 overflow-hidden" >
    <Carousel plugins={[ Autoplay({ delay: 3000, stopOnInteraction: true,}),]} opts={{  align: "start", loop: true,}} className="relative -mt-6 w-full h-[300px]">
      <CarouselContent className="h-[300px] m-0">
        {product.images.map((imagePath, index) => (
        <CarouselItem key={index} className="p-0">
          <img src={imagePath || "/placeholder.svg"} alt={`${product.name} slide ${index + 1}`} className="w-full h-full object-cover" />
        </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 text-white bg-black/50 hover:bg-black/75 z-20" />
      <CarouselNext className="absolute right-4 text-white bg-black/50 hover:bg-black/75 z-20" />
    </Carousel>
    <CardHeader className="flex flex-col">
      <CardTitle className="text-xl text-center font-semibold  mb-1">{product.name}</CardTitle>
      <CardDescription className="text-md text-gray-700 leading-relaxed">{product.description}</CardDescription>
    </CardHeader >
    <CardContent>
      <div className="flex items-center justify-between">
      <div className="space-y-1"> 
        <div className="text-sm text-gray-700">Starting Price</div> 
        <div className="text-lg font-semibold text-teal-600">{product.price}</div>
      </div>
      <a href="/contact"><button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg shadow-md font-medium transition duration-200">Get Quote</button></a>
      </div>
    </CardContent>
    </Card>
    ))}
  </div>
  </div>
  </section>
  );
};

export default function ProductsPage() {
return ( <>
  <section className="md:py-10 lg:py-10">
  <div className="max-w-2xl mx-auto text-center">
    <h2 className="text-xl sm:text-xl md:text-xl lg:text-3xl text-teal-800 font-light animate-fade-in-up pt-20 mb-4">Our Premium Roofing Products</h2>
    <p className=" text-md md:text-lg text-gray-700 px-3 mb-5"> Discover our wide range of high-quality roofing materials and products for all your construction needs ,designed for durability and aesthetics.</p>
  </div>
  <ProductsGrid />
  <h2 className="text-md sm:text-lg md:text-2xl lg:text-xl font-light animate-fade-in-up text-center mt-10">Our roofing experts can help you select the perfect materials for your project based on your budget, climate, and aesthetic preferences.</h2>
  <div className="flex justify-center mt-10 text-white">
    <a href="/contact"> <button type="submit" className="bg-accent hover:bg-accent/90 px-4 py-2 rounded-md">Consult Our Experts</button></a>
  </div>
  </section>
</> )
}