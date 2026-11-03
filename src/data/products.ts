import p1 from "@/assets/paragon-1.png";
import p2 from "@/assets/paragon-2.png";
import p3 from "@/assets/paragon-3.png";
import p4 from "@/assets/paragon-4.png";
import p5 from "@/assets/paragon-5.png";
import p6 from "@/assets/paragon-6.png";
import prod1 from "@/assets/product-1.jpg";
import prod2 from "@/assets/product-2.jpg";
import prod3 from "@/assets/product-3.jpg";
import prod4 from "@/assets/product-4.jpg";
import prod5 from "@/assets/product-5.jpg";
import prod6 from "@/assets/product-6.jpg";
import heroSneaker from "@/assets/hero-sneaker.jpg";
import heroAirJordan from "@/assets/hero-air-jordan.png";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: "Shoes" | "Sandals" | "Chappals" | "Kids" | "Formal" | "Casual" | "Sneakers" | "Running";
  gender: "Men" | "Women" | "Kids" | "Unisex";
  price: number;
  offerPrice?: number;
  image: string;
  galleryImages?: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  rating: number;
  reviews: number;
  boughtPastMonth?: string;
  isPaloraChoice?: boolean;
  badges?: ("New" | "Hot" | "Limited" | "Best Seller")[];
  description: string;
  highlights?: string[];
};

const sizesAdult = ["6", "7", "8", "9", "10", "11"];
const sizesWomen = ["4", "5", "6", "7", "8", "9"];
const sizesKids = ["1", "2", "3", "4", "5"];

