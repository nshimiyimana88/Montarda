import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Map, Zap, Shield, ChevronRight } from "lucide-react";

export default function Adventure() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      
      {/* Hero */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        {/* Unsplash: mountain biker jumping on trail */}
        <img 
          src="https://images.unsplash.com/photo-1544182383-06631e5050f2?q=80&w=2070&auto=format&fit=crop" 
          alt="Adventure Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <span className="text-accent tracking-widest uppercase text-sm md:text-base mb-4 block">The Thrill</span>
            <h1 className="text-white text-5xl md:text-7xl font-serif font-bold">Mountain Challenge</h1>
          </div>
        </div>
      </div>

      {/* Challenge Road */}
      <section className="section-padding container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
             {/* Unsplash: scenic winding mountain road */}
            <img 
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop" 
              alt="The Trail" 
              className="w-full h-auto rounded-sm shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary p-6 flex items-center justify-center text-center hidden lg:flex">
              <div>
                <span className="block text-4xl font-bold text-accent mb-1">25km</span>
                <span className="text-primary-foreground text-sm uppercase tracking-wide">Professional Track</span>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-4xl font-serif text-primary">The Challenge Road</h2>
            <p className="text-lg text-muted-foreground">
              Designed for adrenaline seekers and professional athletes, our Mountain Bike Challenge Road 
              is an internationally-certified course that winds through the dramatic terrain of the Western Province.
            </p>
            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="bg-secondary p-3 h-fit rounded-full"><Map className="w-6 h-6 text-primary" /></div>
                <div>
                  <h4 className="font-serif text-lg font-bold">Varied Terrain</h4>
                  <p className="text-sm text-muted-foreground">From steep volcanic rock descents to flowing forest single-track.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-secondary p-3 h-fit rounded-full"><Zap className="w-6 h-6 text-primary" /></div>
                <div>
                  <h4 className="font-serif text-lg font-bold">UCI Standards</h4>
                  <p className="text-sm text-muted-foreground">Built to meet international competition requirements.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-secondary p-3 h-fit rounded-full"><Shield className="w-6 h-6 text-primary" /></div>
                <div>
                  <h4 className="font-serif text-lg font-bold">Guided & Safe</h4>
                  <p className="text-sm text-muted-foreground">Expert guides and emergency support available on all tours.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-primary text-primary-foreground section-padding">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-serif mb-4 text-white">Adventure Packages</h2>
            <p className="text-primary-foreground/70">Combine your stay with the ultimate riding experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Weekend Warrior", desc: "2 nights stay + 1 full day guided tour + Bike rental", price: "From $800" },
              { title: "Pro Training Camp", desc: "5 nights stay + Daily coaching + Nutrition plan", price: "From $2,100" },
              { title: "Leisure Ride", desc: "Half-day scenic tour suitable for beginners and families", price: "From $120" },
            ].map((pkg, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors">
                <h3 className="text-2xl font-serif mb-2 text-accent">{pkg.title}</h3>
                <p className="text-primary-foreground/70 mb-6 h-16">{pkg.desc}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-6">
                  <span className="font-bold text-lg">{pkg.price}</span>
                  <Link href="/contact" className="text-accent hover:text-white transition-colors flex items-center text-sm font-medium uppercase tracking-wide">
                    Inquire <ChevronRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
