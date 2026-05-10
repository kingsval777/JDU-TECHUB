
import { useCart } from "@/contexts/CartContext";
import { formatPi, formatUsd, formatNaira } from "@/services/productService";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, CreditCard, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "@/contexts/AuthContext";
import { PiService } from "@/services/piService";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalUsd, totalPi } = useCart();
  const { user, signIn } = useAuth();

  const handleCheckout = async () => {
    if (!user) {
      await signIn();
      return;
    }
    await PiService.createPayment(totalPi, `Buying ${items.length} items from JDU TECHHUB`);
  };

  return (
    <div className="pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <Link to="/products" className="flex items-center gap-2 text-gray-500 hover:text-primary mb-12 transition-colors">
           <ArrowLeft size={16} /> Back to Catalog
        </Link>

        <h1 className="text-4xl md:text-6xl font-bold font-outfit mb-12 uppercase">My <span className="text-primary italic">Vault</span></h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-[40px] border border-white/10">
             <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag size={40} className="text-gray-700" />
             </div>
             <h2 className="text-2xl font-bold mb-2">The vault is empty</h2>
             <p className="text-gray-500 mb-8 max-w-xs text-center">Looks like you haven't added any tech products to your cart yet.</p>
             <Button 
                className="bg-primary text-black font-bold h-12 px-8 rounded-2xl"
                render={<Link to="/products" />}
             >
                Start Shopping
             </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 group"
                  >
                    <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 border border-white/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col gap-1">
                      <span className="text-[10px] text-primary font-mono uppercase tracking-widest">{item.category}</span>
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <p className="text-xs text-gray-500 mb-4 line-clamp-1">{item.description}</p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-4 bg-black/40 rounded-xl p-1 border border-white/5">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 rounded-lg text-gray-500 hover:text-white"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus size={14} />
                          </Button>
                          <span className="text-sm font-bold w-12 text-center">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 rounded-lg text-gray-500 hover:text-white"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </Button>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl"
                        >
                          <Trash2 size={20} />
                        </Button>
                      </div>
                    </div>
                    <div className="sm:text-right flex flex-col justify-center min-w-[120px]">
                       <p className="text-xl font-bold text-white mb-1">{formatPi(item.price_usd * item.quantity)} Pi</p>
                       <p className="text-xs text-gray-500">{formatUsd(item.price_usd * item.quantity)}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 sticky top-28">
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                   Order Summary <Zap size={20} className="text-primary fill-primary" />
                </h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>{formatUsd(totalUsd)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span>FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Fees</span>
                    <span>0.00 Pi</span>
                  </div>
                  <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest font-mono mb-1">Total in Pi</p>
                      <p className="text-4xl font-bold text-primary">{totalPi.toFixed(6)} <span className="text-xl">Pi</span></p>
                    </div>
                  </div>
                  <div className="pt-2 text-right">
                    <p className="text-xs text-gray-500 mb-0.5">Approx. {formatNaira(totalUsd)}</p>
                  </div>
                </div>

                <Button 
                  onClick={handleCheckout}
                  size="lg" 
                  className="w-full h-16 rounded-[24px] bg-white text-black font-extrabold text-lg hover:bg-primary transition-all shadow-xl flex items-center gap-3"
                >
                  <CreditCard size={20} /> Checkout Now
                </Button>

                <div className="mt-8 p-4 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-3">
                   <Zap size={18} className="text-primary mt-1 shrink-0" />
                   <p className="text-[10px] text-gray-400 leading-relaxed uppercase tracking-tighter">
                      By clicking checkout, you will trigger a Pi Network payment request. 
                      Please ensure you are in the Pi Browser. 1 Pi = $314,159.
                   </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
