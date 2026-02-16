import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Leaf, Mountain, Star } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          {/* Unsplash: scenic tea plantation rwanda mountains landscape misty morning */}
          <img 
            src="https://images.unsplash.com/photo-1548232979-6c557ee14752?q=80&w=2071&auto=format&fit=crop"
            alt="Rwanda Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="block text-accent font-medium tracking-[0.3em] uppercase mb-6"
          >
            Welcome to Montarda
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4"
          >
            Rwanda's Premier <br/> Luxury Adventure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-accent font-serif text-xl md:text-2xl mb-8 italic"
          >
            Opening Soon
          </motion.p>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          >
            <Link href="/book">
              <Button size="lg" className="rounded-none bg-accent hover:bg-accent/90 text-primary px-8 py-6 text-lg font-serif">
                Book Your Stay
              </Button>
            </Link>
            <Link href="/adventure">
              <Button variant="outline" size="lg" className="rounded-none border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-serif">
                Explore Adventures
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding container">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="font-serif text-4xl md:text-5xl text-primary"
          >
            Where Global Luxury Meets <br/> Local Authenticity
          </motion.h2>
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            Nestled in the breathtaking hills of Rubavu, Montarda is more than a destination—it's an experience. 
            We blend the refined comfort of the Aureva Hotel with the raw thrill of our internationally-certified 
            Mountain Bike Challenge Road, all deeply rooted in sustainable community partnership.
          </motion.p>
            <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <img 
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop" 
              alt="Luxury Interior" 
              className="w-full h-[400px] object-cover rounded-sm shadow-2xl mt-8"
            />
            {/* Unsplash: luxury hotel lobby rwanda architecture */}
          </motion.div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="bg-secondary/30 py-24">
        <div className="container px-4 mx-auto">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeIn} className="group cursor-pointer">
              <div className="overflow-hidden mb-6 aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?q=80&w=2070&auto=format&fit=crop" 
                  alt="Aureva Hotel" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Unsplash: tropical resort pool luxury */}
              </div>
              <h3 className="text-2xl font-serif mb-2 group-hover:text-accent transition-colors">Aureva Hotel</h3>
              <p className="text-muted-foreground mb-4">5-star eco-lodge offering private villas with panoramic views of Lake Kivu.</p>
              <Link href="/hotel" className="flex items-center text-primary font-medium tracking-wide text-sm uppercase group-hover:text-accent transition-colors">
                Discover More <ArrowRight size={16} className="ml-2" />
              </Link>
            </motion.div>

            <motion.div variants={fadeIn} className="group cursor-pointer md:mt-16">
              <div className="overflow-hidden mb-6 aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Mountain Biking" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Unsplash: mountain biking trail forest */}
              </div>
              <h3 className="text-2xl font-serif mb-2 group-hover:text-accent transition-colors">Adventure Trails</h3>
              <p className="text-muted-foreground mb-4">Challenge yourself on our professional mountain bike trails and guided hikes.</p>
              <Link href="/adventure" className="flex items-center text-primary font-medium tracking-wide text-sm uppercase group-hover:text-accent transition-colors">
                Explore Trails <ArrowRight size={16} className="ml-2" />
              </Link>
            </motion.div>

            <motion.div variants={fadeIn} className="group cursor-pointer">
              <div className="overflow-hidden mb-6 aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1620618221741-ec3338ca2ff5?q=80&w=2070&auto=format&fit=crop" 
                  alt="Sustainability" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Unsplash: sustainable farming community hands */}
              </div>
              <h3 className="text-2xl font-serif mb-2 group-hover:text-accent transition-colors">Sustainability</h3>
              <p className="text-muted-foreground mb-4">Committed to empowering the local community through the MONTARDA Cooperative.</p>
              <Link href="/sustainability" className="flex items-center text-primary font-medium tracking-wide text-sm uppercase group-hover:text-accent transition-colors">
                Our Impact <ArrowRight size={16} className="ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center space-y-4">
              <Star className="w-12 h-12 text-accent" />
              <h4 className="text-xl font-serif">5-Star Luxury</h4>
              <p className="text-primary-foreground/70">Unparalleled comfort in the heart of nature.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Mountain className="w-12 h-12 text-accent" />
              <h4 className="text-xl font-serif">World-Class Trails</h4>
              <p className="text-primary-foreground/70">Home to the UCI-standard Mountain Bike Challenge.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Leaf className="w-12 h-12 text-accent" />
              <h4 className="text-xl font-serif">Eco-Conscious</h4>
              <p className="text-primary-foreground/70">Powered by solar, sustained by community.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
