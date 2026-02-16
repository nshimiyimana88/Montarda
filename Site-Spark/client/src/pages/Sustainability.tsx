import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Users, Sun, Droplets } from "lucide-react";

export default function Sustainability() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      
      {/* Hero */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        {/* Unsplash: hands planting tree seedling */}
        <img 
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb7d5fa5?q=80&w=2070&auto=format&fit=crop" 
          alt="Sustainability Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <span className="text-accent tracking-widest uppercase text-sm md:text-base mb-4 block">Our Commitment</span>
            <h1 className="text-white text-5xl md:text-7xl font-serif font-bold">Sustainability & Community</h1>
          </div>
        </div>
      </div>

      <section className="section-padding container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">Empowering Rubavu</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At Montarda, luxury does not come at the expense of the earth. Our existence is deeply intertwined 
            with the wellbeing of the local community and the preservation of the breathtaking environment we call home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-white p-8 shadow-lg border-t-4 border-accent">
            <Users className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-xl font-serif font-bold mb-4">MONTARDA Cooperative</h3>
            <p className="text-muted-foreground">
              We source 80% of our staff and 90% of our produce from the local MONTARDA Cooperative, 
              ensuring that tourism revenue directly uplifts local families.
            </p>
          </div>
          <div className="bg-white p-8 shadow-lg border-t-4 border-accent">
            <Sun className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-xl font-serif font-bold mb-4">Renewable Energy</h3>
            <p className="text-muted-foreground">
              The entire Aureva lodge is powered by a state-of-the-art solar farm. We operate 
              completely off-grid during daylight hours.
            </p>
          </div>
          <div className="bg-white p-8 shadow-lg border-t-4 border-accent">
            <Droplets className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-xl font-serif font-bold mb-4">Water Stewardship</h3>
            <p className="text-muted-foreground">
              Our advanced rainwater harvesting and greywater filtration systems ensure we leave 
              no negative footprint on Lake Kivu's ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           {/* Unsplash: diverse group of people planting trees */}
          <div className="relative h-96">
            <img 
              src="https://images.unsplash.com/photo-1596464716127-f9a86255b613?q=80&w=2070&auto=format&fit=crop" 
              alt="Community Work" 
              className="w-full h-full object-cover rounded-sm"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-serif text-white">The "One Guest, One Tree" Initiative</h2>
            <p className="text-primary-foreground/80 text-lg">
              For every booking made at Aureva Hotel, we plant an indigenous tree in the Gishwati-Mukura forest corridor.
              Guests are invited to participate in the planting ceremony, leaving a living legacy in Rwanda.
            </p>
            <div className="pt-4">
              <span className="text-5xl font-bold text-accent block mb-2">12,450+</span>
              <span className="text-sm uppercase tracking-widest">Trees Planted to Date</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
