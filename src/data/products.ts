import p1 from "@/assets/paragon-1.png";
import p2 from "@/assets/paragon-2.png";
import p3 from "@/assets/paragon-3.png";
import p4 from "@/assets/paragon-4.png";
import p5 from "@/assets/paragon-5.png";
import p6 from "@/assets/paragon-6.png";
import oldP1 from "@/assets/product-1.jpg";
import oldP2 from "@/assets/product-2.jpg";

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
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  rating: number;
  reviews: number;
  badges?: ("New" | "Hot" | "Limited" | "Best Seller")[];
  description: string;
};

const sizesAdult = ["6", "7", "8", "9", "10", "11"];
const sizesWomen = ["4", "5", "6", "7", "8"];
const sizesKids = ["1", "2", "3", "4", "5"];

export const products: Product[] = [
  {
    id: "1", slug: "paragon-max-mens-formal",
    name: "Paragon Max Men's Formal",
    brand: "Paragon", category: "Formal", gender: "Men",
    price: 1999, offerPrice: 1499, image: p1,
    sizes: sizesAdult,
    colors: [{ name: "Black", hex: "#0d0d0d" }],
    stock: 25, rating: 4.8, reviews: 145, badges: ["Best Seller", "Hot"],
    description: "Premium formal shoes with an elegant finish, ideal for office and events. True Paragon durability.",
  },
  {
    id: "2", slug: "paragon-vertex-mens-sandals",
    name: "Paragon Vertex Men's Sandals",
    brand: "Paragon", category: "Sandals", gender: "Men",
    price: 899, offerPrice: 699, image: p2,
    sizes: sizesAdult,
    colors: [{ name: "Tan", hex: "#a0522d" }, { name: "Black", hex: "#0d0d0d" }],
    stock: 45, rating: 4.7, reviews: 210, badges: ["New"],
    description: "Sturdy, comfortable sandals for everyday wear with high grip soles.",
  },
  {
    id: "3", slug: "paragon-solea-ladies-sandals",
    name: "Paragon Solea Ladies' Sandals",
    brand: "Paragon", category: "Sandals", gender: "Women",
    price: 799, offerPrice: 599, image: p3,
    sizes: sizesWomen,
    colors: [{ name: "Beige", hex: "#f5f5dc" }, { name: "Rose", hex: "#ffc0cb" }],
    stock: 30, rating: 4.9, reviews: 320, badges: ["Best Seller"],
    description: "Elegant, stylish, and supremely comfortable sandals tailored for modern women.",
  },
  {
    id: "4", slug: "paragon-kids-play-shoes",
    name: "Paragon Kids' Play Shoes",
    brand: "Paragon", category: "Kids", gender: "Kids",
    price: 699, offerPrice: 499, image: p4,
    sizes: sizesKids,
    colors: [{ name: "Blue", hex: "#2563eb" }, { name: "Red", hex: "#dc2626" }],
    stock: 50, rating: 4.6, reviews: 85, badges: ["New"],
    description: "Lightweight, easy-to-wear kids shoes built to handle non-stop playtime.",
  },
  {
    id: "5", slug: "paragon-solea-ladies-chappal",
    name: "Paragon Solea Ladies' Chappal",
    brand: "Paragon", category: "Chappals", gender: "Women",
    price: 399, offerPrice: 299, image: p5,
    sizes: sizesWomen,
    colors: [{ name: "Peach", hex: "#ffdab9" }, { name: "Black", hex: "#000000" }],
    stock: 80, rating: 4.8, reviews: 156, badges: ["Hot"],
    description: "Beautiful and comfortable everyday chappals. Step out in style.",
  },
  {
    id: "6", slug: "paragon-vertex-mens-chappal",
    name: "Paragon Vertex Men's Chappal",
    brand: "Paragon", category: "Chappals", gender: "Men",
    price: 499, offerPrice: 349, image: p6,
    sizes: sizesAdult,
    colors: [{ name: "Olive", hex: "#808000" }, { name: "Black", hex: "#0d0d0d" }],
    stock: 65, rating: 4.7, reviews: 412, badges: ["Best Seller"],
    description: "Simple, rugged men's chappals offering maximum comfort for daily use.",
  },
  {
    id: "7", slug: "ember-runner-blackout",
    name: "Ember Runner Blackout",
    brand: "Ritik Sport", category: "Running", gender: "Men",
    price: 4999, offerPrice: 3499, image: oldP1,
    sizes: sizesAdult,
    colors: [{ name: "Jet Black", hex: "#0d0d0d" }, { name: "Ember", hex: "#e85d3a" }],
    stock: 18, rating: 4.8, reviews: 124, badges: ["Hot"],
    description: "Featherweight knit upper, energy-return foam sole and a signature ember outsole. Built for the daily 10K.",
  },
  {
    id: "8", slug: "court-classic-white",
    name: "Court Classic Lo",
    brand: "Ritik Heritage", category: "Sneakers", gender: "Unisex",
    price: 3799, offerPrice: 2999, image: oldP2,
    sizes: sizesAdult,
    colors: [{ name: "Pure White", hex: "#f5f5f5" }, { name: "Ember Lace", hex: "#e85d3a" }],
    stock: 32, rating: 4.7, reviews: 89, badges: ["New"],
    description: "A clean low-top in premium leather with contrast laces. Pairs with everything.",
  },
];

export const categories = [
  { name: "Shoes", count: products.filter(p => p.category === "Formal" || p.category === "Casual").length, slug: "shoes" },
  { name: "Sandals", count: products.filter(p => p.category === "Sandals").length, slug: "sandals" },
  { name: "Chappals", count: products.filter(p => p.category === "Chappals").length, slug: "chappals" },
  { name: "Sneakers", count: products.filter(p => p.category === "Sneakers").length, slug: "sneakers" },
  { name: "Running", count: products.filter(p => p.category === "Running").length, slug: "running" },
  { name: "Kids", count: products.filter(p => p.category === "Kids").length, slug: "kids" },
];

export const testimonials = [
  { name: "Aarav Patil", role: "Pune", text: "Bought the Paragon Vertex Chappal — super comfy. Ritik bhai sent it next day!", rating: 5 },
  { name: "Sneha Joshi", role: "Nashik", text: "The Paragon Solea Sandals are the most comfortable I've owned. Genuine products at honest prices.", rating: 5 },
  { name: "Rohit Deshmukh", role: "Palora", text: "Got the Paragon Max Formal for office. Premium feel, perfect fit. Highly recommend.", rating: 5 },
  { name: "Priya Kulkarni", role: "Mumbai", text: "Ordered on WhatsApp, hassle-free. My son loves his Paragon Kids shoes.", rating: 5 },
];

export const brands = ["Paragon", "Paragon Solea", "Paragon Vertex", "Ritik Footwear", "Flite", "Sparx", "Puma", "Bata"];
