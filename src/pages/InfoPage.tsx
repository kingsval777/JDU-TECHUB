
import { useLocation, Link } from "react-router-dom";
import { ChevronRight, Shield, HelpCircle, FileText, Smartphone, Mail } from "lucide-react";
import { motion } from "motion/react";

const CONTENT = {
  "/about": {
    title: "About JDU TECHHUB",
    subtitle: "Africa's Premier Tech Gateway",
    text: "Founded by David Joshua in Benin City, Nigeria, JDU TECHHUB is more than just a store. It is a portal to the future of commerce. By leveraging the Pi Network, we provide secure, decentralized transactions for the most advanced electronics on the market."
  },
  "/privacy": {
    title: "Privacy Policy",
    subtitle: "Your data is secured by the blockchain",
    text: "We value your privacy. JDU TECHHUB does not store your traditional banking details. All authentication is handled through the Pi Network SDK, ensuring your metadata remains yours and yours alone."
  },
  "/faq": {
    title: "FAQ",
    subtitle: "Common Questions",
    text: "1. Is the conversion fixed? Yes, we follow the consensus rate of 1 Pi = $314,159. 2. How is shipping handled? We use DHL and local logistics partners across Nigeria and Africa. 3. Can I pay with other currencies? While we display USD/NGN, the primary payment method is Pi."
  },
  "/contact": {
    title: "Contact Us",
    subtitle: "Get in touch with David Joshua",
    text: "Email: david@jdu.tech | Twitter: @king_void7790 | Office: Benin City, Edo State, Nigeria."
  }
};

export default function InfoPage() {
  const { pathname } = useLocation();
  const info = CONTENT[pathname as keyof typeof CONTENT] || CONTENT["/about"];

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-primary font-mono text-xs uppercase tracking-widest mb-4 block">Official Information</span>
          <h1 className="text-4xl md:text-7xl font-bold font-outfit mb-4">{info.title}</h1>
          <p className="text-xl text-gray-500 mb-12">{info.subtitle}</p>
          
          <div className="prose prose-invert max-w-none text-gray-400 text-lg leading-relaxed whitespace-pre-wrap">
            {info.text}
          </div>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-6">
             <Link to="/contact" className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex flex-col items-center text-center">
                <Mail className="text-primary mb-4" size={32} />
                <h3 className="font-bold mb-2">Support</h3>
                <p className="text-sm text-gray-500">Contact our 24/7 support team</p>
             </Link>
             <Link to="/faq" className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex flex-col items-center text-center">
                <HelpCircle className="text-primary mb-4" size={32} />
                <h3 className="font-bold mb-2">Help Center</h3>
                <p className="text-sm text-gray-500">Find answers to common tech questions</p>
             </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
