import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";

export default function Hotel() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      
      {/* Hero */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        {/* Unsplash: luxury hotel infinity pool lake view */}
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" 
          alt="Aureva Hotel Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <span className="text-accent tracking-widest uppercase text-sm md:text-base mb-4 block">The Accommodation</span>
            <h1 className="text-white text-5xl md:text-7xl font-serif font-bold">Aureva Hotel</h1>
          </div>
        </div>
      </div>

      {/* Intro */}
      <section className="section-padding container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-serif text-primary">Sanctuary of Serenity</h2>
            <p className="text-lg text-muted-foreground">
              Aureva Hotel is designed to blend seamlessly with the lush landscapes of Rubavu. 
              Constructed using local volcanic stone and sustainable timber, our architecture 
              pays homage to Rwandan heritage while offering modern luxury.
            </p>
            <p className="text-muted-foreground">
              Each villa offers total privacy, featuring floor-to-ceiling windows that frame 
              the majestic Lake Kivu and the surrounding volcanic peaks.
            </p>
            <ul className="space-y-3 pt-4">
              {['Private Plunge Pools', '24/7 Butler Service', 'Panoramic Lake Views', 'Sustainable Amenities'].map((item) => (
                <li key={item} className="flex items-center text-primary">
                  <Check className="w-5 h-5 mr-3 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop" 
              alt="Room Interior" 
              className="w-full h-64 object-cover rounded-sm mt-12"
            />
            {/* Unsplash: luxury hotel room modern interior */}
            <img 
              src="https://images.unsplash.com/photo-1571896349842-6e53ce41e887?q=80&w=1974&auto=format&fit=crop" 
              alt="Balcony View" 
              className="w-full h-64 object-cover rounded-sm"
            />
            {/* Unsplash: hotel balcony breakfast view */}
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-secondary/20 section-padding">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-serif mb-4">Our Villas</h2>
            <p className="text-muted-foreground">Choose your sanctuary. Each space is thoughtfully designed for comfort and connection with nature.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Lakeview Suite", 
                price: "$450 / night", 
                desc: "Spacious suite with uninterrupted views of Lake Kivu.",
                img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
              },
              { 
                title: "Garden Villa", 
                price: "$650 / night", 
                desc: "Secluded villa surrounded by our lush botanical gardens.",
                img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070&auto=format&fit=crop"
              },
              { 
                title: "Presidential Lodge", 
                price: "$1,200 / night", 
                desc: "The ultimate luxury experience with private pool and chef.",
                img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((room, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white shadow-lg rounded-sm overflow-hidden"
              >
                <div className="h-64 overflow-hidden">
                  <img src={room.img} alt={room.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif mb-2">{room.title}</h3>
                  <span className="text-accent font-medium block mb-4">{room.price}</span>
                  <p className="text-muted-foreground mb-6">{room.desc}</p>
                  <Link href="/book">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white rounded-none">Book This Room</Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
