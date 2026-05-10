import { Product } from "../types";

export const PRODUCTS: Product[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro Max",
    description: "The ultimate iPhone experience with A17 Pro chip and advanced titanium design.",
    price_usd: 1199,
    image: "https://images.unsplash.com/photo-1696446701796-da6122d2f1bc?auto=format&fit=crop&q=80&w=800",
    category: "Phones",
    rating: 4.9,
    reviews: 1240,
    stock: "In Stock",
    specs: {
      "Display": "6.7-inch Super Retina XDR",
      "Chip": "A17 Pro",
      "Camera": "48MP Main | Ultra Wide | Telephoto",
      "Material": "Titanium"
    }
  },
  {
    id: "s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    description: "Experience the power of Galaxy AI with the new titanium-built S24 Ultra.",
    price_usd: 1299,
    image: "https://images.unsplash.com/photo-1707570417933-d9f7ad9d363b?auto=format&fit=crop&q=80&w=800",
    category: "Phones",
    rating: 4.8,
    reviews: 850,
    stock: "In Stock",
    specs: {
      "Display": "6.8-inch QHD+ Dynamic AMOLED 2X",
      "Chip": "Snapdragon 8 Gen 3 for Galaxy",
      "Camera": "200MP Quad Rear Camera",
      "Battery": "5000mAh"
    }
  },
  {
    id: "macbook-pro-m3",
    name: "MacBook Pro 14\" (M3 Pro)",
    description: "Powerhouse for pros with the M3 Pro chip and Liquid Retina XDR display.",
    price_usd: 1999,
    image: "https://images.unsplash.com/photo-1517336714467-d13aef50a5f6?auto=format&fit=crop&q=80&w=800",
    category: "Laptops",
    rating: 4.9,
    reviews: 520,
    stock: "In Stock",
    specs: {
      "Chip": "Apple M3 Pro (11-core CPU)",
      "RAM": "18GB Unified Memory",
      "Storage": "512GB SSD",
      "Display": "14.2-inch Liquid Retina XDR"
    }
  },
  {
    id: "asus-rog-strix",
    name: "ASUS ROG Strix G16",
    description: "Dominate the game with the power of Intel Core i9 and NVIDIA RTX 4080.",
    price_usd: 2199,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800",
    category: "Gaming",
    rating: 4.7,
    reviews: 310,
    stock: "Low Stock",
    specs: {
      "CPU": "Intel Core i9-13980HX",
      "GPU": "NVIDIA GeForce RTX 4080",
      "RAM": "16GB DDR5",
      "Display": "16-inch QHD+ 240Hz"
    }
  },
  {
    id: "jbl-boombox-3",
    name: "JBL Boombox 3",
    description: "Massive sound and deepest bass with IP67 dust and waterproof design.",
    price_usd: 499,
    image: "https://images.unsplash.com/photo-1608156639585-34052e81c99f?auto=format&fit=crop&q=80&w=800",
    category: "Audio",
    rating: 4.8,
    reviews: 2100,
    stock: "In Stock",
    specs: {
      "Power": "180W RMS",
      "Battery": "Up to 24 hours",
      "Bluetooth": "5.3",
      "Weight": "6.7kg"
    }
  },
  {
    id: "apple-watch-ultra-2",
    name: "Apple Watch Ultra 2",
    description: "The most rugged and capable Apple Watch ever, designed for the outdoors.",
    price_usd: 799,
    image: "https://images.unsplash.com/photo-1434493907317-a46b53b81882?auto=format&fit=crop&q=80&w=800",
    category: "Wearables",
    rating: 4.9,
    reviews: 980,
    stock: "In Stock",
    specs: {
      "Material": "Aerospace-grade Titanium",
      "Battery": "Up to 36 hours",
      "GPS": "Precision dual-frequency",
      "Brightness": "3000 nits"
    }
  },
  {
    id: "dell-xps-13",
    name: "Dell XPS 13 Plus",
    description: "Stunning design meets powerful performance in the world's smallest 13-inch laptop.",
    price_usd: 1499,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800",
    category: "Laptops",
    rating: 4.5,
    reviews: 430,
    stock: "In Stock",
    specs: {
      "CPU": "13th Gen Intel Core i7",
      "RAM": "16GB LPDDR5",
      "Storage": "1TB SSD",
      "Display": "13.4-inch OLED Touch"
    }
  },
  {
    id: "logitech-mx-master",
    name: "Logitech MX Master 3S",
    description: "The ultimate performance mouse, perfectly crafted for creators and coders.",
    price_usd: 99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.9,
    reviews: 5800,
    stock: "In Stock",
    specs: {
      "Sensor": "8K DPI tracking",
      "Buttons": "7 customizable",
      "Battery": "Up to 70 days",
      "Connectivity": "Logi Bolt / Bluetooth"
    }
  },
  {
    id: "dji-mavic-3",
    name: "DJI Mavic 3 Pro",
    description: "Flagship camera drone with triple-camera system for professional aerial photography.",
    price_usd: 2199,
    image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.9,
    reviews: 450,
    stock: "In Stock",
    specs: {
      "Camera": "Triple-camera system",
      "Flight Time": "43 minutes",
      "Transmission": "15km HD video",
      "Features": "Omnidirectional obstacle sensing"
    }
  },
  {
    id: "lg-ultragear-32",
    name: "LG UltraGear 32\"",
    description: "Immersive 4K OLED gaming monitor with 240Hz refresh rate.",
    price_usd: 1299,
    image: "https://images.unsplash.com/photo-1586739767332-9018449c2593?auto=format&fit=crop&q=80&w=800",
    category: "Gaming",
    rating: 4.8,
    reviews: 180,
    stock: "In Stock",
    specs: {
      "Display": "32-inch OLED",
      "Resolution": "3840 x 2160",
      "Refresh Rate": "240Hz",
      "Response Time": "0.03ms"
    }
  },
  {
    id: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling wireless headphones.",
    price_usd: 399,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    category: "Audio",
    rating: 4.9,
    reviews: 3200,
    stock: "In Stock",
    specs: {
      "Noise Cancellation": "Auto NC Optimizer",
      "Battery": "Up to 30 hours",
      "Bluetooth": "Multipoint connection",
      "Weight": "250g"
    }
  },
  {
    id: "gopro-hero12",
    name: "GoPro HERO12 Black",
    description: "Ultimate action camera with stunning 5.3K video and HDR.",
    price_usd: 399,
    image: "https://images.unsplash.com/photo-1601506520330-80aba243fc48?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.7,
    reviews: 650,
    stock: "In Stock",
    specs: {
      "Video": "5.3K60 + 4K120",
      "Sensor": "Improved image sensor",
      "Battery": "Enduro battery included",
      "Features": "HyperSmooth 6.0 stabilization"
    }
  },
  {
    id: "keychron-k2",
    name: "Keychron K2 Wireless",
    description: " Compact mechanical keyboard with hot-swappable switches.",
    price_usd: 89,
    image: "https://images.unsplash.com/photo-1618384887929-16d33fab4e59?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.6,
    reviews: 1400,
    stock: "In Stock",
    specs: {
      "Switches": "Hot-swappable Gateron",
      "Connectivity": "Bluetooth 5.1 / Wired",
      "Battery": "4000mAh",
      "Layout": "75% compact"
    }
  },
  {
    id: "anker-737",
    name: "Anker 737 Power Bank",
    description: "Ultra-powerful 140W portable charger for all your devices.",
    price_usd: 149,
    image: "https://images.unsplash.com/photo-1621335629237-70f305929d49?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.8,
    reviews: 2100,
    stock: "In Stock",
    specs: {
      "Capacity": "24,000mAh",
      "Output": "140W Max",
      "Ports": "2 USB-C, 1 USB-A",
      "Display": "Smart Digital Display"
    }
  },
  {
    id: "logitech-mx-master-3s",
    name: "Logitech MX Master 3S",
    description: "Performance mouse for precision and comfort.",
    price_usd: 99,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.9,
    reviews: 5000,
    stock: "In Stock",
    specs: {
      "Sensor": "8000 DPI",
      "Buttons": "7 customizable buttons",
      "Battery": "70 days battery life",
      "Connectivity": "Logi Bolt / Bluetooth"
    }
  },
  {
    id: "samsung-t7-1tb",
    name: "Samsung T7 1TB SSD",
    description: "Fast, portable, and durable password-protected SSD.",
    price_usd: 120,
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.8,
    reviews: 3200,
    stock: "In Stock",
    specs: {
      "Capacity": "1TB",
      "Speed": "1050 MB/s",
      "Interface": "USB 3.2 Gen 2",
      "Material": "Aluminum"
    }
  },
  {
    id: "asus-rog-falchion",
    name: "ASUS ROG Falchion Ace",
    description: "Compact 65% wireless mechanical gaming keyboard.",
    price_usd: 150,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
    category: "Gaming",
    rating: 4.7,
    reviews: 450,
    stock: "In Stock",
    specs: {
      "Layout": "65%",
      "Switches": "ROG NX Mechanical",
      "Connectivity": "2.4 GHz / Wired",
      "Features": "Interactive touch panel"
    }
  },
  {
    id: "corsair-hs80",
    name: "Corsair HS80 RGB Wireless",
    description: "Premium wireless gaming headset with Dolby Atmos.",
    price_usd: 149,
    image: "https://images.unsplash.com/photo-1612423284940-272e50c7075c?auto=format&fit=crop&q=80&w=800",
    category: "Audio",
    rating: 4.6,
    reviews: 900,
    stock: "In Stock",
    specs: {
      "Audio": "Dolby Atmos",
      "Connectivity": "Wireless Slipstream",
      "Microphone": "Omnidirectional",
      "Battery": "Up to 20 hours"
    }
  },
  {
    id: "razer-viper-v2",
    name: "Razer Viper V2 Pro",
    description: "Ultra-lightweight wireless esports gaming mouse.",
    price_usd: 130,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800",
    category: "Gaming",
    rating: 4.8,
    reviews: 2100,
    stock: "In Stock",
    specs: {
      "Weight": "58g",
      "Sensor": "Focus Pro 30K",
      "Battery": "Up to 80 hours",
      "Connectivity": "Razer HyperSpeed"
    }
  },
  {
    id: "elgato-stream-deck",
    name: "Elgato Stream Deck MK.2",
    description: "15 macro keys for content creators and streamers.",
    price_usd: 149,
    image: "https://images.unsplash.com/photo-1593642634825-f377526027a0?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    rating: 4.9,
    reviews: 1200,
    stock: "In Stock",
    specs: {
      "Keys": "15 LCD keys",
      "Customization": "Fully customizable",
      "Compatibility": "Windows / Mac",
      "Connectivity": "USB-C"
    }
  }
];

export const PI_TO_USD = 314159;
export const USD_TO_NGN = 1500; // Example rate

export const formatPi = (usdAmount: number) => {
  return (usdAmount / PI_TO_USD).toFixed(8);
};

export const formatNaira = (usdAmount: number) => {
  return (usdAmount * USD_TO_NGN).toLocaleString('en-NG', { style: 'currency', currency: 'NGN' });
};

export const formatUsd = (usdAmount: number) => {
  return usdAmount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
};
