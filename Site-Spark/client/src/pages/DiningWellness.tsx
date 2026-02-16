import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DiningWellness() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      
      {/* Hero */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        {/* Unsplash: healthy gourmet food fine dining */}
        <img 
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
          alt="Dining Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <span className="text-accent tracking-widest uppercase text-sm md:text-base mb-4 block">Nourish Your Soul</span>
            <h1 className="text-white text-5xl md:text-7xl font-serif font-bold">Dining & Wellness</h1>
          </div>
        </div>
      </div>

      <section className="section-padding container">
        <Tabs defaultValue="dining" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-secondary/50 p-1">
              <TabsTrigger value="dining" className="font-serif text-lg data-[state=active]:bg-primary data-[state=active]:text-white">Farm-to-Table</TabsTrigger>
              <TabsTrigger value="wellness" className="font-serif text-lg data-[state=active]:bg-primary data-[state=active]:text-white">Spa & Wellness</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="dining" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-serif text-primary">The Culinary Experience</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our executive chef curates a daily menu inspired by the harvest from our own organic gardens 
                  and the fresh catch from Lake Kivu. Experience refined flavors that celebrate Rwandan heritage.
                </p>
                <div className="space-y-2">
                  <h4 className="font-bold text-primary">Signature Dishes:</h4>
                  <ul className="list-disc list-inside text-muted-foreground">
                    <li>Lake Kivu Sambaza with Citrus Foam</li>
                    <li>Slow-roasted Goat with Plantain Puree</li>
                    <li>Volcanic Soil Coffee Crème Brûlée</li>
                  </ul>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2070&auto=format&fit=crop" 
                alt="Fine Dining Dish" 
                className="w-full h-80 object-cover rounded-sm shadow-lg"
              />
              {/* Unsplash: gourmet plating restaurant */}
            </div>
          </TabsContent>

          <TabsContent value="wellness" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <img 
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop" 
                  alt="Spa Massage" 
                  className="w-full h-80 object-cover rounded-sm shadow-lg"
                />
                {/* Unsplash: spa massage relaxation */}
              </div>
              <div className="order-1 md:order-2 space-y-6">
                <h2 className="text-3xl font-serif text-primary">Rejuvenate Your Senses</h2>
                <p className="text-muted-foreground leading-relaxed">
                  After a day on the trails, retreat to our wellness sanctuary. We use locally-sourced essential oils 
                  and traditional healing techniques to restore balance to your body and mind.
                </p>
                <div className="space-y-2">
                  <h4 className="font-bold text-primary">Treatments:</h4>
                  <ul className="list-disc list-inside text-muted-foreground">
                    <li>Coffee Scrub Exfoliation</li>
                    <li>Hot Volcanic Stone Massage</li>
                    <li>Sunrise Yoga on the Deck</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <Footer />
    </div>
  );
}
