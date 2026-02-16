import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/hotel", label: "The Hotel" },
    { href: "/adventure", label: "Adventures" },
    { href: "/sustainability", label: "Sustainability" },
    { href: "/dining-wellness", label: "Dining & Wellness" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled ? "bg-background/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="group cursor-pointer flex items-center space-x-3">
            <img src="/logo.png" alt="Montarda Logo" className="h-10 w-auto" />
            <div className="flex flex-col">
              <span className={cn(
                "font-serif text-2xl font-bold tracking-widest uppercase transition-colors",
                isScrolled ? "text-primary" : "text-white"
              )}>
                Montarda
              </span>
              <span className={cn(
                "block text-[10px] tracking-[0.3em] uppercase transition-colors",
                isScrolled ? "text-primary/70" : "text-white/80"
              )}>
                Rwanda
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase hover:text-accent transition-colors duration-200",
                  isScrolled ? "text-primary" : "text-white/90 hover:text-white",
                  location === link.href && "text-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/book">
              <Button 
                variant={isScrolled ? "default" : "secondary"}
                className={cn(
                  "rounded-none px-6 font-serif tracking-wide",
                  !isScrolled && "bg-white text-primary hover:bg-white/90"
                )}
              >
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? "text-primary" : "text-white"} />
            ) : (
              <Menu className={isScrolled ? "text-primary" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background border-t border-border shadow-lg">
          <div className="flex flex-col py-8 px-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-lg font-serif font-medium text-primary hover:text-accent transition-colors",
                  location === link.href && "text-accent"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/book" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full mt-4 rounded-none py-6 text-lg font-serif">
                Book Your Stay
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
