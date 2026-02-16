import { Link } from "wouter";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";
import { useCreateSubscriber } from "@/hooks/use-montarda";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSubscriberSchema } from "@shared/schema";
import type { InsertSubscriber } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

export function Footer() {
  const subscribeMutation = useCreateSubscriber();
  
  const form = useForm<InsertSubscriber>({
    resolver: zodResolver(insertSubscriberSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: InsertSubscriber) => {
    subscribeMutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="Montarda Logo" className="h-12 w-auto" />
              <div>
                <span className="font-serif text-3xl font-bold tracking-widest uppercase">Montarda</span>
                <span className="block text-xs tracking-[0.4em] uppercase text-accent mt-1">Rwanda</span>
              </div>
            </div>
            <p className="text-accent font-serif italic">Opening Soon</p>
            <p className="text-primary-foreground/80 leading-relaxed max-w-xs">
              Where global luxury meets local authenticity. Experience the untamed beauty of Rwanda with premier comfort.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-accent">Discover</h4>
            <ul className="space-y-4">
              <li><Link href="/hotel" className="hover:text-accent transition-colors text-sm uppercase tracking-wide">The Hotel</Link></li>
              <li><Link href="/adventure" className="hover:text-accent transition-colors text-sm uppercase tracking-wide">Adventures</Link></li>
              <li><Link href="/dining-wellness" className="hover:text-accent transition-colors text-sm uppercase tracking-wide">Dining & Wellness</Link></li>
              <li><Link href="/sustainability" className="hover:text-accent transition-colors text-sm uppercase tracking-wide">Sustainability</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-accent">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-primary-foreground/80">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>Rubavu District,<br />Western Province, Rwanda</span>
              </li>
              <li className="flex items-center space-x-3 text-primary-foreground/80">
                <Phone size={18} className="shrink-0" />
                <span>+250 788 858 303</span>
              </li>
              <li className="flex items-center space-x-3 text-primary-foreground/80">
                <Mail size={18} className="shrink-0" />
                <span>reservations@montarda.rw</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-accent">Newsletter</h4>
            <p className="text-sm text-primary-foreground/70 mb-4">
              Subscribe for exclusive offers and updates.
            </p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="flex gap-2">
                          <Input 
                            placeholder="Your email address" 
                            {...field} 
                            className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent rounded-none"
                          />
                          <Button 
                            type="submit" 
                            variant="secondary"
                            disabled={subscribeMutation.isPending}
                            className="rounded-none bg-accent text-primary hover:bg-accent/90"
                          >
                            Join
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Montarda Rwanda. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
