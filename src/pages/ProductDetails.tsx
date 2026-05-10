
import { useParams, Link, useNavigate } from "react-router-dom";
import { PRODUCTS, formatPi, formatUsd, formatNaira } from "@/services/productService";
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  ArrowLeft, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ChevronRight,
  Zap,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";
import { useState } from "react";
import { PiService } from "@/services/piService";
import { useAuth } from "@/contexts/AuthContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, signIn } = useAuth();
  const [activeTab, setActiveTab] = useState("specs");
  
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center pt-20">
        <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
        <Button 
          className="bg-primary text-black font-bold h-12 px-8 rounded-2xl"
          render={<Link to="/products" />}
        >
          Back to Catalog
        </Button>
      </div>
    );
  }

  const handleBuyNow = async () => {
    if (!user) {
      await signIn();
      return;
    }
    
    const amountPi = parseFloat(formatPi(product.price_usd));
    await PiService.createPayment(amountPi, `Purchase of ${product.name}`);
  };

  return (
    <div className="pt-28 pb-20 overflow-x-hidden">
      <div className="container mx-auto px-4 md:px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-12 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-primary">Catalog</Link>
          <ChevronRight size={12} />
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative aspect-square md:aspect-[4/3] rounded-[40px] overflow-hidden bg-white/5 border border-white/10 group"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                 <Badge className="bg-primary text-black font-bold px-4 py-1">GENUINE PRODUCT</Badge>
                 {product.stock === "Low Stock" && <Badge variant="destructive" className="font-bold">LOW STOCK</Badge>}
              </div>
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
               {[...Array(4)].map((_, i) => (
                 <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 cursor-pointer transition-all p-2">
                    <img src={product.image} className="w-full h-full object-cover rounded-xl" />
                 </div>
               ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-primary text-primary" : "fill-white/10 text-white/10"} />
                  ))}
                </div>
                <span className="text-sm font-bold text-primary">{product.rating}</span>
                <span className="text-sm text-gray-500">({product.reviews} Verified Reviews)</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold font-outfit mb-6 leading-tight uppercase tracking-tight">
                {product.name}
              </h1>

              <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 mb-8 relative overflow-hidden">
                {/* Decorative Icon */}
                <div className="absolute -right-10 -bottom-10 opacity-5 rotate-12">
                   <Zap size={200} />
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                   <span className="text-4xl md:text-5xl font-bold text-primary">{formatPi(product.price_usd)}</span>
                   <span className="text-2xl font-bold text-primary/80">Pi</span>
                </div>
                <div className="flex gap-4 text-gray-400 font-mono text-sm mb-6">
                   <span>{formatUsd(product.price_usd)}</span>
                   <span className="opacity-30">|</span>
                   <span>{formatNaira(product.price_usd)}</span>
                </div>

                <div className="flex flex-col gap-4">
                  <Button 
                    onClick={handleBuyNow}
                    size="lg" 
                    className="h-16 rounded-2xl bg-primary text-black font-extrabold text-xl hover:scale-[1.02] transition-transform shadow-[0_0_30px_rgba(255,215,0,0.2)]"
                  >
                    Buy Now with Pi
                  </Button>
                  <Button size="lg" variant="outline" className="h-16 rounded-2xl border-white/10 bg-white/5 font-bold hover:bg-white/10">
                    <ShoppingCart size={20} className="mr-3" /> Add to Cart
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <ShieldCheck className="text-primary" size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">Warranty</p>
                    <p className="text-sm text-gray-400">12 Months</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <Truck className="text-primary" size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">Delivery</p>
                    <p className="text-sm text-gray-400">2-4 Days</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="bg-transparent border-b border-white/10 w-full justify-start rounded-none h-auto p-0 gap-8">
                    <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary px-0 pb-4 h-auto font-bold uppercase text-xs tracking-widest">Specifications</TabsTrigger>
                    <TabsTrigger value="desc" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary px-0 pb-4 h-auto font-bold uppercase text-xs tracking-widest">Description</TabsTrigger>
                  </TabsList>
                  <TabsContent value="specs" className="pt-6">
                    <div className="grid grid-cols-1 gap-3">
                      {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-3 border-b border-white/5">
                          <span className="text-gray-500 font-medium">{key}</span>
                          <span className="text-white font-bold">{value}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="desc" className="pt-6 leading-relaxed text-gray-400">
                    <p>{product.description}</p>
                    <ul className="mt-4 space-y-2">
                       <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> Genuine and Brand New</li>
                       <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> Global Version Warranty</li>
                       <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> Sealed and Ready to Ship</li>
                    </ul>
                  </TabsContent>
                </Tabs>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
