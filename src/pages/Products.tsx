
import { useState, useMemo } from "react";
import { PRODUCTS, formatPi, formatUsd, formatNaira } from "@/services/productService";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Search, Grid3X3, List, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Phones", "Laptops", "Accessories", "Audio", "Gaming", "Wearables"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold font-outfit mb-4 uppercase text-glow">Tech <span className="text-primary italic">Vault</span></h1>
            <p className="text-gray-400">Discover {filteredProducts.length} premium tech units optimized for the Pi Network.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <Input 
                placeholder="Search premium tech..." 
                className="pl-10 h-12 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
               <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setViewMode("grid")}
                className={cn("w-12 h-12 rounded-2xl", viewMode === "grid" ? "bg-primary text-black" : "bg-white/5")}
               >
                 <Grid3X3 size={20} />
               </Button>
               <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setViewMode("list")}
                className={cn("w-12 h-12 rounded-2xl", viewMode === "list" ? "bg-primary text-black" : "bg-white/5")}
               >
                 <List size={20} />
               </Button>
            </div>
          </div>
        </div>

        {/* Categories Tab */}
        <div className="mb-12 overflow-x-auto pb-4 no-scrollbar">
          <div className="flex gap-4">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                variant="ghost"
                className={cn(
                  "rounded-full px-8 h-10 border transition-all text-sm font-semibold whitespace-nowrap",
                  activeCategory === cat 
                    ? "bg-primary border-primary text-black" 
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                )}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className={cn(
          "grid gap-8",
          viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1"
        )}>
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={cn(
                  "bg-white/5 border-white/10 hover:border-primary/50 transition-all rounded-[32px] overflow-hidden group",
                  viewMode === "list" && "flex flex-col md:flex-row"
                )}>
                  <Link to={`/product/${product.id}`} className={cn(viewMode === "list" ? "w-full md:w-64 aspect-square" : "block aspect-square")}>
                    <div className="relative w-full h-full overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-col flex-1 p-6 md:p-8">
                     <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] text-primary font-mono uppercase tracking-widest mb-1 block">{product.category}</span>
                          <Link to={`/product/${product.id}`}>
                             <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{product.name}</h3>
                          </Link>
                        </div>
                        <Badge variant="outline" className={cn(
                          "border-green-500/50 text-green-500",
                          product.stock === "Low Stock" && "border-orange-500/50 text-orange-500"
                        )}>
                          {product.stock}
                        </Badge>
                     </div>
                     
                     <div className="flex items-center gap-2 mb-6">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, index) => (
                            <Star key={index} size={12} className={cn("fill-primary/20 text-primary/20", index < Math.floor(product.rating) && "fill-primary text-primary")} />
                          ))}
                        </div>
                        <span className="text-[10px] text-gray-500">{product.rating} / 5</span>
                     </div>

                     {viewMode === "list" && <p className="text-gray-400 text-sm mb-6 line-clamp-2">{product.description}</p>}

                     <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6">
                        <div>
                           <p className="text-2xl font-bold text-white mb-0.5">{formatPi(product.price_usd)} Pi</p>
                           <p className="text-[10px] text-gray-500 uppercase tracking-tighter">{formatUsd(product.price_usd)} | {formatNaira(product.price_usd)}</p>
                        </div>
                        <div className="flex gap-2">
                           <Button size="icon" variant="outline" className="w-12 h-12 rounded-2xl border-white/10 hover:bg-white/10 transition-all">
                              <Heart size={20} />
                           </Button>
                           <Button size="lg" className="rounded-2xl h-12 bg-white text-black font-bold hover:bg-primary px-6">
                              Add to Vault
                           </Button>
                        </div>
                     </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-40">
             <h2 className="text-2xl font-bold mb-2">No signals found in the void</h2>
             <p className="text-gray-500 mb-8">Try adjusting your search filters.</p>
             <Button onClick={() => {setSearchQuery(""); setActiveCategory("All");}} className="bg-primary text-black font-bold h-12 px-8 rounded-2xl">
                Reset Transmission
             </Button>
          </div>
        )}
      </div>
    </div>
  );
}