export const products: Product[] = [
  // 0. Nike Air Jordan 1 Retro High OG
  {
    id: "nike-aj1-retro",
    slug: "nike-air-jordan-1-retro",
    name: "Nike Air Jordan 1 Retro High OG",
    brand: "Nike",
    category: "Sneakers",
    gender: "Unisex",
    price: 4999,
    offerPrice: 3499,
    image: heroAirJordan,
    sizes: sizesAdult,
    colors: [{ name: "Ember Orange / Black / White", hex: "#e85d3a" }, { name: "Shadow Black", hex: "#111111" }],
    stock: 18,
    rating: 4.9,
    reviews: 2450,
    boughtPastMonth: "1.2k+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller", "Hot", "Limited"],
    description: "The legendary Nike Air Jordan 1 Retro High OG in iconic Ember Orange, Black, and Optic White colorway. Crafted with genuine full-grain tumbled leather and encapsulated Air-Sole heel cushioning. Built for street style, casual flex, and ultimate comfort.",
    highlights: ["Cushioning: Encapsulated Nike Air-Sole Unit", "Upper: Premium Tumbled Full-Grain Leather", "Outsole: Solid Rubber Cupsole with Deep Flex Grooves", "Edition: Limited Iconic Drop"],
  },

  // 1. Paragon Max Formal
  {
    id: "1",
    slug: "paragon-max-mens-formal",
    name: "Paragon Max Men's Formal Shoes",
    brand: "Paragon",
    category: "Formal",
    gender: "Men",
    price: 1999,
    offerPrice: 1499,
    image: p1,
    sizes: sizesAdult,
    colors: [{ name: "Glossy Black", hex: "#0d0d0d" }, { name: "Dark Tan", hex: "#5c3317" }],
    stock: 28,
    rating: 4.8,
    reviews: 1420,
    boughtPastMonth: "600+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller", "Hot"],
    description: "Premium synthetic leather formal lace-up shoes designed for office wear, weddings, and formal occasions. Features a high-durability cushioned footbed for all-day standing comfort.",
    highlights: ["Sole: Lightweight Air-Mix Cushion", "Closure: Classic Lace-Up", "Finish: High Polish Gloss", "Water Resistance: Water Resistant"],
  },

  // 2. Paragon Vertex Sandals
  {
    id: "2",
    slug: "paragon-vertex-mens-sandals",
    name: "Paragon Vertex Men's Rugged Sandals",
    brand: "Paragon Vertex",
    category: "Sandals",
    gender: "Men",
    price: 899,
    offerPrice: 699,
    image: p2,
    sizes: sizesAdult,
    colors: [{ name: "Tan Brown", hex: "#8b5a2b" }, { name: "Jet Black", hex: "#111111" }],
    stock: 45,
    rating: 4.7,
    reviews: 2150,
    boughtPastMonth: "1k+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller"],
    description: "Sturdy, waterproof, and extremely comfortable outdoor sandals. Anti-skid grooved sole built for rugged Indian roads and heavy daily walking.",
    highlights: ["Sole: High-Grip Grooved PU", "Fastening: Adjustable Velcro Strap", "Occasion: Daily Outdoor & Farm Wear"],
  },

  // 3. Paragon Solea Ladies Sandals
  {
    id: "3",
    slug: "paragon-solea-ladies-sandals",
    name: "Paragon Solea Ladies' Comfort Wedge Sandals",
    brand: "Paragon Solea",
    category: "Sandals",
    gender: "Women",
    price: 799,
    offerPrice: 599,
    image: p3,
    sizes: sizesWomen,
    colors: [{ name: "Rose Gold", hex: "#b76e79" }, { name: "Beige Cream", hex: "#f5f5dc" }, { name: "Black", hex: "#0d0d0d" }],
    stock: 35,
    rating: 4.9,
    reviews: 1890,
    boughtPastMonth: "800+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller"],
    description: "Elegant and stylish wedge sandals tailored specifically for women. Supreme memory foam soft cushion for comfortable walking without heel strain.",
    highlights: ["Heel Type: Subtle 1.5-inch Comfort Wedge", "Insole: Ultra-Soft Cushion", "Occasion: Daily, Festive & Office"],
  },

  // 4. Paragon Kids Play Shoes
  {
    id: "4",
    slug: "paragon-kids-play-shoes",
    name: "Paragon Kids' Lightweight Play Running Shoes",
    brand: "Paragon",
    category: "Kids",
    gender: "Kids",
    price: 699,
    offerPrice: 499,
    image: p4,
    sizes: sizesKids,
    colors: [{ name: "Royal Blue", hex: "#2563eb" }, { name: "Fire Red", hex: "#dc2626" }],
    stock: 50,
    rating: 4.6,
    reviews: 620,
    boughtPastMonth: "300+ bought in past month",
    badges: ["New"],
    description: "Feather-light shoes built for non-stop playtime. Easy hook-and-loop velcro fastening ensures kids can wear and remove them independently.",
    highlights: ["Fastening: Easy Velcro Strap", "Sole: Shock-Absorbing EVA", "Toe Guard: Reinforced Safety Cap"],
  },

  // 5. Paragon Solea Ladies Chappal
  {
    id: "5",
    slug: "paragon-solea-ladies-chappal",
    name: "Paragon Solea Ladies' Everyday Soft Chappal",
    brand: "Paragon Solea",
    category: "Chappals",
    gender: "Women",
    price: 399,
    offerPrice: 299,
    image: p5,
    sizes: sizesWomen,
    colors: [{ name: "Peach Coral", hex: "#ff7f50" }, { name: "Black", hex: "#111111" }],
    stock: 85,
    rating: 4.8,
    reviews: 3200,
    boughtPastMonth: "2k+ bought in past month",
    isPaloraChoice: true,
    badges: ["Hot"],
    description: "India's beloved daily chappal. Extremely soft base that cushions joints and feet during home chores and neighborhood walks.",
    highlights: ["Waterproof: 100% Washable", "Weight: Under 180 grams", "Grip: Non-slip textured base"],
  },

  // 6. Paragon Vertex Men's Chappal
  {
    id: "6",
    slug: "paragon-vertex-mens-chappal",
    name: "Paragon Vertex Men's Rugged Daily Slippers",
    brand: "Paragon Vertex",
    category: "Chappals",
    gender: "Men",
    price: 499,
    offerPrice: 349,
    image: p6,
    sizes: sizesAdult,
    colors: [{ name: "Military Olive", hex: "#556b2f" }, { name: "Classic Black", hex: "#0d0d0d" }],
    stock: 90,
    rating: 4.7,
    reviews: 4120,
    boughtPastMonth: "1.5k+ bought in past month",
    badges: ["Best Seller"],
    description: "Built like a tank. Rugged, thick sole designed for rough terrain, farming, and daily outdoor life with long-lasting straps.",
    highlights: ["Sole: Heavy-Duty Moulded Rubber", "Strap: Tear-Resistant Dual Layer", "Durability: Over 1.5 years guaranteed"],
  },

  // 7. Sparx Walking Trainers (prod1)
  {
    id: "7",
    slug: "sparx-sporty-walking-shoes",
    name: "Sparx Sporty Mesh Walking & Jogging Shoes",
    brand: "Sparx",
    category: "Running",
    gender: "Men",
    price: 1899,
    offerPrice: 1399,
    image: prod1,
    sizes: sizesAdult,
    colors: [{ name: "Steel Grey", hex: "#4b5563" }, { name: "Navy Blue", hex: "#1e3a8a" }],
    stock: 32,
    rating: 4.7,
    reviews: 950,
    boughtPastMonth: "400+ bought in past month",
    badges: ["Hot"],
    description: "Breathable knitted mesh upper with responsive bounce foam. Keeps feet dry and cool during long walks and fitness routines.",
    highlights: ["Upper: High-Density Breathable Mesh", "Sole: High Rebound Phylon", "Closure: Laces"],
  },

  // 8. Court Classic Lo (prod2)
  {
    id: "8",
    slug: "court-classic-white",
    name: "Court Classic Minimalist White Street Sneakers",
    brand: "Ritik Heritage",
    category: "Sneakers",
    gender: "Unisex",
    price: 3799,
    offerPrice: 2499,
    image: prod2,
    sizes: sizesAdult,
    colors: [{ name: "Pure White", hex: "#f9fafb" }, { name: "White Ember", hex: "#e85d3a" }],
    stock: 22,
    rating: 4.8,
    reviews: 580,
    boughtPastMonth: "250+ bought in past month",
    badges: ["New"],
    description: "Crisp white retro court sneakers with contrast heel tab. Made with vegan leather that wipes clean in seconds. Pairs with jeans, chinos and shorts.",
    highlights: ["Material: Smooth Vegan Leather", "Lining: Soft Breathable Fabric", "Sole: Non-Marking Rubber Cupsole"],
  },

  // 9. Bata Classic Derby (prod3)
  {
    id: "9",
    slug: "bata-derby-mens-formal",
    name: "Bata Formal Derby Leather Office Shoes",
    brand: "Bata",
    category: "Formal",
    gender: "Men",
    price: 2499,
    offerPrice: 1899,
    image: prod3,
    sizes: sizesAdult,
    colors: [{ name: "Deep Tan Brown", hex: "#633a18" }, { name: "Midnight Black", hex: "#000000" }],
    stock: 19,
    rating: 4.8,
    reviews: 840,
    boughtPastMonth: "350+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller"],
    description: "Timeless Derby shoes from Bata. Crafted with high-grade burnished synthetic leather and anti-slip sole. Built for corporate elegance.",
    highlights: ["Upper: Burnished Full-Grain Finish", "Footbed: Ortho Comfort Insole", "Occasion: Formal & Ceremonial"],
  },

  // 10. Campus Air Capsule Running (prod4)
  {
    id: "10",
    slug: "campus-running-air-capsule",
    name: "Campus Air-Capsule Lightweight Trainers",
    brand: "Campus",
    category: "Running",
    gender: "Men",
    price: 2199,
    offerPrice: 1649,
    image: prod4,
    sizes: sizesAdult,
    colors: [{ name: "Charcoal Lime", hex: "#374151" }, { name: "Black Red", hex: "#111111" }],
    stock: 26,
    rating: 4.7,
    reviews: 730,
    boughtPastMonth: "500+ bought in past month",
    badges: ["Hot"],
    description: "Features visible air capsule shock absorption in heel. Supreme comfort for jogging, gym workouts, and active lifestyles.",
    highlights: ["Technology: Heel Air-Pocket Cushioning", "Weight: 260g Ultra-Light", "Sole: Multi-Directional Traction"],
  },

  // 11. Paragon Stimulus Sandals (prod5)
  {
    id: "11",
    slug: "paragon-stimulus-mens-sandals",
    name: "Paragon Stimulus Waterproof Sport Sandals",
    brand: "Paragon",
    category: "Sandals",
    gender: "Men",
    price: 999,
    offerPrice: 799,
    image: prod5,
    sizes: sizesAdult,
    colors: [{ name: "Navy Cobalt", hex: "#1e3a8a" }, { name: "Black Slate", hex: "#1f2937" }],
    stock: 40,
    rating: 4.7,
    reviews: 1350,
    boughtPastMonth: "700+ bought in past month",
    badges: ["New"],
    description: "Sporty sandals engineered for rain and summer alike. Hydrophobic materials dry in minutes without absorbing odor.",
    highlights: ["Material: Quick-Dry Synthetic Webbing", "Sole: Dual-Density Textured Footbed", "Fastener: Dual Buckle Adjusters"],
  },

  // 12. Solea Elegance Partywear Wedges (prod6)
  {
    id: "12",
    slug: "solea-partywear-ladies-heels",
    name: "Paragon Solea Shimmer Partywear Wedges",
    brand: "Paragon Solea",
    category: "Sandals",
    gender: "Women",
    price: 999,
    offerPrice: 749,
    image: prod6,
    sizes: sizesWomen,
    colors: [{ name: "Golden Shimmer", hex: "#d4af37" }, { name: "Silver Frost", hex: "#c0c0c0" }],
    stock: 30,
    rating: 4.8,
    reviews: 1120,
    boughtPastMonth: "450+ bought in past month",
    badges: ["Best Seller"],
    description: "Glimmering festive sandals designed for sarees, salwar kameez, and party wear. Broad stable heel avoids wobbling on uneven ground.",
    highlights: ["Heel: 2-inch Stable Wedge", "Upper: Metallic Embellished Strap", "Comfort: Padded Arch Support"],
  },

  // 13. Ember Runner Blackout (heroSneaker)
  {
    id: "13",
    slug: "ember-runner-pro-blackout",
    name: "Ritik Ember Pro Blackout Performance Sneakers",
    brand: "Ritik Sport",
    category: "Sneakers",
    gender: "Men",
    price: 4999,
    offerPrice: 3299,
    image: heroSneaker,
    sizes: sizesAdult,
    colors: [{ name: "Jet Blackout", hex: "#0a0a0a" }, { name: "Ember Lava", hex: "#e85d3a" }],
    stock: 18,
    rating: 4.9,
    reviews: 430,
    boughtPastMonth: "180+ bought in past month",
    badges: ["Limited", "Hot"],
    description: "Flagship luxury street runner. Knitted seamless upper, adaptive carbon-feel heel stabilizer, and signature glowing ember accents.",
    highlights: ["Sole: High-Tension Energy Return Foam", "Upper: Seamless Breathable Knit", "Insole: Ortholite Antimicrobial"],
  },

  // 14. Flite Ortho Extra Soft
  {
    id: "14",
    slug: "flite-comfort-ortho-chappal",
    name: "Flite Extra-Soft Orthopaedic Acupressure Chappal",
    brand: "Flite",
    category: "Chappals",
    gender: "Unisex",
    price: 449,
    offerPrice: 349,
    image: p5,
    sizes: sizesAdult,
    colors: [{ name: "Navy Blue", hex: "#1e3a8a" }, { name: "Black", hex: "#000000" }],
    stock: 75,
    rating: 4.8,
    reviews: 2800,
    boughtPastMonth: "1.2k+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller"],
    description: "Recommended for heel pain (plantar fasciitis) and knee relief. Acupressure nodes massage foot reflex zones while walking.",
    highlights: ["Doctor Recommended: Ortho Care Sole", "Material: Anti-Fungal PU", "Weight: Featherweight 150g"],
  },

  // 15. Campus North High Tops
  {
    id: "15",
    slug: "campus-north-street-high-tops",
    name: "Campus North Retro High-Top Basketball Sneakers",
    brand: "Campus",
    category: "Sneakers",
    gender: "Men",
    price: 2799,
    offerPrice: 1999,
    image: prod2,
    sizes: sizesAdult,
    colors: [{ name: "White Crimson", hex: "#dc2626" }, { name: "Black Gold", hex: "#111111" }],
    stock: 24,
    rating: 4.7,
    reviews: 640,
    boughtPastMonth: "300+ bought in past month",
    badges: ["New"],
    description: "High-ankle collar provides excellent support and turns heads on the street. Thick rubber cupsole handles basketball court and casual wear.",
    highlights: ["Ankle: Padded High-Cut Collar", "Sole: Cupsole with Herringbone Grip", "Style: 90s Vintage Basketball"],
  },

  // 16. Bata Comfit Ladies
  {
    id: "16",
    slug: "bata-comfit-womens-casual",
    name: "Bata Comfit Ladies' Slip-On Walking Sandals",
    brand: "Bata",
    category: "Sandals",
    gender: "Women",
    price: 1499,
    offerPrice: 1099,
    image: p3,
    sizes: sizesWomen,
    colors: [{ name: "Tan Natural", hex: "#a0522d" }, { name: "Mocha", hex: "#4b3621" }],
    stock: 25,
    rating: 4.8,
    reviews: 980,
    boughtPastMonth: "400+ bought in past month",
    badges: ["Hot"],
    description: "Engineered specifically for women who are on their feet all day — teachers, healthcare staff, and homemakers.",
    highlights: ["Insole: Gel Cushioning Pad", "Strap: Elasticated Easy Slip-On", "Warranty: 6 Months Official Warranty"],
  },

  // 17. Paragon Walkathon Loafers
  {
    id: "17",
    slug: "paragon-walkathon-mens-casual",
    name: "Paragon Walkathon Men's Casual Slip-On Loafers",
    brand: "Paragon",
    category: "Casual",
    gender: "Men",
    price: 1299,
    offerPrice: 949,
    image: p1,
    sizes: sizesAdult,
    colors: [{ name: "Dark Tan", hex: "#5c3317" }, { name: "Black", hex: "#111111" }],
    stock: 38,
    rating: 4.6,
    reviews: 790,
    boughtPastMonth: "350+ bought in past month",
    badges: ["New"],
    description: "Effortless casual loafers without laces. Step in and step out with ease. Great with jeans and kurtas.",
    highlights: ["Closure: Elastic Side Gusset Slip-On", "Sole: Flexible Walkathon Outsole", "Weight: 240 grams"],
  },

  // 18. Relaxo Bahamas Daily Flip-Flops
  {
    id: "18",
    slug: "relaxo-bahamas-printed-flip-flops",
    name: "Relaxo Bahamas Tropical Comfort Flip-Flops",
    brand: "Flite",
    category: "Chappals",
    gender: "Unisex",
    price: 349,
    offerPrice: 249,
    image: p6,
    sizes: sizesAdult,
    colors: [{ name: "Aqua Blue", hex: "#00ffff" }, { name: "Sunset Orange", hex: "#ff4500" }],
    stock: 100,
    rating: 4.7,
    reviews: 5120,
    boughtPastMonth: "3k+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller"],
    description: "The coolest summer slippers. Funky printed footbed, super-soft V-strap, and long-lasting flexible natural rubber.",
    highlights: ["Material: 100% Virgin Natural Rubber", "Strap: Soft No-Chafe Thong", "Cleaning: Wash with soap & water"],
  },

  // 19. Sparx High-Grip Floatters
  {
    id: "19",
    slug: "sparx-trekking-floater-sandals",
    name: "Sparx High-Grip Trekking Floater Sandals",
    brand: "Sparx",
    category: "Sandals",
    gender: "Men",
    price: 1199,
    offerPrice: 899,
    image: prod5,
    sizes: sizesAdult,
    colors: [{ name: "Grey Orange", hex: "#ff7f00" }, { name: "Black Red", hex: "#b22222" }],
    stock: 42,
    rating: 4.8,
    reviews: 1640,
    boughtPastMonth: "800+ bought in past month",
    badges: ["Best Seller"],
    description: "Built for long bike rides, monsoon commutes, and rough tracks. Heavy lugged sole bites into mud and wet surfaces.",
    highlights: ["Fastening: Triple Velcro Straps", "Toe: Open Protective Front", "Water Drainage: Quick-Dry Channels"],
  },

  // 20. Paragon Kids LED Glow Sneakers
  {
    id: "20",
    slug: "paragon-kids-light-sneakers",
    name: "Paragon Kids' Light-Up LED Flash Sneakers",
    brand: "Paragon",
    category: "Kids",
    gender: "Kids",
    price: 899,
    offerPrice: 649,
    image: p4,
    sizes: sizesKids,
    colors: [{ name: "Sky Blue", hex: "#00bfff" }, { name: "Bubblegum Pink", hex: "#ff69b4" }],
    stock: 40,
    rating: 4.9,
    reviews: 890,
    boughtPastMonth: "500+ bought in past month",
    isPaloraChoice: true,
    badges: ["Hot"],
    description: "Every step lights up! Kids adore the flashing colorful LEDs in the heel. Safe, non-toxic, and rechargeable battery built into sole.",
    highlights: ["Feature: Multi-Color LED Lights", "Battery: Over 100,000 steps life", "Closure: Easy Velcro Strap"],
  },

  // 21. Puma Velocity Nitro Runners
  {
    id: "21",
    slug: "puma-velocity-mesh-runners",
    name: "Puma Nitro Cushion Active Running Shoes",
    brand: "Puma",
    category: "Running",
    gender: "Men",
    price: 3999,
    offerPrice: 2899,
    image: prod4,
    sizes: sizesAdult,
    colors: [{ name: "Black Neon", hex: "#39ff14" }, { name: "Navy Silver", hex: "#000080" }],
    stock: 16,
    rating: 4.8,
    reviews: 420,
    boughtPastMonth: "200+ bought in past month",
    badges: ["Limited"],
    description: "High-mileage road running shoes. Features ultra-responsive nitrogen-infused foam midsole for maximum speed and shock absorption.",
    highlights: ["Midsole: Nitro Foam Technology", "Upper: Engineered Engineered Mesh", "Outsole: PumaGrip All-Surface Rubber"],
  },

  // 22. School Pride Kids Uniform Shoes
  {
    id: "22",
    slug: "school-pride-kids-uniform-shoes",
    name: "School Pride Kids' Genuine Black Uniform Shoes",
    brand: "Paragon",
    category: "Kids",
    gender: "Kids",
    price: 599,
    offerPrice: 449,
    image: p1,
    sizes: sizesKids,
    colors: [{ name: "School Black", hex: "#000000" }],
    stock: 65,
    rating: 4.8,
    reviews: 1450,
    boughtPastMonth: "900+ bought in past month",
    isPaloraChoice: true,
    badges: ["Best Seller"],
    description: "Standard school dress code approved. Scuff-resistant upper, tough sole for daily assembly and sports periods.",
    highlights: ["Standard: All Indian Schools Approved", "Closure: Quick Velcro or Lace", "Sole: Non-Marking White/Black"],
  },
];

