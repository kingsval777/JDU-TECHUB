
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, User, MessageSquare, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "AI Assistant", path: "/chat" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, signIn } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-black/60 backdrop-blur-xl border-white/10 py-3" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <Zap className="text-black fill-black" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-outfit font-bold text-xl tracking-tight leading-none group">
              JDU <span className="text-primary group-hover:text-white transition-colors">TECHHUB</span>
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Premium Pi Ecommerce</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location.pathname === link.path ? "text-primary" : "text-gray-400"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative hover:bg-white/5 transition-all"
            render={<Link to="/cart" />}
          >
            <ShoppingCart size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-[10px] font-bold text-black rounded-full flex items-center justify-center">0</span>
          </Button>

          {user ? (
            <div className="flex items-center gap-3 pl-2 border-l border-white/10">
              <div className="hidden lg:flex flex-col items-end">
                <span className="text-xs font-semibold">@{user.username}</span>
                <span className="text-[10px] text-primary font-mono uppercase">Verified Pi User</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center border border-white/20">
                <User size={18} className="text-black" />
              </div>
            </div>
          ) : (
            <Button 
              onClick={signIn}
              variant="outline" 
              className="hidden md:flex bg-primary border-primary text-black hover:bg-white hover:text-black transition-all font-bold"
            >
              Sign in with Pi
            </Button>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu size={24} />
                </Button>
              }
            />
            <SheetContent side="right" className="bg-[#0a0a0a] border-white/10 text-white">
              <div className="flex flex-col gap-8 mt-12">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "text-xl font-bold transition-colors hover:text-primary",
                      location.pathname === link.path ? "text-primary" : "text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                {!user && (
                  <Button onClick={signIn} className="bg-primary text-black font-bold">
                    Sign in with Pi
                  </Button>
                )}
                {user && (
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <User size={24} className="text-black" />
                    </div>
                    <div>
                      <p className="font-bold">@{user.username}</p>
                      <p className="text-xs text-primary">Pi Network User</p>
                    </div>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
