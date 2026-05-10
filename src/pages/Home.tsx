
import { PRODUCTS, formatPi, formatUsd } from "@/services/productService";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Star, ArrowRight, ShieldCheck, Truck, Globe, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex flex-col items-center text-center p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      <Icon className="text-primary" size={24} />
    </div>
    <h3 className="font-bold text-lg mb-1">{title}</h3>
    <p className="text-sm text-gray-400">{desc}</p>
  </div>
);

export default function Home() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -mr-60 -mt-60 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px] -ml-40 -mb-40" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-primary/20 text-primary border-primary/30 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest mb-6">
                The Future of Pi Commerce
              </Badge>
              <h1 className="text-5xl md:text-8xl font-bold font-outfit leading-[0.95] mb-8">
                PREMIUM <span className="text-primary">TECH</span><br />
                FOR THE <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">PI GENERATION</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
                JDU TECHHUB is Africa's premier destination for high-end electronics. 
                Experience seamless transactions, 100% genuine products, and 
                the power of Pi Network authentication.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="h-14 px-10 rounded-2xl bg-primary text-black font-bold text-lg hover:scale-105 transition-transform"
                  render={<Link to="/products" />}
                >
                  Shop Now
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-14 px-10 rounded-2xl border-white/20 bg-white/5 backdrop-blur-md font-bold text-lg hover:bg-white/10 transition-all"
                  render={<Link to="/chat" />}
                >
                  Talk to JJ VOID
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Product Image (Optional/Decorative) */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden xl:block absolute right-[5%] top-[25%] pointer-events-none"
        >
          <div className="relative">
             <img 
               src="https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&q=80&w=600" 
               alt="Hero Product" 
               className="w-[450px] object-contain rounded-3xl shadow-2xl skew-x-[-10deg] rotate-[-5deg]" 
             />
             <div className="absolute -inset-4 bg-primary/20 blur-xl rounded-full -z-10" />
          </div>
        </motion.div>
      </section>

      {/* Stats/Badge Section */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <FeatureCard icon={ShieldCheck} title="100% Genuine" desc="Official brand warranty" />
          <FeatureCard icon={Truck} title="Fast Delivery" desc="Nationwide shipping" />
          <FeatureCard icon={Globe} title="Pi Integration" desc="Secure authentication" />
          <FeatureCard icon={Star} title="Top Rated" desc="4.9/5 Average rating" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">Trending Collections</h2>
            <p className="text-gray-400">Discover the latest in high-performance electronics.</p>
          </div>
          <Button 
            variant="link" 
            className="text-primary p-0 h-auto font-bold flex items-center gap-2 group"
            render={<Link to="/products" />}
          >
            View All Products <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="bg-white/5 border-white/10 hover:border-primary/50 transition-all rounded-3xl overflow-hidden group">
                <Link to={`/product/${product.id}`}>
                  <CardContent className="p-0 overflow-hidden relative aspect-square">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                       <Button size="icon" variant="ghost" className="w-10 h-10 rounded-xl bg-black/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                         <Heart size={18} />
                       </Button>
                    </div>
                    <div className="absolute bottom-4 left-4">
                       <Badge className="bg-primary text-black font-bold">New</Badge>
                    </div>
                  </CardContent>
                </Link>
                <CardFooter className="flex flex-col items-start p-6">
                  <span className="text-xs text-primary font-mono mb-2 uppercase tracking-wide">{product.category}</span>
                  <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
                    <h3 className="font-bold text-lg line-clamp-1 mb-2">{product.name}</h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-4">
                    <Star size={14} className="fill-yellow-500 text-yellow-500" />
                    <span className="text-xs text-gray-400">{product.rating} ({product.reviews} reviews)</span>
                  </div>
                  <div className="w-full flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-white leading-none mb-1">{formatPi(product.price_usd)} Pi</p>
                      <p className="text-xs text-gray-500">{formatUsd(product.price_usd)}</p>
                    </div>
                    <Button size="icon" className="rounded-xl w-12 h-12 bg-white text-black hover:bg-primary transition-all">
                      <ShoppingCart size={20} />
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Assistant Banner */}
      <section className="container mx-auto px-4 py-12">
        <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-r from-primary/20 to-orange-600/20 p-8 md:p-16 border border-white/10">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Confused about a purchase? Ask <span className="text-primary italic">JJ VOID</span>.</h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Our futuristic AI assistant is trained to help you find the perfect device. 
              From comparing iPhone specs to checking Pi transaction status.
            </p>
            <Button 
              size="lg" 
              className="h-14 px-10 rounded-2xl bg-white text-black font-bold hover:bg-primary"
              render={<Link to="/chat" />}
            >
              Start Chatting
            </Button>
          </div>
          <div className="absolute -right-20 top-0 bottom-0 flex items-center opacity-20 pointer-events-none">
            <MessageSquare size={400} className="text-white" />
          </div>
        </div>
      </section>
    </div>
  );
}