export const categories = [
  { name: "Formal", count: products.filter(p => p.category === "Formal").length, slug: "formal", image: p1 },
  { name: "Sandals", count: products.filter(p => p.category === "Sandals").length, slug: "sandals", image: p2 },
  { name: "Chappals", count: products.filter(p => p.category === "Chappals").length, slug: "chappals", image: p6 },
  { name: "Sneakers", count: products.filter(p => p.category === "Sneakers").length, slug: "sneakers", image: prod2 },
  { name: "Running", count: products.filter(p => p.category === "Running").length, slug: "running", image: prod4 },
  { name: "Kids", count: products.filter(p => p.category === "Kids").length, slug: "kids", image: p4 },
  { name: "Casual", count: products.filter(p => p.category === "Casual").length, slug: "casual", image: p1 },
];

export const testimonials = [
  { name: "Aarav Patil", role: "Pune (Frequent Buyer)", text: "Bought the Paragon Vertex Chappal — super comfy. Ritik bhai sent it next day! Authentic box packaging.", rating: 5 },
  { name: "Sneha Joshi", role: "Palora, Ward No. 3", text: "The Paragon Solea Sandals are the most comfortable I've owned. Genuine products at honest village prices.", rating: 5 },
  { name: "Rohit Deshmukh", role: "Bhandara Main Road", text: "Got the Paragon Max Formal for office and wedding. Premium feel, perfect fit. Highly recommend.", rating: 5 },
  { name: "Priya Kulkarni", role: "Mohadi Town", text: "Ordered on WhatsApp, zero hassle. My son loves his Paragon Kids light shoes.", rating: 5 },
  { name: "Vinod Meshram", role: "Tumsar", text: "Best footwear shop in our region. Original brands, genuine bills, and polite service.", rating: 5 },
];

export const brands = ["Paragon", "Paragon Solea", "Paragon Vertex", "Bata", "Sparx", "Campus", "Flite", "Puma", "Ritik Heritage"];
