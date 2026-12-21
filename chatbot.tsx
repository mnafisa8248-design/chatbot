import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Heart, ShoppingBag, User, ShieldCheck, ChevronDown, ChevronRight,
  ChevronLeft, Star, X, Plus, Minus, Trash2, Check, Truck, RotateCcw,
  CreditCard, Smartphone, Banknote, MapPin, Edit3, Package, TrendingUp,
  Tag, Sparkles, SlidersHorizontal, ArrowRight, Eye, LogOut, Menu, Clock,
  Award, CheckCircle2, AlertCircle,
  MessageCircle, Send, Settings, Scale, Ruler, Headphones, Server, Code, Copy, RefreshCw, Bot
} from 'lucide-react';

// --- CATEGORIES & SUBCATEGORIES ---
const CATEGORY_TREE = {
  "Women's Fashion": [
    "Kurtis", "Sarees", "Western Wear", "Tops & T-Shirts", "Dresses",
    "Jeans & Trousers", "Leggings", "Nightwear", "Ethnic Wear"
  ],
  "Men's Fashion": [
    "Shirts", "T-Shirts", "Jeans", "Trousers", "Traditional Wear", "Jackets"
  ],
  "Footwear": [
    "Women's Shoes", "Men's Shoes", "Sandals", "Heels", "Sneakers", "Flats"
  ],
  "Beauty & Personal Care": [
    "Skincare", "Makeup", "Haircare", "Perfumes", "Beauty Accessories"
  ],
  "Lifestyle": [
    "Handbags", "Watches", "Sunglasses", "Jewellery", "Fashion Accessories", "Wallets"
  ]
};

const ALL_CATEGORIES = Object.keys(CATEGORY_TREE);
const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLOR_MAP = {
  "Black": "#171717",
  "Ivory": "#F5F0E6",
  "Gold": "#C9A96E",
  "Burgundy": "#6B2232",
  "Navy": "#1E293B",
  "Emerald": "#0F5132",
  "Blush": "#E8B4B8",
  "Tan": "#B5835A",
  "Olive": "#556B2F",
  "White": "#FFFFFF",
  "Beige": "#D8CBB8",
  "Royal Blue": "#1D4ED8"
};

// --- INITIAL CATALOG (24+ Realistic Fashion, Footwear, Beauty & Lifestyle Products) ---
const INITIAL_PRODUCTS = [
  {
    id: "p1", name: "Banarasi Silk Zari Saree", brand: "SAMYUKTHA Heritage",
    category: "Women's Fashion", subcategory: "Sarees",
    originalPrice: 8999, discountedPrice: 5499, rating: 4.8, reviewsCount: 342,
    sizes: ["Free Size"], colors: ["Burgundy", "Gold", "Emerald"],
    stock: 28, tag: "Best Seller", deal: true,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    description: "Handwoven Banarasi silk saree featuring intricate gold zari floral motifs and a rich pallu. Comes with an unstitched matching silk blouse piece."
  },
  {
    id: "p2", name: "Embroidered Chanderi Anarkali Kurti", brand: "Aarohi",
    category: "Women's Fashion", subcategory: "Kurtis",
    originalPrice: 3499, discountedPrice: 2199, rating: 4.6, reviewsCount: 198,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"], colors: ["Ivory", "Blush", "Gold"],
    stock: 42, tag: "New Arrival", deal: false,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    description: "Graceful Chanderi silk-blend kurti adorned with delicate resham embroidery on the yoke and scalloped sleeves. Breathable cotton lining for all-day comfort."
  },
  {
    id: "p3", name: "Sculpted Satin Midi Dress", brand: "Verve Atelier",
    category: "Women's Fashion", subcategory: "Dresses",
    originalPrice: 4999, discountedPrice: 3299, rating: 4.7, reviewsCount: 154,
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Emerald", "Black", "Burgundy"],
    stock: 19, tag: "Trending", deal: true,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    description: "Fluid bias-cut satin midi dress with a flattering cowl neckline and adjustable straps. Designed for cocktail evenings and elevated celebrations."
  },
  {
    id: "p4", name: "Tailored Linen Blazer Set", brand: "Maison Sol",
    category: "Women's Fashion", subcategory: "Western Wear",
    originalPrice: 6499, discountedPrice: 4499, rating: 4.9, reviewsCount: 89,
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Beige", "Ivory", "Black"],
    stock: 15, tag: "Trending", deal: false,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    description: "Crisp European linen double-breasted blazer crafted with horn buttons and relaxed structured shoulders. Pairs effortlessly with denim or tailored trousers."
  },
  {
    id: "p5", name: "Ribbed Organic Cotton Top", brand: "Sama Basics",
    category: "Women's Fashion", subcategory: "Tops & T-Shirts",
    originalPrice: 1299, discountedPrice: 799, rating: 4.5, reviewsCount: 412,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"], colors: ["White", "Black", "Olive"],
    stock: 76, tag: "Best Seller", deal: false,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-soft combed organic cotton ribbed top with a modern square neckline and tailored fit. A timeless wardrobe staple."
  },
  {
    id: "p6", name: "High-Rise Wide Leg Trousers", brand: "Verve Atelier",
    category: "Women's Fashion", subcategory: "Jeans & Trousers",
    originalPrice: 2899, discountedPrice: 1899, rating: 4.6, reviewsCount: 230,
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Beige", "Black", "Navy"],
    stock: 34, tag: "New Arrival", deal: false,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
    description: "Pleated high-rise wide-leg trousers woven from wrinkle-resistant twill with deep side pockets and a crisp drape."
  },
  {
    id: "p7", name: "Pure Mulberry Silk Nightwear Set", brand: "Nocturne Luxe",
    category: "Women's Fashion", subcategory: "Nightwear",
    originalPrice: 3999, discountedPrice: 2699, rating: 4.8, reviewsCount: 112,
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Blush", "Ivory", "Navy"],
    stock: 22, tag: "New Arrival", deal: true,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
    description: "Two-piece satin-silk lounge and sleepwear set featuring delicate contrast piping and relaxed elastic waist trousers."
  },
  {
    id: "p8", name: "Festive Mirror-Work Lehenga Set", brand: "SAMYUKTHA Heritage",
    category: "Women's Fashion", subcategory: "Ethnic Wear",
    originalPrice: 14999, discountedPrice: 9999, rating: 4.9, reviewsCount: 74,
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Burgundy", "Gold", "Royal Blue"],
    stock: 10, tag: "Trending", deal: true,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80",
    description: "Opulent three-piece ethnic ensemble crafted with hand-sewn mirror work, voluminous flared skirt, embroidered choli, and organza dupatta."
  },
  {
    id: "p9", name: "Egyptian Cotton Oxford Shirt", brand: "Arjun & Co.",
    category: "Men's Fashion", subcategory: "Shirts",
    originalPrice: 2999, discountedPrice: 1899, rating: 4.7, reviewsCount: 287,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["White", "Navy", "Olive"],
    stock: 54, tag: "Best Seller", deal: false,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    description: "Signature tailored-fit shirt spun from long-staple Egyptian cotton with mother-of-pearl buttons and a crisp button-down collar."
  },
  {
    id: "p10", name: "Heavyweight Supima Crew Tee", brand: "Sama Basics",
    category: "Men's Fashion", subcategory: "T-Shirts",
    originalPrice: 1499, discountedPrice: 999, rating: 4.6, reviewsCount: 519,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Black", "White", "Beige"],
    stock: 92, tag: "Best Seller", deal: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description: "Structured 220 GSM Supima cotton crew neck t-shirt with reinforced collar ribbing and a relaxed contemporary silhouette."
  },
  {
    id: "p11", name: "Selvedge Slim-Tapered Jeans", brand: "Kora Denim",
    category: "Men's Fashion", subcategory: "Jeans",
    originalPrice: 3999, discountedPrice: 2599, rating: 4.5, reviewsCount: 164,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Navy", "Black"],
    stock: 38, tag: "Trending", deal: false,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    description: "Classic 12oz stretch-selvedge denim finished with antique brass rivets and subtle whiskering for everyday versatility."
  },
  {
    id: "p12", name: "Pleated Wool-Blend Chinos", brand: "Arjun & Co.",
    category: "Men's Fashion", subcategory: "Trousers",
    originalPrice: 3299, discountedPrice: 2199, rating: 4.6, reviewsCount: 121,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Beige", "Olive", "Navy"],
    stock: 29, tag: "New Arrival", deal: false,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    description: "Refined flat-front trousers blending breathable cotton and fine wool for effortless transition from boardroom to dinner."
  },
  {
    id: "p13", name: "Royal Jacquard Kurta Pajama", brand: "SAMYUKTHA Heritage",
    category: "Men's Fashion", subcategory: "Traditional Wear",
    originalPrice: 5499, discountedPrice: 3799, rating: 4.8, reviewsCount: 95,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Ivory", "Gold", "Emerald"],
    stock: 24, tag: "Trending", deal: true,
    image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=800&q=80",
    description: "Regal woven jacquard kurta featuring a mandarin collar, concealed placket, and paired with tailored churidar trousers."
  },
  {
    id: "p14", name: "Suede Utility Bomber Jacket", brand: "Maison Sol",
    category: "Men's Fashion", subcategory: "Jackets",
    originalPrice: 7999, discountedPrice: 5299, rating: 4.9, reviewsCount: 68,
    sizes: ["S", "M", "L", "XL"], colors: ["Tan", "Black", "Olive"],
    stock: 14, tag: "New Arrival", deal: false,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    description: "Supple faux-suede bomber jacket lined with silky satin, matte gunmetal zipper hardware, and internal welt pockets."
  },
  {
    id: "p15", name: "Champagne Strappy Stiletto Heels", brand: "Elan Footwear",
    category: "Footwear", subcategory: "Heels",
    originalPrice: 4499, discountedPrice: 2899, rating: 4.7, reviewsCount: 184,
    sizes: ["S", "M", "L", "XL"], colors: ["Gold", "Black", "Ivory"],
    stock: 27, tag: "Best Seller", deal: true,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    description: "Minimalist metallic strappy sandals set on a cushioned 3-inch sculpted heel for poise and comfort all evening."
  },
  {
    id: "p16", name: "Minimalist Leather Court Sneakers", brand: "Kora Studio",
    category: "Footwear", subcategory: "Sneakers",
    originalPrice: 4999, discountedPrice: 3499, rating: 4.8, reviewsCount: 309,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["White", "Beige", "Black"],
    stock: 46, tag: "Best Seller", deal: false,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    description: "Hand-stitched full-grain leather low-top sneakers with memory foam insoles and vulcanized rubber cupsoles."
  },
  {
    id: "p17", name: "Handcrafted Leather Loafers", brand: "Elan Footwear",
    category: "Footwear", subcategory: "Men's Shoes",
    originalPrice: 5499, discountedPrice: 3699, rating: 4.6, reviewsCount: 142,
    sizes: ["M", "L", "XL", "XXL"], colors: ["Tan", "Black"],
    stock: 21, tag: "New Arrival", deal: false,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    description: "Classic penny loafers hand-burnished from genuine calf leather with a flexible stacked leather sole."
  },
  {
    id: "p18", name: "Embellished Kolhapuri Flats", brand: "Aarohi",
    category: "Footwear", subcategory: "Flats",
    originalPrice: 1999, discountedPrice: 1299, rating: 4.5, reviewsCount: 217,
    sizes: ["S", "M", "L", "XL"], colors: ["Gold", "Tan", "Ivory"],
    stock: 39, tag: "Trending", deal: true,
    image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80",
    description: "Artisanal braided flat sandals featuring subtle metallic accents and padded suede footbeds."
  },
  {
    id: "p19", name: "24K Gold Peptide Radiance Serum", brand: "Aura Botanics",
    category: "Beauty & Personal Care", subcategory: "Skincare",
    originalPrice: 2499, discountedPrice: 1799, rating: 4.9, reviewsCount: 428,
    sizes: ["Free Size"], colors: ["Gold"],
    stock: 60, tag: "Best Seller", deal: false,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    description: "Concentrated brightening serum infused with niacinamide, hyaluronic acid, and botanical peptides for luminous glass skin."
  },
  {
    id: "p20", name: "Velvet Matte Luxury Lipstick Trio", brand: "Maison Velvet",
    category: "Beauty & Personal Care", subcategory: "Makeup",
    originalPrice: 2199, discountedPrice: 1499, rating: 4.7, reviewsCount: 263,
    sizes: ["Free Size"], colors: ["Burgundy", "Blush", "Tan"],
    stock: 48, tag: "Trending", deal: true,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    description: "Weightless, richly pigmented matte lipsticks enriched with jojoba oil and vitamin E for 12-hour comfortable wear."
  },
  {
    id: "p21", name: "Oud & Saffron Eau De Parfum 100ml", brand: "SAMYUKTHA Privé",
    category: "Beauty & Personal Care", subcategory: "Perfumes",
    originalPrice: 4999, discountedPrice: 3499, rating: 4.9, reviewsCount: 196,
    sizes: ["Free Size"], colors: ["Gold", "Black"],
    stock: 31, tag: "Best Seller", deal: false,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    description: "An intoxicating unisex fragrance blending warm Kashmiri saffron, smoked agarwood, ambergris, and delicate rose petals."
  },
  {
    id: "p22", name: "Structured Leather Tote Handbag", brand: "Verve Atelier",
    category: "Lifestyle", subcategory: "Handbags",
    originalPrice: 5999, discountedPrice: 3999, rating: 4.8, reviewsCount: 178,
    sizes: ["Free Size"], colors: ["Tan", "Black", "Ivory"],
    stock: 18, tag: "Trending", deal: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    description: "Spacious structured tote crafted from pebbled vegan leather with brushed gold hardware and a removable zip pouch."
  },
  {
    id: "p23", name: "Chronograph Rose-Gold Watch", brand: "Chrono Luxe",
    category: "Lifestyle", subcategory: "Watches",
    originalPrice: 8999, discountedPrice: 5999, rating: 4.8, reviewsCount: 134,
    sizes: ["Free Size"], colors: ["Gold", "Black", "Ivory"],
    stock: 20, tag: "Best Seller", deal: false,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    description: "Precision Japanese quartz chronograph housed in a brushed stainless steel case with scratch-resistant sapphire glass."
  },
  {
    id: "p24", name: "Acetate Tortoise Polarized Sunglasses", brand: "Solé Eyewear",
    category: "Lifestyle", subcategory: "Sunglasses",
    originalPrice: 2999, discountedPrice: 1999, rating: 4.6, reviewsCount: 112,
    sizes: ["Free Size"], colors: ["Tan", "Black"],
    stock: 35, tag: "New Arrival", deal: false,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    description: "Hand-polished Italian acetate frames fitted with UV400 polarized lenses for effortless glare-free sophistication."
  },
  {
    id: "p25", name: "Kundan Pearl Drop Earrings", brand: "SAMYUKTHA Heritage",
    category: "Lifestyle", subcategory: "Jewellery",
    originalPrice: 2499, discountedPrice: 1599, rating: 4.9, reviewsCount: 245,
    sizes: ["Free Size"], colors: ["Gold", "Ivory"],
    stock: 44, tag: "Trending", deal: true,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    description: "22K gold-plated heritage earrings studded with uncut Kundan stones and freshwater pearl drops. Hypoallergenic finish."
  },
  {
    id: "p26", name: "Full-Grain RFID Bifold Wallet", brand: "Arjun & Co.",
    category: "Lifestyle", subcategory: "Wallets",
    originalPrice: 1999, discountedPrice: 1299, rating: 4.7, reviewsCount: 168,
    sizes: ["Free Size"], colors: ["Black", "Tan"],
    stock: 52, tag: "Best Seller", deal: false,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "Slim, handcrafted leather bifold wallet equipped with RFID-blocking lining, 8 card slots, and dual currency compartments."
  }
];

const INITIAL_COUPONS = [
  { code: "SAMYUKTHA10", type: "percent", value: 10, minOrder: 1000, description: "10% off on orders above ₹1,000", active: true },
  { code: "STYLE20", type: "percent", value: 20, minOrder: 3000, description: "20% off on orders above ₹3,000", active: true },
  { code: "WELCOME500", type: "flat", value: 500, minOrder: 2000, description: "Flat ₹500 off on orders above ₹2,000", active: true },
];

const INITIAL_REVIEWS = {
  "p1": [
    { id: "r1", author: "Ananya Rao", rating: 5, date: "14 Dec 2026", comment: "Absolutely breathtaking weave! The zari sheen looks like an heirloom piece." },
    { id: "r2", author: "Priya Menon", rating: 5, date: "08 Dec 2026", comment: "Wore this for my sister's reception and received endless compliments. Fast delivery too." }
  ],
  "p3": [
    { id: "r3", author: "Kavya Sharma", rating: 5, date: "11 Dec 2026", comment: "The drape is unreal and the emerald shade is even richer in person." }
  ],
  "p19": [
    { id: "r4", author: "Meera Nair", rating: 5, date: "15 Dec 2026", comment: "Visible glow within 10 days. Absorbs instantly with zero stickiness." }
  ]
};

const INITIAL_ADDRESSES = [
  {
    id: "addr1",
    name: "Divya Krishnan",
    phone: "+91 98401 23456",
    line1: "42, Lotus Residency, Avinashi Road",
    city: "Coimbatore",
    state: "Tamil Nadu",
    pincode: "641402",
    type: "Home"
  }
];

const INITIAL_ORDERS = [
  {
    id: "SYM-2026-8421",
    date: "12 Dec 2026",
    customer: "Divya Krishnan",
    items: [
      { productId: "p1", name: "Banarasi Silk Zari Saree", brand: "SAMYUKTHA Heritage", price: 5499, qty: 1, size: "Free Size", color: "Burgundy", image: INITIAL_PRODUCTS[0].image }
    ],
    subtotal: 5499,
    discount: 550,
    shipping: 0,
    total: 4949,
    paymentMethod: "UPI",
    status: "Delivered",
    address: "42, Lotus Residency, Avinashi Road, Coimbatore, Tamil Nadu - 641402"
  },
  {
    id: "SYM-2026-8904",
    date: "18 Dec 2026",
    customer: "Rohan Verma",
    items: [
      { productId: "p16", name: "Minimalist Leather Court Sneakers", brand: "Kora Studio", price: 3499, qty: 1, size: "L", color: "White", image: INITIAL_PRODUCTS[15].image }
    ],
    subtotal: 3499,
    discount: 0,
    shipping: 0,
    total: 3499,
    paymentMethod: "Cash on Delivery",
    status: "Shipped",
    address: "18, Indiranagar 100ft Road, Bengaluru, Karnataka - 560038"
  }
];

const HERO_SLIDES = [
  {
    badge: "WINTER LUXE EDIT 2026",
    title: "Timeless Elegance, Curated For You",
    subtitle: "Discover artisanal sarees, sculpted silhouettes, and modern wardrobe essentials crafted for every occasion.",
    cta: "Explore Collection",
    category: "Women's Fashion",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80"
  },
  {
    badge: "MEN'S SARTORIAL COLLECTION",
    title: "Refined Craftsmanship. Effortless Style.",
    subtitle: "From Egyptian cotton tailoring to festive jacquard kurtas — elevate your everyday presence.",
    cta: "Shop Men's Fashion",
    category: "Men's Fashion",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80"
  },
  {
    badge: "BEAUTY & LIFESTYLE",
    title: "The Finishing Touch of Luxury",
    subtitle: "Signature fragrances, 24K radiance skincare, heritage jewellery, and Italian-crafted accessories.",
    cta: "Shop Lifestyle",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80"
  }
];

const CATEGORY_CARDS = [
  { name: "Women's Fashion", subtitle: "Kurtis, Sarees & Western", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80" },
  { name: "Men's Fashion", subtitle: "Shirts, Tailoring & Ethnic", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80" },
  { name: "Footwear", subtitle: "Heels, Sneakers & Loafers", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80" },
  { name: "Beauty & Personal Care", subtitle: "Skincare, Makeup & Oud", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80" },
  { name: "Lifestyle", subtitle: "Handbags, Watches & Gems", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80" },
];

// Utility helper for INR formatting
const formatINR = (num) => "₹" + Number(num || 0).toLocaleString("en-IN");
const calcDiscountPct = (orig, disc) => Math.max(0, Math.round(((orig - disc) / orig) * 100));

// Safe localStorage loader
function loadStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  // --- PERSISTED STATE ---
  const [products, setProducts] = useState(() => loadStorage("sym_products", INITIAL_PRODUCTS));
  const [cart, setCart] = useState(() => loadStorage("sym_cart", []));
  const [wishlist, setWishlist] = useState(() => loadStorage("sym_wishlist", ["p1", "p22"]));
  const [orders, setOrders] = useState(() => loadStorage("sym_orders", INITIAL_ORDERS));
  const [coupons, setCoupons] = useState(() => loadStorage("sym_coupons", INITIAL_COUPONS));
  const [reviews, setReviews] = useState(() => loadStorage("sym_reviews", INITIAL_REVIEWS));
  const [addresses, setAddresses] = useState(() => loadStorage("sym_addresses", INITIAL_ADDRESSES));
  const [user, setUser] = useState(() => loadStorage("sym_user", null));

  // Persist to localStorage
  useEffect(() => { localStorage.setItem("sym_products", JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem("sym_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("sym_wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("sym_orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("sym_coupons", JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem("sym_reviews", JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem("sym_addresses", JSON.stringify(addresses)); }, [addresses]);
  useEffect(() => { localStorage.setItem("sym_user", JSON.stringify(user)); }, [user]);

  // --- NAVIGATION & UI STATE ---
  const [view, setView] = useState("home"); // home | catalog | account | admin
  const [accountTab, setAccountTab] = useState("profile"); // profile | orders | wishlist | addresses
  const [adminTab, setAdminTab] = useState("overview"); // overview | products | orders | coupons
  const [activeCategoryMenu, setActiveCategoryMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals & Drawers
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // login | signup
  const [orderSuccess, setOrderSuccess] = useState(null);

  // Search & Catalog Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterSubcategory, setFilterSubcategory] = useState("All");
  const [filterPriceMax, setFilterPriceMax] = useState(15000);
  const [filterSize, setFilterSize] = useState("All");
  const [filterColor, setFilterColor] = useState("All");
  const [sortBy, setSortBy] = useState("popularity"); // popularity | price-low | price-high | rating | discount

  // Hero & Deals Timer
  const [heroIndex, setHeroIndex] = useState(0);
  const [countdown, setCountdown] = useState({ hours: 7, minutes: 42, seconds: 19 });

  // Toast Notification
  const [toast, setToast] = useState(null);
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Hero auto-advance
  useEffect(() => {
    const timer = setInterval(() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  // Countdown timer for Today's Deals
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- CART OPERATIONS ---
  const addToCart = (product, size, color, qty = 1) => {
    const chosenSize = size || product.sizes[0] || "Free Size";
    const chosenColor = color || product.colors[0] || "Black";
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.size === chosenSize && i.color === chosenColor
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].qty += qty;
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          brand: product.brand,
          price: product.discountedPrice,
          originalPrice: product.originalPrice,
          image: product.image,
          size: chosenSize,
          color: chosenColor,
          qty
        }
      ];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
    showToast("Item removed from bag", "info");
  };

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart]);

  // --- WISHLIST OPERATIONS ---
  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist", exists ? "info" : "success");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  // --- NAVIGATION HELPERS ---
  const navigateToCategory = (cat, sub = "All") => {
    setFilterCategory(cat);
    setFilterSubcategory(sub);
    setView("catalog");
    setActiveCategoryMenu(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- FILTERED & SORTED PRODUCTS ---
  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
      );
    }
    if (filterCategory !== "All") list = list.filter((p) => p.category === filterCategory);
    if (filterSubcategory !== "All") list = list.filter((p) => p.subcategory === filterSubcategory);
    list = list.filter((p) => p.discountedPrice <= filterPriceMax);
    if (filterSize !== "All") list = list.filter((p) => p.sizes.includes(filterSize));
    if (filterColor !== "All") list = list.filter((p) => p.colors.includes(filterColor));

    switch (sortBy) {
      case "price-low": list.sort((a, b) => a.discountedPrice - b.discountedPrice); break;
      case "price-high": list.sort((a, b) => b.discountedPrice - a.discountedPrice); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "discount":
        list.sort(
          (a, b) =>
            calcDiscountPct(b.originalPrice, b.discountedPrice) -
            calcDiscountPct(a.originalPrice, a.discountedPrice)
        );
        break;
      default: list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }
    return list;
  }, [products, searchQuery, filterCategory, filterSubcategory, filterPriceMax, filterSize, filterColor, sortBy]);

  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, searchQuery]);

  // --- REUSABLE PRODUCT CARD ---
  const ProductCard = ({ product }) => {
    const discPct = calcDiscountPct(product.originalPrice, product.discountedPrice);
    const isWished = wishlist.includes(product.id);
    return (
      <div className="group bg-white rounded-xl overflow-hidden border border-stone-200/80 hover:border-[#C9A96E] hover:shadow-xl transition-all duration-300 flex flex-col">
        <div
          className="relative aspect-[3/4] overflow-hidden bg-stone-100 cursor-pointer"
          onClick={() => setSelectedProduct(product)}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {discPct > 0 && (
              <span className="bg-[#1C1917] text-[#E6CFA3] text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full uppercase">
                {discPct}% OFF
              </span>
            )}
            {product.tag && (
              <span className="bg-white/95 backdrop-blur text-[#1C1917] text-[10px] font-medium tracking-wider px-2.5 py-1 rounded-full shadow-sm uppercase">
                {product.tag}
              </span>
            )}
          </div>
          {/* Wishlist button */}
          <button
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
            aria-label="Toggle wishlist"
          >
            <Heart
              className={`w-4 h-4 ${isWished ? "fill-[#9F1239] text-[#9F1239]" : "text-stone-700"}`}
            />
          </button>
          {/* Hover Quick Actions */}
          <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); addToCart(product); }}
              className="flex-1 bg-[#1C1917]/95 hover:bg-[#1C1917] text-white text-xs font-medium py-2.5 rounded-lg flex items-center justify-center gap-1.5 shadow-lg"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
              className="bg-white/95 hover:bg-white text-[#1C1917] px-3 py-2.5 rounded-lg shadow-lg"
              aria-label="Quick view"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[#9E7B42] uppercase truncate">
              {product.brand}
            </span>
            <span className="flex items-center gap-0.5 text-xs text-stone-600 shrink-0">
              <Star className="w-3 h-3 fill-[#C9A96E] text-[#C9A96E]" />
              {product.rating.toFixed(1)}
              <span className="text-stone-400 text-[10px]">({product.reviewsCount})</span>
            </span>
          </div>
          <h3
            onClick={() => setSelectedProduct(product)}
            className="font-medium text-sm text-[#1C1917] line-clamp-1 cursor-pointer hover:text-[#9E7B42] transition-colors mb-2"
          >
            {product.name}
          </h3>
          <div className="mt-auto flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#1C1917]">
              {formatINR(product.discountedPrice)}
            </span>
            {product.originalPrice > product.discountedPrice && (
              <span className="text-xs text-stone-400 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
          {/* Mobile quick buy */}
          <button
            onClick={() => { addToCart(product); setCartOpen(true); }}
            className="mt-3 sm:hidden w-full bg-[#1C1917] text-white text-xs font-medium py-2 rounded-lg"
          >
            Buy Now
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] font-sans flex flex-col">
      {/* --- ANNOUNCEMENT BAR --- */}
      <div className="bg-[#1C1917] text-[#E6CFA3] text-[11px] tracking-wider text-center py-2 px-4">
        Complimentary Express Shipping on orders above ₹1,999 &nbsp;|&nbsp; Use code{" "}
        <span className="font-semibold text-white">SAMYUKTHA10</span> for 10% OFF
      </div>

      {/* --- HEADER --- */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Toggle + Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              className="lg:hidden p-2 -ml-2 text-stone-700"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              onClick={() => { setView("home"); setSearchQuery(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="text-left group"
            >
              <div className="text-2xl sm:text-3xl font-serif tracking-[0.22em] font-semibold text-[#1C1917] leading-none">
                SAMYUKTHA
              </div>
              <div className="text-[10px] tracking-[0.28em] text-[#9E7B42] uppercase mt-1 font-medium">
                Style Your Life.
              </div>
            </button>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-xl relative">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onKeyDown={(e) => { if (e.key === "Enter") { setView("catalog"); setSearchFocused(false); } }}
                placeholder="Search sarees, kurtis, sneakers, perfumes, watches..."
                className="w-full pl-11 pr-10 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-full text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {/* Instant Suggestions Dropdown */}
            {searchFocused && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-stone-200 overflow-hidden z-50">
                {searchSuggestions.length > 0 ? (
                  <div className="divide-y divide-stone-100">
                    {searchSuggestions.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => { setSelectedProduct(item); setSearchFocused(false); }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-[#FAF8F5] text-left transition-colors"
                      >
                        <img src={item.image} alt="" className="w-10 h-12 object-cover rounded" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-[#1C1917] truncate">{item.name}</div>
                          <div className="text-xs text-stone-500">{item.brand} · {item.subcategory}</div>
                        </div>
                        <div className="text-sm font-semibold text-[#1C1917]">{formatINR(item.discountedPrice)}</div>
                      </button>
                    ))}
                    <button
                      onClick={() => { setView("catalog"); setSearchFocused(false); }}
                      className="w-full py-2.5 text-xs font-semibold text-[#9E7B42] hover:bg-stone-50 tracking-wider uppercase"
                    >
                      View all results for "{searchQuery}" →
                    </button>
                  </div>
                ) : (
                  <div className="p-4 text-sm text-stone-500 text-center">No matching products found.</div>
                )}
              </div>
            )}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={() => setView(view === "admin" ? "home" : "admin")}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-colors border ${
                view === "admin"
                  ? "bg-[#1C1917] text-[#E6CFA3] border-[#1C1917]"
                  : "border-stone-300 text-stone-700 hover:border-[#C9A96E] hover:text-[#1C1917]"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal
            </button>

            <button
              onClick={() => {
                if (user) { setView("account"); setAccountTab("profile"); }
                else { setAuthMode("login"); setAuthOpen(true); }
              }}
              className="p-2 sm:px-3 sm:py-2 rounded-full hover:bg-stone-100 flex items-center gap-1.5 text-xs font-medium text-stone-800"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
              <span className="hidden lg:inline">{user ? user.name.split(" ")[0] : "Login"}</span>
            </button>

            <button
              onClick={() => { setView("account"); setAccountTab("wishlist"); }}
              className="relative p-2 rounded-full hover:bg-stone-100 text-stone-800"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#9F1239] text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full hover:bg-stone-100 text-stone-800"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#C9A96E] text-[#1C1917] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category Mega-Menu Bar (Desktop) */}
        <nav
          className="hidden lg:block border-t border-stone-100 bg-white relative"
          onMouseLeave={() => setActiveCategoryMenu(null)}
        >
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-center gap-8 h-11">
            <button
              onClick={() => navigateToCategory("All", "All")}
              className={`text-xs font-medium tracking-wider uppercase hover:text-[#9E7B42] transition-colors ${
                view === "catalog" && filterCategory === "All" ? "text-[#9E7B42]" : "text-stone-700"
              }`}
            >
              All Collections
            </button>
            {ALL_CATEGORIES.map((cat) => (
              <div
                key={cat}
                onMouseEnter={() => setActiveCategoryMenu(cat)}
                className="h-full flex items-center"
              >
                <button
                  onClick={() => navigateToCategory(cat, "All")}
                  className={`flex items-center gap-1 text-xs font-medium tracking-wider uppercase hover:text-[#9E7B42] transition-colors ${
                    activeCategoryMenu === cat || (view === "catalog" && filterCategory === cat)
                      ? "text-[#9E7B42]"
                      : "text-stone-700"
                  }`}
                >
                  {cat}
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          {/* Mega Menu Dropdown */}
          {activeCategoryMenu && (
            <div className="absolute left-0 right-0 bg-white border-b border-stone-200 shadow-xl py-6 z-40">
              <div className="max-w-5xl mx-auto px-8 flex items-start justify-between gap-8">
                <div className="flex-1">
                  <div className="text-xs font-semibold tracking-[0.2em] text-[#9E7B42] uppercase mb-4">
                    Shop {activeCategoryMenu}
                  </div>
                  <div className="grid grid-cols-3 gap-x-8 gap-y-3">
                    {CATEGORY_TREE[activeCategoryMenu].map((sub) => (
                      <button
                        key={sub}
                        onClick={() => navigateToCategory(activeCategoryMenu, sub)}
                        className="text-sm text-stone-700 hover:text-[#1C1917] hover:translate-x-1 transition-all text-left flex items-center gap-1.5"
                      >
                        <ChevronRight className="w-3 h-3 text-[#C9A96E]" />
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="w-56 shrink-0 rounded-xl overflow-hidden relative aspect-[4/3] bg-stone-100">
                  <img
                    src={CATEGORY_CARDS.find((c) => c.name === activeCategoryMenu)?.image}
                    alt={activeCategoryMenu}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                    <button
                      onClick={() => navigateToCategory(activeCategoryMenu, "All")}
                      className="text-white text-xs font-medium flex items-center gap-1"
                    >
                      Explore All <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") setView("catalog"); }}
              placeholder="Search SAMYUKTHA..."
              className="w-full pl-10 pr-4 py-2 bg-[#FAF8F5] border border-stone-300 rounded-full text-sm focus:outline-none focus:border-[#C9A96E]"
            />
          </div>
        </div>
      </header>

      {/* --- MOBILE NAVIGATION DRAWER --- */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-200">
              <div>
                <div className="font-serif tracking-[0.2em] text-xl font-semibold">SAMYUKTHA</div>
                <div className="text-[10px] tracking-[0.2em] text-[#9E7B42] uppercase">Style Your Life.</div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-5">
              <button
                onClick={() => { setView("admin"); setMobileMenuOpen(false); }}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1C1917] text-[#E6CFA3] text-sm font-medium"
              >
                <ShieldCheck className="w-4 h-4" /> Admin Portal
              </button>
              {ALL_CATEGORIES.map((cat) => (
                <div key={cat}>
                  <button
                    onClick={() => navigateToCategory(cat, "All")}
                    className="font-semibold text-sm text-[#1C1917] mb-2 block"
                  >
                    {cat}
                  </button>
                  <div className="pl-3 flex flex-wrap gap-1.5">
                    {CATEGORY_TREE[cat].map((sub) => (
                      <button
                        key={sub}
                        onClick={() => navigateToCategory(cat, sub)}
                        className="text-xs px-2.5 py-1 rounded-full bg-stone-100 text-stone-700"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1">
        {/* ================= HOME VIEW ================= */}
        {view === "home" && (
          <div>
            {/* Hero Carousel */}
            <section className="relative h-[500px] sm:h-[580px] overflow-hidden bg-[#1C1917]">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    idx === heroIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover object-center opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/50 to-transparent" />
                  <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-10 flex flex-col justify-center">
                    <span className="inline-flex items-center gap-2 text-[#E6CFA3] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                      <Sparkles className="w-3.5 h-3.5" /> {slide.badge}
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white max-w-2xl leading-[1.12] mb-5">
                      {slide.title}
                    </h1>
                    <p className="text-stone-200 text-sm sm:text-base max-w-xl mb-8 leading-relaxed">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => navigateToCategory(slide.category, "All")}
                        className="px-7 py-3.5 bg-[#C9A96E] hover:bg-[#B89352] text-[#1C1917] font-semibold text-sm rounded-full flex items-center gap-2 transition-all shadow-lg"
                      >
                        {slide.cta} <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => navigateToCategory("All", "All")}
                        className="px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur text-white border border-white/30 font-medium text-sm rounded-full transition-all"
                      >
                        View All Collections
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {/* Dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {HERO_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setHeroIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === heroIndex ? "w-8 bg-[#C9A96E]" : "w-2 bg-white/50"
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </section>

            {/* Value Propositions */}
            <section className="bg-white border-b border-stone-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Truck, title: "Free Express Delivery", desc: "On orders above ₹1,999" },
                  { icon: RotateCcw, title: "14-Day Easy Returns", desc: "Hassle-free doorstep pickup" },
                  { icon: Award, title: "100% Authentic Luxury", desc: "Curated designer labels" },
                  { icon: CreditCard, title: "Secure Payments", desc: "UPI, Cards & Cash on Delivery" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#C9A96E]/30 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#9E7B42]" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-[#1C1917]">{item.title}</div>
                      <div className="text-[11px] text-stone-500">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Shop by Category */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9E7B42] uppercase">Curated Departments</span>
                  <h2 className="font-serif text-3xl text-[#1C1917] mt-1">Shop by Category</h2>
                </div>
                <button
                  onClick={() => navigateToCategory("All", "All")}
                  className="text-xs font-semibold text-[#9E7B42] hover:text-[#1C1917] flex items-center gap-1 uppercase tracking-wider"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {CATEGORY_CARDS.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => navigateToCategory(cat.name, "All")}
                    className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-stone-200 text-left shadow-sm hover:shadow-xl transition-all"
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="font-serif text-lg text-white leading-tight">{cat.name}</div>
                      <div className="text-[11px] text-[#E6CFA3] mt-1">{cat.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Today's Fashion Deals */}
            <section className="bg-[#1C1917] text-white py-14">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#E6CFA3] uppercase">
                      <Clock className="w-3.5 h-3.5" /> Limited Time Offers
                    </span>
                    <h2 className="font-serif text-3xl text-white mt-1">Today's Fashion Deals</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-stone-400 mr-1 uppercase tracking-wider">Ends in:</span>
                    {[countdown.hours, countdown.minutes, countdown.seconds].map((val, i) => (
                      <React.Fragment key={i}>
                        <span className="bg-[#292524] border border-[#C9A96E]/40 text-[#E6CFA3] font-mono font-bold text-sm px-2.5 py-1.5 rounded-lg min-w-[40px] text-center">
                          {String(val).padStart(2, "0")}
                        </span>
                        {i < 2 && <span className="text-[#C9A96E] font-bold">:</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {products.filter((p) => p.deal).slice(0, 4).map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </section>

            {/* New Arrivals */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9E7B42] uppercase">Fresh Off The Atelier</span>
                  <h2 className="font-serif text-3xl text-[#1C1917] mt-1">New Arrivals</h2>
                </div>
                <button
                  onClick={() => navigateToCategory("All", "All")}
                  className="text-xs font-semibold text-[#9E7B42] hover:text-[#1C1917] flex items-center gap-1 uppercase tracking-wider"
                >
                  Shop All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {products.filter((p) => p.tag === "New Arrival").slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>

            {/* Trending Collections */}
            <section className="bg-white py-14 border-y border-stone-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9E7B42] uppercase">Most Coveted</span>
                    <h2 className="font-serif text-3xl text-[#1C1917] mt-1">Trending Collections</h2>
                  </div>
                  <button
                    onClick={() => { setSortBy("popularity"); navigateToCategory("All", "All"); }}
                    className="text-xs font-semibold text-[#9E7B42] hover:text-[#1C1917] flex items-center gap-1 uppercase tracking-wider"
                  >
                    Explore <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {products.filter((p) => p.tag === "Trending").slice(0, 4).map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </section>

            {/* Best Sellers */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9E7B42] uppercase">Customer Favorites</span>
                  <h2 className="font-serif text-3xl text-[#1C1917] mt-1">Best Sellers</h2>
                </div>
                <button
                  onClick={() => { setSortBy("rating"); navigateToCategory("All", "All"); }}
                  className="text-xs font-semibold text-[#9E7B42] hover:text-[#1C1917] flex items-center gap-1 uppercase tracking-wider"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {products.filter((p) => p.tag === "Best Seller").slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>

            {/* Recommended For You */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
              <div className="rounded-3xl bg-gradient-to-br from-[#F3ECE0] to-[#FAF8F5] border border-[#C9A96E]/30 p-6 sm:p-10">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9E7B42] uppercase">Picked Just For You</span>
                    <h2 className="font-serif text-3xl text-[#1C1917] mt-1">Recommended For You</h2>
                  </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {products.slice(18, 22).map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= CATALOG VIEW ================= */}
        {view === "catalog" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb & Sort */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 mb-6">
              <div>
                <div className="text-xs text-stone-500 flex items-center gap-1.5 mb-1">
                  <button onClick={() => setView("home")} className="hover:text-[#9E7B42]">Home</button>
                  <ChevronRight className="w-3 h-3" />
                  <span>{filterCategory}</span>
                  {filterSubcategory !== "All" && (
                    <>
                      <ChevronRight className="w-3 h-3" />
                      <span className="text-[#1C1917] font-medium">{filterSubcategory}</span>
                    </>
                  )}
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
                  {filterSubcategory !== "All" ? filterSubcategory : filterCategory === "All" ? "All Collections" : filterCategory}
                  <span className="text-sm font-sans font-normal text-stone-500 ml-3">
                    ({filteredProducts.length} items)
                  </span>
                </h1>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-xs text-stone-500 hidden sm:inline">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-stone-300 rounded-lg px-3 py-2 text-xs font-medium text-stone-800 focus:outline-none focus:border-[#C9A96E]"
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="discount">Highest Discount</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="w-full lg:w-64 shrink-0 space-y-6 bg-white p-5 rounded-2xl border border-stone-200 h-fit">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
                    <SlidersHorizontal className="w-4 h-4 text-[#9E7B42]" /> Filters
                  </span>
                  <button
                    onClick={() => {
                      setFilterCategory("All");
                      setFilterSubcategory("All");
                      setFilterPriceMax(15000);
                      setFilterSize("All");
                      setFilterColor("All");
                      setSearchQuery("");
                    }}
                    className="text-xs text-[#9E7B42] hover:underline"
                  >
                    Reset All
                  </button>
                </div>

                {/* Category Filter */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">Category</div>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => { setFilterCategory("All"); setFilterSubcategory("All"); }}
                      className={`block w-full text-left text-sm px-2.5 py-1.5 rounded-lg ${
                        filterCategory === "All" ? "bg-[#1C1917] text-[#E6CFA3] font-medium" : "text-stone-700 hover:bg-stone-100"
                      }`}
                    >
                      All Categories
                    </button>
                    {ALL_CATEGORIES.map((cat) => (
                      <div key={cat}>
                        <button
                          onClick={() => { setFilterCategory(cat); setFilterSubcategory("All"); }}
                          className={`block w-full text-left text-sm px-2.5 py-1.5 rounded-lg ${
                            filterCategory === cat ? "bg-[#1C1917] text-[#E6CFA3] font-medium" : "text-stone-700 hover:bg-stone-100"
                          }`}
                        >
                          {cat}
                        </button>
                        {filterCategory === cat && (
                          <div className="pl-3 mt-1 space-y-1 border-l border-stone-200 ml-2">
                            {CATEGORY_TREE[cat].map((sub) => (
                              <button
                                key={sub}
                                onClick={() => setFilterSubcategory(sub)}
                                className={`block w-full text-left text-xs py-1 ${
                                  filterSubcategory === sub ? "text-[#9E7B42] font-semibold" : "text-stone-500 hover:text-[#1C1917]"
                                }`}
                              >
                                {sub}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                    <span>Max Price</span>
                    <span className="text-[#1C1917]">{formatINR(filterPriceMax)}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="15000"
                    step="500"
                    value={filterPriceMax}
                    onChange={(e) => setFilterPriceMax(Number(e.target.value))}
                    className="w-full accent-[#C9A96E]"
                  />
                  <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                    <span>₹500</span><span>₹15,000</span>
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">Size</div>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", ...ALL_SIZES].map((s) => (
                      <button
                        key={s}
                        onClick={() => setFilterSize(s)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                          filterSize === s
                            ? "bg-[#1C1917] text-white border-[#1C1917]"
                            : "bg-white text-stone-700 border-stone-300 hover:border-[#C9A96E]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Filter */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">Colour</div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setFilterColor("All")}
                      className={`px-2 py-0.5 rounded-full text-[11px] border ${
                        filterColor === "All" ? "border-[#1C1917] font-semibold" : "border-stone-300 text-stone-600"
                      }`}
                    >
                      All
                    </button>
                    {Object.entries(COLOR_MAP).map(([name, hex]) => (
                      <button
                        key={name}
                        onClick={() => setFilterColor(filterColor === name ? "All" : name)}
                        title={name}
                        className={`w-6 h-6 rounded-full border-2 transition-transform ${
                          filterColor === name ? "border-[#C9A96E] scale-110 ring-2 ring-[#C9A96E]/30" : "border-stone-300"
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </aside>

              {/* Product Grid */}
              <div className="flex-1">
                {filteredProducts.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-stone-200 p-16 text-center">
                    <Search className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                    <h3 className="font-serif text-xl text-[#1C1917] mb-1">No products found</h3>
                    <p className="text-sm text-stone-500 mb-4">Try adjusting your filters or search query.</p>
                    <button
                      onClick={() => {
                        setFilterCategory("All");
                        setFilterSubcategory("All");
                        setFilterPriceMax(15000);
                        setFilterSize("All");
                        setFilterColor("All");
                        setSearchQuery("");
                      }}
                      className="px-6 py-2.5 bg-[#1C1917] text-white text-xs font-medium rounded-full"
                    >
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                    {filteredProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= USER ACCOUNT VIEW ================= */}
        {view === "account" && (
          <AccountView
            user={user}
            setUser={setUser}
            accountTab={accountTab}
            setAccountTab={setAccountTab}
            orders={orders}
            setOrders={setOrders}
            wishlist={wishlist}
            products={products}
            addresses={addresses}
            setAddresses={setAddresses}
            ProductCard={ProductCard}
            openAuth={() => { setAuthMode("login"); setAuthOpen(true); }}
            showToast={showToast}
          />
        )}

        {/* ================= ADMIN DASHBOARD VIEW ================= */}
        {view === "admin" && (
          <AdminDashboard
            adminTab={adminTab}
            setAdminTab={setAdminTab}
            products={products}
            setProducts={setProducts}
            orders={orders}
            setOrders={setOrders}
            coupons={coupons}
            setCoupons={setCoupons}
            showToast={showToast}
          />
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-[#1C1917] text-stone-300 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="font-serif text-2xl tracking-[0.22em] text-white font-semibold">SAMYUKTHA</div>
            <div className="text-[10px] tracking-[0.25em] text-[#C9A96E] uppercase mt-1 mb-4">Style Your Life.</div>
            <p className="text-xs text-stone-400 leading-relaxed">
              A luxury-modern destination for curated Indian heritage wear, contemporary western fashion, footwear, beauty, and timeless lifestyle accessories.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white mb-4">Shop</div>
            <ul className="space-y-2 text-xs text-stone-400">
              {ALL_CATEGORIES.map((c) => (
                <li key={c}>
                  <button onClick={() => navigateToCategory(c, "All")} className="hover:text-[#E6CFA3] transition-colors">
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white mb-4">Customer Care</div>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><button onClick={() => { setView("account"); setAccountTab("orders"); }} className="hover:text-[#E6CFA3]">Track Your Order</button></li>
              <li><button onClick={() => { setView("account"); setAccountTab("orders"); }} className="hover:text-[#E6CFA3]">Returns & Refunds</button></li>
              <li><button onClick={() => { setView("account"); setAccountTab("wishlist"); }} className="hover:text-[#E6CFA3]">My Wishlist</button></li>
              <li><button onClick={() => setView("admin")} className="hover:text-[#E6CFA3]">Admin Dashboard</button></li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white mb-4">Exclusive Offers</div>
            <p className="text-xs text-stone-400 mb-3">
              Use active sample codes at checkout:
            </p>
            <div className="space-y-1.5 text-xs">
              <div className="bg-[#292524] border border-[#C9A96E]/30 px-3 py-1.5 rounded text-[#E6CFA3] font-mono">SAMYUKTHA10 — 10% OFF</div>
              <div className="bg-[#292524] border border-[#C9A96E]/30 px-3 py-1.5 rounded text-[#E6CFA3] font-mono">STYLE20 — 20% OFF</div>
              <div className="bg-[#292524] border border-[#C9A96E]/30 px-3 py-1.5 rounded text-[#E6CFA3] font-mono">WELCOME500 — ₹500 OFF</div>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 py-5 text-center text-[11px] text-stone-500">
          © 2026 SAMYUKTHA Fashion & Lifestyle Pvt. Ltd. All rights reserved.
        </div>
      </footer>

      {/* --- PRODUCT DETAIL MODAL --- */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          allProducts={products}
          reviews={reviews[selectedProduct.id] || []}
          onAddReview={(rev) => {
            setReviews((prev) => ({
              ...prev,
              [selectedProduct.id]: [rev, ...(prev[selectedProduct.id] || [])]
            }));
            showToast("Thank you for your review!");
          }}
          isWished={wishlist.includes(selectedProduct.id)}
          onToggleWishlist={() => toggleWishlist(selectedProduct.id)}
          onAddToCart={(size, color, qty) => addToCart(selectedProduct, size, color, qty)}
          onBuyNow={(size, color, qty) => {
            addToCart(selectedProduct, size, color, qty);
            setSelectedProduct(null);
            setCheckoutOpen(true);
          }}
          onSelectRelated={(p) => setSelectedProduct(p)}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* --- CART DRAWER --- */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
            <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#9E7B42]" />
                <h2 className="font-serif text-xl text-[#1C1917]">Your Bag ({cartCount})</h2>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-stone-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-stone-300 mb-3" />
                  <h3 className="font-serif text-lg text-[#1C1917]">Your bag is empty</h3>
                  <p className="text-sm text-stone-500 mt-1 mb-6">Discover timeless pieces to elevate your wardrobe.</p>
                  <button
                    onClick={() => { setCartOpen(false); navigateToCategory("All", "All"); }}
                    className="px-6 py-2.5 bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold rounded-full uppercase tracking-wider"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 pb-4 border-b border-stone-100">
                    <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg bg-stone-100 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-semibold text-[#9E7B42] uppercase tracking-wider">{item.brand}</div>
                      <h4 className="text-sm font-medium text-[#1C1917] truncate">{item.name}</h4>
                      <div className="text-xs text-stone-500 mt-0.5">Size: {item.size} · {item.color}</div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-stone-300 rounded-lg">
                          <button onClick={() => updateCartQty(idx, -1)} className="p-1.5 hover:bg-stone-100"><Minus className="w-3 h-3" /></button>
                          <span className="px-3 text-xs font-semibold">{item.qty}</span>
                          <button onClick={() => updateCartQty(idx, 1)} className="p-1.5 hover:bg-stone-100"><Plus className="w-3 h-3" /></button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-[#1C1917]">{formatINR(item.price * item.qty)}</span>
                          <button onClick={() => removeFromCart(idx)} className="text-stone-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-stone-200 bg-[#FAF8F5] space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Subtotal</span>
                  <span className="font-semibold text-[#1C1917]">{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Shipping</span>
                  <span>{cartSubtotal >= 1999 ? "FREE" : formatINR(99)}</span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
                  className="w-full py-3.5 bg-[#1C1917] hover:bg-black text-[#E6CFA3] font-semibold text-sm rounded-full flex items-center justify-center gap-2 transition-colors shadow-lg"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- CHECKOUT MODAL --- */}
      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          subtotal={cartSubtotal}
          coupons={coupons}
          addresses={addresses}
          setAddresses={setAddresses}
          user={user}
          onClose={() => setCheckoutOpen(false)}
          onPlaceOrder={(order) => {
            setOrders((prev) => [order, ...prev]);
            setCart([]);
            setCheckoutOpen(false);
            setOrderSuccess(order);
            showToast("Order placed successfully!");
          }}
        />
      )}

      {/* --- ORDER CONFIRMATION MODAL --- */}
      {orderSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="font-serif text-2xl text-[#1C1917] mb-1">Order Confirmed!</h2>
            <p className="text-sm text-stone-500 mb-5">
              Thank you for shopping with SAMYUKTHA. Your order <span className="font-semibold text-[#1C1917]">{orderSuccess.id}</span> has been placed.
            </p>
            <div className="bg-[#FAF8F5] rounded-xl p-4 text-left text-xs space-y-2 mb-6 border border-stone-200">
              <div className="flex justify-between"><span className="text-stone-500">Total Paid</span><span className="font-semibold">{formatINR(orderSuccess.total)}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">Payment Mode</span><span className="font-semibold">{orderSuccess.paymentMethod}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">Estimated Delivery</span><span className="font-semibold">3–5 Business Days</span></div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { setOrderSuccess(null); setView("account"); setAccountTab("orders"); }}
                className="flex-1 py-2.5 bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold rounded-full"
              >
                View My Orders
              </button>
              <button
                onClick={() => { setOrderSuccess(null); setView("home"); }}
                className="flex-1 py-2.5 border border-stone-300 text-stone-700 text-xs font-semibold rounded-full"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- AUTH MODAL --- */}
      {authOpen && (
        <AuthModal
          mode={authMode}
          setMode={setAuthMode}
          onClose={() => setAuthOpen(false)}
          onAuth={(u) => {
            setUser(u);
            setAuthOpen(false);
            showToast(`Welcome, ${u.name}!`);
          }}
        />
      )}

      {/* --- TOAST NOTIFICATION --- */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#1C1917] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-medium border border-[#C9A96E]/40 animate-bounce">
          {toast.type === "info" ? (
            <AlertCircle className="w-4 h-4 text-[#E6CFA3]" />
          ) : (
            <Check className="w-4 h-4 text-[#E6CFA3]" />
          )}
          {toast.message}
        </div>
      )}

      {/* --- SAMY AI FLOATING SHOPPING ASSISTANT --- */}
      <SamyAIChatbot
        products={products}
        cart={cart}
        wishlist={wishlist}
        orders={orders}
        setOrders={setOrders}
        user={user}
        openAuth={() => { setAuthMode("login"); setAuthOpen(true); }}
        onAddToCart={(product) => addToCart(product)}
        onToggleWishlist={(productId) => toggleWishlist(productId)}
        onViewProduct={(product) => setSelectedProduct(product)}
        showToast={showToast}
      />
    </div>
  );
}

// =========================================================================
// PRODUCT DETAIL MODAL COMPONENT
// =========================================================================
function ProductDetailModal({
  product, allProducts, reviews, onAddReview, isWished, onToggleWishlist,
  onAddToCart, onBuyNow, onSelectRelated, onClose
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Free Size");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "Black");
  const [qty, setQty] = useState(1);
  const [revName, setRevName] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState("");

  useEffect(() => {
    setSelectedSize(product.sizes[0] || "Free Size");
    setSelectedColor(product.colors[0] || "Black");
    setQty(1);
  }, [product]);

  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const discPct = calcDiscountPct(product.originalPrice, product.discountedPrice);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-2xl relative">
        <button
          onClick={onClose}
          className="sticky top-4 float-right mr-4 mt-4 z-10 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-stone-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8 clear-both -mt-9">
          {/* Image */}
          <div className="rounded-xl overflow-hidden bg-stone-100 aspect-[3/4] relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            {discPct > 0 && (
              <span className="absolute top-4 left-4 bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold px-3 py-1 rounded-full">
                {discPct}% OFF
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#9E7B42] uppercase mb-1">
              {product.brand}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-semibold px-2 py-0.5 rounded">
                {product.rating.toFixed(1)} <Star className="w-3 h-3 fill-emerald-600" />
              </span>
              <span className="text-xs text-stone-500">{product.reviewsCount + reviews.length} Ratings & Reviews</span>
            </div>

            <div className="flex items-baseline gap-3 pb-4 border-b border-stone-200 mb-5">
              <span className="text-2xl font-bold text-[#1C1917]">{formatINR(product.discountedPrice)}</span>
              {product.originalPrice > product.discountedPrice && (
                <>
                  <span className="text-sm text-stone-400 line-through">{formatINR(product.originalPrice)}</span>
                  <span className="text-xs font-semibold text-emerald-700">Save {formatINR(product.originalPrice - product.discountedPrice)}</span>
                </>
              )}
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-6">{product.description}</p>

            {/* Size Selector */}
            <div className="mb-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                Select Size: <span className="text-[#9E7B42]">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[44px] px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                      selectedSize === s
                        ? "bg-[#1C1917] text-[#E6CFA3] border-[#1C1917]"
                        : "border-stone-300 text-stone-700 hover:border-[#C9A96E]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mb-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                Colour: <span className="text-[#9E7B42]">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    title={c}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === c ? "border-[#C9A96E] scale-110 ring-2 ring-[#C9A96E]/30" : "border-stone-300"
                    }`}
                    style={{ backgroundColor: COLOR_MAP[c] || "#444" }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity & CTAs */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-stone-300 rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2.5 hover:bg-stone-100 rounded-l-full"><Minus className="w-3.5 h-3.5" /></button>
                <span className="px-3 text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-3 py-2.5 hover:bg-stone-100 rounded-r-full"><Plus className="w-3.5 h-3.5" /></button>
              </div>
              <button
                onClick={onToggleWishlist}
                className="p-3 rounded-full border border-stone-300 hover:border-[#9F1239]"
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWished ? "fill-[#9F1239] text-[#9F1239]" : "text-stone-700"}`} />
              </button>
              <button
                onClick={() => onAddToCart(selectedSize, selectedColor, qty)}
                className="flex-1 py-3 bg-[#1C1917] hover:bg-black text-white text-sm font-semibold rounded-full flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>
            </div>
            <button
              onClick={() => onBuyNow(selectedSize, selectedColor, qty)}
              className="w-full py-3.5 bg-[#C9A96E] hover:bg-[#B89352] text-[#1C1917] font-semibold text-sm rounded-full shadow"
            >
              Buy Now — {formatINR(product.discountedPrice * qty)}
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="px-6 sm:px-8 py-8 border-t border-stone-200 bg-[#FAF8F5]">
          <h3 className="font-serif text-xl text-[#1C1917] mb-5">Customer Reviews</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              {reviews.length === 0 ? (
                <p className="text-sm text-stone-500">Be the first to review this piece!</p>
              ) : (
                reviews.map((r) => (
                  <div key={r.id} className="bg-white p-4 rounded-xl border border-stone-200">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-[#1C1917]">{r.author}</span>
                      <span className="text-[11px] text-stone-400">{r.date}</span>
                    </div>
                    <div className="flex gap-0.5 mb-2">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className={`w-3.5 h-3.5 ${n <= r.rating ? "fill-[#C9A96E] text-[#C9A96E]" : "text-stone-300"}`} />
                      ))}
                    </div>
                    <p className="text-xs text-stone-600">{r.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!revText.trim()) return;
                onAddReview({
                  id: "r-" + Date.now(),
                  author: revName.trim() || "Verified Shopper",
                  rating: revRating,
                  date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
                  comment: revText.trim()
                });
                setRevName("");
                setRevText("");
                setRevRating(5);
              }}
              className="bg-white p-5 rounded-xl border border-stone-200 space-y-3"
            >
              <div className="text-sm font-semibold text-[#1C1917]">Write a Review</div>
              <input
                type="text"
                placeholder="Your Name"
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
              />
              <div className="flex items-center gap-1">
                <span className="text-xs text-stone-500 mr-2">Rating:</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setRevRating(n)}>
                    <Star className={`w-4 h-4 ${n <= revRating ? "fill-[#C9A96E] text-[#C9A96E]" : "text-stone-300"}`} />
                  </button>
                ))}
              </div>
              <textarea
                rows="3"
                placeholder="Share your experience with quality, fit, and styling..."
                value={revText}
                onChange={(e) => setRevText(e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                required
              />
              <button type="submit" className="px-5 py-2 bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold rounded-full">
                Submit Review
              </button>
            </form>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="px-6 sm:px-8 py-8 border-t border-stone-200">
            <h3 className="font-serif text-xl text-[#1C1917] mb-5">You May Also Like</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onSelectRelated(p)}
                  className="text-left group border border-stone-200 rounded-xl overflow-hidden hover:border-[#C9A96E] transition-all"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-stone-100">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="p-3">
                    <div className="text-[10px] text-[#9E7B42] uppercase font-semibold">{p.brand}</div>
                    <div className="text-xs font-medium text-[#1C1917] truncate">{p.name}</div>
                    <div className="text-xs font-semibold mt-1">{formatINR(p.discountedPrice)}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// CHECKOUT MODAL COMPONENT
// =========================================================================
function CheckoutModal({ cart, subtotal, coupons, addresses, setAddresses, user, onClose, onPlaceOrder }) {
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [selectedAddrId, setSelectedAddrId] = useState(addresses[0]?.id || "");
  const [addingAddr, setAddingAddr] = useState(addresses.length === 0);
  const [newAddr, setNewAddr] = useState({ name: user?.name || "", phone: "", line1: "", city: "", state: "", pincode: "", type: "Home" });
  const [paymentMethod, setPaymentMethod] = useState("UPI"); // UPI | COD
  const [upiId, setUpiId] = useState("samyuktha@okaxis");

  const shipping = subtotal >= 1999 ? 0 : 99;
  const discount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === "percent") return Math.round((subtotal * appliedCoupon.value) / 100);
    return appliedCoupon.value;
  }, [appliedCoupon, subtotal]);
  const total = Math.max(0, subtotal - discount + shipping);

  const applyCoupon = () => {
    setCouponError("");
    const code = couponInput.trim().toUpperCase();
    const found = coupons.find((c) => c.code === code && c.active);
    if (!found) {
      setCouponError("Invalid or expired coupon code.");
      return;
    }
    if (subtotal < found.minOrder) {
      setCouponError(`Minimum order of ${formatINR(found.minOrder)} required.`);
      return;
    }
    setAppliedCoupon(found);
  };

  const handlePlaceOrder = () => {
    let addr = addresses.find((a) => a.id === selectedAddrId);
    if (addingAddr) {
      if (!newAddr.name || !newAddr.line1 || !newAddr.city || !newAddr.pincode) return;
      addr = { ...newAddr, id: "addr-" + Date.now() };
      setAddresses((prev) => [...prev, addr]);
    }
    if (!addr) return;
    const order = {
      id: "SYM-2026-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      customer: user?.name || addr.name,
      items: cart,
      subtotal,
      discount,
      shipping,
      total,
      paymentMethod: paymentMethod === "UPI" ? `UPI (${upiId || "Verified"})` : "Cash on Delivery",
      status: "Processing",
      address: `${addr.line1}, ${addr.city}, ${addr.state} - ${addr.pincode}`
    };
    onPlaceOrder(order);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl">
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <h2 className="font-serif text-2xl text-[#1C1917]">Checkout</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full"><X className="w-5 h-5" /></button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 p-6">
          {/* Left: Address & Payment */}
          <div className="md:col-span-3 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold flex items-center gap-2"><MapPin className="w-4 h-4 text-[#9E7B42]" /> Delivery Address</h3>
                <button
                  onClick={() => setAddingAddr(!addingAddr)}
                  className="text-xs font-semibold text-[#9E7B42] hover:underline"
                >
                  {addingAddr ? "Select Saved Address" : "+ Add New Address"}
                </button>
              </div>
              {!addingAddr ? (
                <div className="space-y-2.5">
                  {addresses.map((a) => (
                    <label
                      key={a.id}
                      className={`block p-3.5 rounded-xl border cursor-pointer transition-all ${
                        selectedAddrId === a.id ? "border-[#C9A96E] bg-[#FAF8F5]" : "border-stone-200"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          checked={selectedAddrId === a.id}
                          onChange={() => setSelectedAddrId(a.id)}
                          className="mt-1 accent-[#1C1917]"
                        />
                        <div className="text-xs">
                          <div className="font-semibold text-[#1C1917]">{a.name} <span className="ml-1.5 px-1.5 py-0.5 bg-stone-200 rounded text-[10px]">{a.type}</span></div>
                          <div className="text-stone-600 mt-0.5">{a.line1}, {a.city}, {a.state} - {a.pincode}</div>
                          <div className="text-stone-500 mt-0.5">{a.phone}</div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 bg-[#FAF8F5] p-4 rounded-xl border border-stone-200">
                  <input placeholder="Full Name" value={newAddr.name} onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
                  <input placeholder="Phone Number" value={newAddr.phone} onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
                  <input placeholder="Street Address" value={newAddr.line1} onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })} className="col-span-2 px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
                  <input placeholder="City" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
                  <input placeholder="State" value={newAddr.state} onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
                  <input placeholder="Pincode" value={newAddr.pincode} onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
                  <select value={newAddr.type} onChange={(e) => setNewAddr({ ...newAddr, type: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white">
                    <option>Home</option><option>Work</option>
                  </select>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-semibold flex items-center gap-2 mb-3"><CreditCard className="w-4 h-4 text-[#9E7B42]" /> Payment Method</h3>
              <div className="space-y-2.5">
                <label className={`block p-3.5 rounded-xl border cursor-pointer ${paymentMethod === "UPI" ? "border-[#C9A96E] bg-[#FAF8F5]" : "border-stone-200"}`}>
                  <div className="flex items-center gap-2.5">
                    <input type="radio" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} className="accent-[#1C1917]" />
                    <Smartphone className="w-4 h-4 text-stone-700" />
                    <span className="text-xs font-semibold">UPI Payment (GPay / PhonePe / Paytm)</span>
                  </div>
                  {paymentMethod === "UPI" && (
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="Enter UPI ID (e.g. name@okaxis)"
                      className="mt-2.5 w-full px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white"
                    />
                  )}
                </label>
                <label className={`block p-3.5 rounded-xl border cursor-pointer ${paymentMethod === "COD" ? "border-[#C9A96E] bg-[#FAF8F5]" : "border-stone-200"}`}>
                  <div className="flex items-center gap-2.5">
                    <input type="radio" checked={paymentMethod === "COD"} onChange={() => setPaymentMethod("COD")} className="accent-[#1C1917]" />
                    <Banknote className="w-4 h-4 text-stone-700" />
                    <span className="text-xs font-semibold">Cash on Delivery (COD)</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Order Summary & Coupons */}
          <div className="md:col-span-2 bg-[#FAF8F5] rounded-2xl p-5 border border-stone-200 space-y-4 h-fit">
            <h3 className="text-sm font-semibold text-[#1C1917]">Order Summary ({cart.length} items)</h3>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs">
                  <img src={item.image} alt="" className="w-9 h-11 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <div className="truncate font-medium">{item.name}</div>
                    <div className="text-stone-500">Qty: {item.qty} · {item.size}</div>
                  </div>
                  <div className="font-semibold">{formatINR(item.price * item.qty)}</div>
                </div>
              ))}
            </div>

            {/* Coupon Input */}
            <div className="pt-3 border-t border-stone-200">
              <div className="flex gap-2">
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code (e.g. STYLE20)"
                  className="flex-1 px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white uppercase"
                />
                <button
                  onClick={applyCoupon}
                  className="px-4 py-2 bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold rounded-lg"
                >
                  Apply
                </button>
              </div>
              {couponError && <div className="text-[11px] text-red-600 mt-1">{couponError}</div>}
              {appliedCoupon && (
                <div className="text-[11px] text-emerald-700 mt-1 flex items-center justify-between">
                  <span>Applied: <b>{appliedCoupon.code}</b></span>
                  <button onClick={() => setAppliedCoupon(null)} className="underline">Remove</button>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-stone-200 space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-stone-600">Subtotal</span><span>{formatINR(subtotal)}</span></div>
              <div className="flex justify-between text-emerald-700"><span>Discount</span><span>-{formatINR(discount)}</span></div>
              <div className="flex justify-between"><span className="text-stone-600">Shipping</span><span>{shipping === 0 ? "FREE" : formatINR(shipping)}</span></div>
              <div className="flex justify-between text-base font-bold text-[#1C1917] pt-2 border-t border-stone-300">
                <span>Total</span><span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full py-3.5 bg-[#C9A96E] hover:bg-[#B89352] text-[#1C1917] font-bold text-sm rounded-full shadow-lg"
            >
              Place Order · {formatINR(total)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// AUTH MODAL COMPONENT
// =========================================================================
function AuthModal({ mode, setMode, onClose, onAuth }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-stone-100 rounded-full"><X className="w-5 h-5" /></button>
        <div className="text-center mb-6">
          <div className="font-serif text-2xl tracking-[0.2em] text-[#1C1917]">SAMYUKTHA</div>
          <div className="text-[10px] tracking-[0.22em] text-[#9E7B42] uppercase mt-1">
            {mode === "login" ? "Welcome Back" : "Create Your Account"}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onAuth({
              name: mode === "signup" && name ? name : "Divya Krishnan",
              email: email || "divya.krishnan@samyuktha.in",
              memberSince: "2026"
            });
          }}
          className="space-y-4"
        >
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-stone-300 rounded-lg text-sm"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 border border-stone-300 rounded-lg text-sm"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 border border-stone-300 rounded-lg text-sm"
            required
          />
          <button type="submit" className="w-full py-3 bg-[#1C1917] text-[#E6CFA3] font-semibold text-sm rounded-full">
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <button
          onClick={() => onAuth({ name: "Divya Krishnan", email: "divya.krishnan@samyuktha.in", memberSince: "2026" })}
          className="w-full mt-3 py-2.5 border border-[#C9A96E] text-[#9E7B42] font-semibold text-xs rounded-full hover:bg-[#FAF8F5]"
        >
          Continue with Demo Account
        </button>

        <div className="text-center text-xs text-stone-500 mt-5">
          {mode === "login" ? "New to SAMYUKTHA? " : "Already have an account? "}
          <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="text-[#9E7B42] font-semibold underline">
            {mode === "login" ? "Sign Up" : "Log In"}
          </button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// USER ACCOUNT VIEW
// =========================================================================
function AccountView({ user, setUser, accountTab, setAccountTab, orders, setOrders, wishlist, products, addresses, setAddresses, ProductCard, openAuth, showToast }) {
  const wishedProducts = products.filter((p) => wishlist.includes(p.id));

  const requestReturn = (orderId) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: "Return Requested" } : o)));
    showToast("Return & refund request submitted!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 shrink-0 bg-white rounded-2xl border border-stone-200 p-5 h-fit space-y-2">
          <div className="pb-4 mb-2 border-b border-stone-200">
            <div className="font-serif text-xl text-[#1C1917]">{user ? user.name : "Guest Shopper"}</div>
            <div className="text-xs text-stone-500">{user ? user.email : "Sign in to sync your profile"}</div>
          </div>
          {[
            { id: "profile", label: "My Profile", icon: User },
            { id: "orders", label: "My Orders", icon: Package },
            { id: "wishlist", label: `Wishlist (${wishedProducts.length})`, icon: Heart },
            { id: "addresses", label: "Saved Addresses", icon: MapPin }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setAccountTab(tab.id)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                accountTab === tab.id ? "bg-[#1C1917] text-[#E6CFA3]" : "text-stone-700 hover:bg-stone-100"
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
          {user ? (
            <button
              onClick={() => { setUser(null); showToast("Signed out", "info"); }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 mt-2"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          ) : (
            <button
              onClick={openAuth}
              className="w-full py-2.5 bg-[#C9A96E] text-[#1C1917] rounded-xl text-sm font-semibold mt-2"
            >
              Login / Sign Up
            </button>
          )}
        </aside>

        {/* Tab Content */}
        <div className="flex-1">
          {accountTab === "profile" && (
            <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8">
              <h2 className="font-serif text-2xl mb-6">My Profile</h2>
              {user ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl">
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200">
                    <div className="text-[11px] text-stone-500 uppercase">Full Name</div>
                    <div className="font-semibold mt-1">{user.name}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200">
                    <div className="text-[11px] text-stone-500 uppercase">Email Address</div>
                    <div className="font-semibold mt-1">{user.email}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200">
                    <div className="text-[11px] text-stone-500 uppercase">Member Tier</div>
                    <div className="font-semibold text-[#9E7B42] mt-1">SAMYUKTHA Privé Gold</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200">
                    <div className="text-[11px] text-stone-500 uppercase">Total Orders</div>
                    <div className="font-semibold mt-1">{orders.length}</div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-stone-500 mb-4">Log in to manage your profile, track orders, and save addresses.</p>
                  <button onClick={openAuth} className="px-6 py-2.5 bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold rounded-full">
                    Sign In / Create Account
                  </button>
                </div>
              )}
            </div>
          )}

          {accountTab === "orders" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl mb-2">My Orders</h2>
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                    <div>
                      <div className="text-sm font-bold text-[#1C1917]">{order.id}</div>
                      <div className="text-xs text-stone-500">Placed on {order.date} · {order.paymentMethod}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        order.status === "Delivered" ? "bg-emerald-50 text-emerald-700"
                        : order.status === "Return Requested" ? "bg-amber-50 text-amber-700"
                        : "bg-blue-50 text-blue-700"
                      }`}>
                        {order.status}
                      </span>
                      <span className="text-sm font-bold">{formatINR(order.total)}</span>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-xs">
                        <img src={item.image} alt="" className="w-12 h-14 object-cover rounded" />
                        <div className="flex-1">
                          <div className="font-semibold text-[#1C1917]">{item.name}</div>
                          <div className="text-stone-500">{item.brand} · Size {item.size} · Qty {item.qty}</div>
                        </div>
                        <div className="font-semibold">{formatINR(item.price * item.qty)}</div>
                      </div>
                    ))}
                  </div>
                  {order.status === "Delivered" && (
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => requestReturn(order.id)}
                        className="px-4 py-1.5 border border-stone-300 hover:border-[#9F1239] hover:text-[#9F1239] text-xs font-medium rounded-full transition-colors"
                      >
                        Request Return / Refund
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {accountTab === "wishlist" && (
            <div>
              <h2 className="font-serif text-2xl mb-4">My Wishlist ({wishedProducts.length})</h2>
              {wishedProducts.length === 0 ? (
                <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-sm text-stone-500">
                  Your wishlist is empty. Tap the heart icon on any piece you love!
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {wishedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              )}
            </div>
          )}

          {accountTab === "addresses" && (
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <h2 className="font-serif text-2xl">Saved Addresses</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((a) => (
                  <div key={a.id} className="p-4 rounded-xl border border-stone-200 bg-[#FAF8F5] relative">
                    <button
                      onClick={() => setAddresses((prev) => prev.filter((x) => x.id !== a.id))}
                      className="absolute top-3 right-3 text-stone-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="text-sm font-semibold">{a.name} <span className="ml-1 text-[10px] bg-stone-200 px-1.5 py-0.5 rounded">{a.type}</span></div>
                    <div className="text-xs text-stone-600 mt-1">{a.line1}, {a.city}, {a.state} - {a.pincode}</div>
                    <div className="text-xs text-stone-500 mt-1">{a.phone}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// ADMIN DASHBOARD VIEW
// =========================================================================
function AdminDashboard({ adminTab, setAdminTab, products, setProducts, orders, setOrders, coupons, setCoupons, showToast }) {
  const totalRevenue = useMemo(() => orders.reduce((s, o) => s + o.total, 0), [orders]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formProd, setFormProd] = useState({
    name: "", brand: "", category: "Women's Fashion", subcategory: "Kurtis",
    originalPrice: 2999, discountedPrice: 1999, stock: 25,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    description: ""
  });
  const [newCoupon, setNewCoupon] = useState({ code: "", type: "percent", value: 15, minOrder: 1500, description: "" });

  const saveProduct = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? { ...p, ...formProd, originalPrice: Number(formProd.originalPrice), discountedPrice: Number(formProd.discountedPrice), stock: Number(formProd.stock) } : p)));
      showToast("Product updated!");
    } else {
      const created = {
        ...formProd,
        id: "p-" + Date.now(),
        originalPrice: Number(formProd.originalPrice),
        discountedPrice: Number(formProd.discountedPrice),
        stock: Number(formProd.stock),
        rating: 4.8,
        reviewsCount: 1,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Ivory", "Gold"],
        tag: "New Arrival",
        deal: false
      };
      setProducts((prev) => [created, ...prev]);
      showToast("New product added to catalog!");
    }
    setEditingProduct(null);
    setShowAddForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9E7B42] uppercase">SAMYUKTHA Portal</span>
          <h1 className="font-serif text-3xl text-[#1C1917]">Admin Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "overview", label: "Overview" },
            { id: "products", label: "Products" },
            { id: "orders", label: "Orders" },
            { id: "coupons", label: "Coupons" },
            { id: "backend", label: "SAMY AI Backend" }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setAdminTab(t.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                adminTab === t.id ? "bg-[#1C1917] text-[#E6CFA3]" : "bg-white border border-stone-300 text-stone-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* OVERVIEW */}
      {adminTab === "overview" && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Revenue", value: formatINR(totalRevenue), icon: TrendingUp, accent: "text-emerald-700 bg-emerald-50" },
              { label: "Total Orders", value: orders.length, icon: Package, accent: "text-blue-700 bg-blue-50" },
              { label: "Active Products", value: products.length, icon: ShoppingBag, accent: "text-[#9E7B42] bg-[#FAF8F5]" },
              { label: "Active Coupons", value: coupons.filter((c) => c.active).length, icon: Tag, accent: "text-purple-700 bg-purple-50" }
            ].map((kpi, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-stone-200 flex items-center justify-between">
                <div>
                  <div className="text-xs text-stone-500">{kpi.label}</div>
                  <div className="text-2xl font-bold text-[#1C1917] mt-1">{kpi.value}</div>
                </div>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${kpi.accent}`}>
                  <kpi.icon className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>

          {/* Visual Sales Chart */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <h3 className="font-serif text-lg mb-6">Monthly Revenue Overview (₹)</h3>
            <div className="flex items-end justify-between gap-3 h-48 px-2">
              {[
                { m: "Jul", v: 42 }, { m: "Aug", v: 58 }, { m: "Sep", v: 51 },
                { m: "Oct", v: 78 }, { m: "Nov", v: 92 }, { m: "Dec", v: 100 }
              ].map((bar) => (
                <div key={bar.m} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full max-w-[56px] bg-gradient-to-t from-[#1C1917] to-[#C9A96E] rounded-t-lg transition-all duration-500"
                    style={{ height: `${bar.v * 1.6}px` }}
                  />
                  <span className="text-xs font-medium text-stone-500">{bar.m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS */}
      {adminTab === "products" && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
          <div className="p-5 border-b border-stone-200 flex items-center justify-between">
            <h3 className="font-serif text-xl">Product Catalog ({products.length})</h3>
            <button
              onClick={() => {
                setEditingProduct(null);
                setFormProd({
                  name: "", brand: "", category: "Women's Fashion", subcategory: "Kurtis",
                  originalPrice: 2999, discountedPrice: 1999, stock: 25,
                  image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
                  description: ""
                });
                setShowAddForm(true);
              }}
              className="px-4 py-2 bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold rounded-full flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>

          {showAddForm && (
            <form onSubmit={saveProduct} className="p-5 bg-[#FAF8F5] border-b border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Product Name" value={formProd.name} onChange={(e) => setFormProd({ ...formProd, name: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
              <input required placeholder="Brand Name" value={formProd.brand} onChange={(e) => setFormProd({ ...formProd, brand: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
              <select value={formProd.category} onChange={(e) => setFormProd({ ...formProd, category: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white">
                {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <input type="number" required placeholder="Original Price" value={formProd.originalPrice} onChange={(e) => setFormProd({ ...formProd, originalPrice: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
              <input type="number" required placeholder="Discounted Price" value={formProd.discountedPrice} onChange={(e) => setFormProd({ ...formProd, discountedPrice: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
              <input type="number" required placeholder="Stock" value={formProd.stock} onChange={(e) => setFormProd({ ...formProd, stock: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
              <input required placeholder="Image URL" value={formProd.image} onChange={(e) => setFormProd({ ...formProd, image: e.target.value })} className="sm:col-span-2 px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white" />
              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-[#C9A96E] text-[#1C1917] font-semibold text-xs rounded-lg py-2">
                  {editingProduct ? "Update" : "Save"}
                </button>
                <button type="button" onClick={() => setShowAddForm(false)} className="px-3 border border-stone-300 rounded-lg text-xs bg-white">Cancel</button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50">
                    <td className="p-4 flex items-center gap-3">
                      <img src={p.image} alt="" className="w-10 h-12 object-cover rounded" />
                      <div>
                        <div className="font-semibold text-[#1C1917]">{p.name}</div>
                        <div className="text-stone-500">{p.brand}</div>
                      </div>
                    </td>
                    <td className="p-4 text-stone-600">{p.category}</td>
                    <td className="p-4 font-semibold">{formatINR(p.discountedPrice)}</td>
                    <td className="p-4">{p.stock}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => { setEditingProduct(p); setFormProd(p); setShowAddForm(true); }}
                        className="p-1.5 text-stone-600 hover:text-[#9E7B42]"
                      >
                        <Edit3 className="w-4 h-4 inline" />
                      </button>
                      <button
                        onClick={() => { setProducts((prev) => prev.filter((x) => x.id !== p.id)); showToast("Product deleted", "info"); }}
                        className="p-1.5 text-stone-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ORDERS */}
      {adminTab === "orders" && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="p-4 font-bold">{o.id}</td>
                  <td className="p-4">{o.customer}</td>
                  <td className="p-4 text-stone-500">{o.date}</td>
                  <td className="p-4 font-semibold">{formatINR(o.total)}</td>
                  <td className="p-4">
                    <select
                      value={o.status}
                      onChange={(e) => {
                        setOrders((prev) => prev.map((x) => (x.id === o.id ? { ...x, status: e.target.value } : x)));
                        showToast(`Order ${o.id} updated to ${e.target.value}`);
                      }}
                      className="px-2.5 py-1 border border-stone-300 rounded-lg text-xs bg-white font-medium"
                    >
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Return Requested</option>
                      <option>Refunded</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* COUPONS */}
      {adminTab === "coupons" && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newCoupon.code) return;
              setCoupons((prev) => [...prev, { ...newCoupon, code: newCoupon.code.toUpperCase(), value: Number(newCoupon.value), minOrder: Number(newCoupon.minOrder), active: true }]);
              setNewCoupon({ code: "", type: "percent", value: 15, minOrder: 1500, description: "" });
              showToast("Coupon created!");
            }}
            className="bg-white p-5 rounded-2xl border border-stone-200 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <input required placeholder="CODE (e.g. FEST15)" value={newCoupon.code} onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs uppercase" />
            <select value={newCoupon.type} onChange={(e) => setNewCoupon({ ...newCoupon, type: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs">
              <option value="percent">Percentage (%)</option>
              <option value="flat">Flat (₹)</option>
            </select>
            <input type="number" required placeholder="Value" value={newCoupon.value} onChange={(e) => setNewCoupon({ ...newCoupon, value: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs" />
            <input type="number" required placeholder="Min Order ₹" value={newCoupon.minOrder} onChange={(e) => setNewCoupon({ ...newCoupon, minOrder: e.target.value })} className="px-3 py-2 border border-stone-300 rounded-lg text-xs" />
            <button type="submit" className="bg-[#1C1917] text-[#E6CFA3] text-xs font-semibold rounded-lg py-2">Add Coupon</button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {coupons.map((c) => (
              <div key={c.code} className="bg-white p-5 rounded-2xl border border-stone-200 flex items-center justify-between">
                <div>
                  <div className="font-mono font-bold text-[#1C1917]">{c.code}</div>
                  <div className="text-xs text-stone-500 mt-1">
                    {c.type === "percent" ? `${c.value}% OFF` : `Flat ₹${c.value} OFF`} · Min {formatINR(c.minOrder)}
                  </div>
                </div>
                <button
                  onClick={() => setCoupons((prev) => prev.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)))}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold ${c.active ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-500"}`}
                >
                  {c.active ? "Active" : "Paused"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SAMY AI BACKEND ARCHITECTURE */}
      {adminTab === "backend" && (
        <div className="space-y-6">
          <div className="bg-[#0F0F11] text-white rounded-2xl p-6 border border-pink-500/30">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#EC4899] to-[#DB2777] flex items-center justify-center">
                <Server className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-serif text-xl">SAMY AI — Backend Architecture Reference</h3>
                <p className="text-xs text-pink-300">Express.js + MongoDB Mongoose + Gemini API Integration Blueprint</p>
              </div>
            </div>
            <p className="text-xs text-stone-300 mt-3 leading-relaxed">
              In production, connect SAMY AI securely through your Node.js/Express backend so the Gemini API key is never exposed to clients and all queries read directly from your live MongoDB collections.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <h4 className="text-sm font-bold text-[#0F0F11] flex items-center gap-2 mb-3">
                <Code className="w-4 h-4 text-[#DB2777]" /> Express.js API Endpoints
              </h4>
              <div className="space-y-2 text-xs font-mono">
                {[
                  { method: "POST", path: "/api/chat", desc: "Send prompt to Gemini + search MongoDB catalog" },
                  { method: "GET", path: "/api/chat/history", desc: "Fetch authenticated user chat history" },
                  { method: "DELETE", path: "/api/chat/history", desc: "Clear user chat history" },
                  { method: "GET", path: "/api/chat/recommendations", desc: "Personalized product picks from prefs" },
                  { method: "GET", path: "/api/chat/preferences", desc: "Retrieve saved size, colour & budget" },
                  { method: "PUT", path: "/api/chat/preferences", desc: "Update user preferences with consent" }
                ].map((r) => (
                  <div key={r.path + r.method} className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-start gap-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                      r.method === "POST" ? "bg-pink-100 text-[#DB2777]" :
                      r.method === "DELETE" ? "bg-red-100 text-red-700" :
                      r.method === "PUT" ? "bg-amber-100 text-amber-700" :
                      "bg-emerald-100 text-emerald-700"
                    }`}>{r.method}</span>
                    <div>
                      <div className="font-semibold text-[#0F0F11]">{r.path}</div>
                      <div className="font-sans text-[11px] text-stone-500 mt-0.5">{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4">
              <h4 className="text-sm font-bold text-[#0F0F11] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#DB2777]" /> Environment Variables (.env)
              </h4>
              <pre className="bg-[#0F0F11] text-pink-200 p-4 rounded-xl text-[11px] overflow-x-auto leading-relaxed">
{`PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/samyuktha
JWT_SECRET=your_super_secure_jwt_secret
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_ORIGIN=http://localhost:5173
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=30`}
              </pre>
              <div className="text-xs text-stone-600 space-y-1.5">
                <div className="font-semibold text-[#0F0F11]">Mongoose Schemas Required:</div>
                <ul className="list-disc pl-4 space-y-1 text-[11px]">
                  <li><b>ChatMessage</b>: userId, role (user/assistant), text, products[], createdAt</li>
                  <li><b>UserPreference</b>: userId, consent, preferredCategory, preferredColors[], size, budgetMax, favoriteBrands[]</li>
                  <li><b>Order</b> (existing): verify <code>order.userId === req.user.id</code> before returning status</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// SAMY AI — INTEGRATED PERSONALIZED SHOPPING CHATBOT
// =========================================================================
const SAMY_WELCOME_MESSAGE = {
  id: "samy-welcome",
  role: "assistant",
  text: "Hey! Welcome to SAMYUKTHA! ✨\nI’m SAMY AI, your personal shopping assistant.\nWhat are you looking for today?",
  timestamp: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
  products: [],
  comparison: null,
  sizeChart: false
};

const SAMY_QUICK_ACTIONS = [
  "Find Products",
  "Suggest an Outfit",
  "Shop Under ₹999",
  "Track My Order",
  "Compare Products",
  "Return & Refund",
  "Beauty Recommendations",
  "Talk to Support"
];

const DEFAULT_PREFS = {
  consent: true,
  preferredCategory: "Women's Fashion",
  preferredColors: ["Black", "Gold"],
  size: "M",
  budgetMax: 3000,
  favoriteBrands: ["SAMYUKTHA Heritage", "Verve Atelier"]
};

function SamyAIChatbot({
  products, cart, wishlist, orders, setOrders, user, openAuth,
  onAddToCart, onToggleWishlist, onViewProduct, showToast
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState(() =>
    loadStorage("sym_samy_chat_history", [SAMY_WELCOME_MESSAGE])
  );
  const [prefs, setPrefs] = useState(() =>
    loadStorage("sym_samy_preferences", DEFAULT_PREFS)
  );

  const chatEndRef = React.useRef(null);

  useEffect(() => {
    localStorage.setItem("sym_samy_chat_history", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("sym_samy_preferences", JSON.stringify(prefs));
  }, [prefs]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 80);
    }
  }, [messages, isTyping, isOpen]);

  const nowTime = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  // Grounded Smart Local Intent Engine (English, Indian English & Tanglish)
  const buildLocalResponse = (query) => {
    const q = query.toLowerCase();

    // Extract budget if mentioned (e.g., "under 500", "under ₹1000", "below 1500")
    const budgetMatch = q.match(/(?:under|below|less than|<=|within|kulla)\s*₹?\s*(\d{2,6})/i);
    const budget = budgetMatch ? Number(budgetMatch[1]) : null;

    // Color extraction
    const matchedColors = Object.keys(COLOR_MAP).filter((c) => q.includes(c.toLowerCase()));

    // 1. Order Tracking & Status (English + Tanglish)
    if (q.includes("track") || q.includes("order") || q.includes("enga iruku") || q.includes("status") || q.includes("delivery")) {
      if (!user) {
        return {
          text: "To check your order status securely, please sign in to your SAMYUKTHA account first. 🔒",
          requireAuth: true
        };
      }
      if (orders.length === 0) {
        return { text: `Hi ${user.name.split(" ")[0]}! You don't have any orders yet. Want me to suggest something stylish? ✨` };
      }
      const orderLines = orders.slice(0, 3).map(
        (o) => `• ${o.id} — ${o.status} (${formatINR(o.total)}) · Placed ${o.date}`
      ).join("\n");
      return {
        text: `Here are your recent SAMYUKTHA orders, ${user.name.split(" ")[0]}:\n${orderLines}\n\nNeed to cancel or request a return? Just tell me the order ID!`,
        orderActions: orders.slice(0, 2)
      };
    }

    // 2. Return & Refund
    if (q.includes("return") || q.includes("refund") || q.includes("cancel") || q.includes("exchange")) {
      if (!user) {
        return {
          text: "Our 14-day easy return policy lets you return or exchange eligible items with doorstep pickup. Please log in to manage a specific order! 🔒",
          requireAuth: true
        };
      }
      return {
        text: "Our return & refund policy covers 14-day doorstep pickup. Refunds process within 5–7 business days after inspection. Tap an order below to request a return or cancel:",
        orderActions: orders.filter((o) => o.status !== "Refunded").slice(0, 2)
      };
    }

    // 3. Wishlist Assistant
    if (q.includes("wishlist") || q.includes("saved") || q.includes("favourite") || q.includes("favorite")) {
      const wishedItems = products.filter((p) => wishlist.includes(p.id));
      if (wishedItems.length === 0) {
        return {
          text: "Your wishlist is currently empty! 💖 Here are a few trending pieces you might love:",
          products: products.filter((p) => p.tag === "Trending").slice(0, 3)
        };
      }
      return {
        text: `You have ${wishedItems.length} item${wishedItems.length > 1 ? "s" : ""} saved in your wishlist! 💖`,
        products: wishedItems.slice(0, 4)
      };
    }

    // 4. Size Assistant
    if (q.includes("size") || q.includes("chart") || q.includes("measurement") || q.includes("fit")) {
      return {
        text: `Here's the SAMYUKTHA standard clothing size guide! ${prefs.consent ? `Based on your saved preference, your usual size is **${prefs.size}**.` : ""}\n\nShare your bust/chest, waist, or hip measurements in inches and I'll help pick the closest fit. *(Note: Fit varies by fabric & silhouette—we never guarantee a 100% exact fit.)*`,
        sizeChart: true
      };
    }

    // 5. Product Comparison
    if (q.includes("compare") || q.includes("difference") || q.includes(" vs ")) {
      let compareList = products.filter((p) =>
        p.name.toLowerCase().split(" ").some((w) => w.length > 4 && q.includes(w))
      );
      if (compareList.length < 2) {
        compareList = [products[0], products[2]];
      }
      return {
        text: `Here’s a quick side-by-side comparison of **${compareList[0].name}** and **${compareList[1].name}**:`,
        comparison: compareList.slice(0, 2)
      };
    }

    // 6. Customer Support Escalation
    if (q.includes("support") || q.includes("human") || q.includes("agent") || q.includes("payment") || q.includes("failed") || q.includes("damaged") || q.includes("missing")) {
      return {
        text: "I’ve got your back! 💗 For payment issues, failed transactions, damaged/missing items, or live escalation:\n\n• Email: care@samyuktha.in\n• WhatsApp / Call: +91 98400 12345 (9 AM – 9 PM IST)\n• Failed UPI amounts auto-refund within 3–5 business days.\n\nShare your Order ID if you'd like me to check it right now!"
      };
    }

    // 7. Beauty & Lifestyle Assistant
    if (q.includes("beauty") || q.includes("skincare") || q.includes("makeup") || q.includes("serum") || q.includes("lipstick") || q.includes("perfume") || q.includes("oud")) {
      let list = products.filter((p) => p.category === "Beauty & Personal Care");
      if (budget) list = list.filter((p) => p.discountedPrice <= budget);
      return {
        text: budget
          ? `Here are top-rated Beauty & Personal Care picks under ${formatINR(budget)}! ✨`
          : "Glow effortlessly! Here are our best-selling Beauty & Fragrance picks: 💄✨",
        products: list.slice(0, 4)
      };
    }

    // 8. Outfit Recommendations (College, Office, Wedding, Party, Birthday, Casual, Tanglish "venum")
    if (q.includes("outfit") || q.includes("wedding") || q.includes("party") || q.includes("college") || q.includes("office") || q.includes("birthday") || q.includes("casual") || q.includes("venum")) {
      let list = [...products];
      let label = "curated outfit ideas";
      if (q.includes("wedding") || q.includes("festive")) {
        list = products.filter((p) => ["Sarees", "Ethnic Wear", "Traditional Wear", "Jewellery"].includes(p.subcategory));
        label = "Wedding & Festive outfit picks";
      } else if (q.includes("party") || q.includes("birthday")) {
        list = products.filter((p) => ["Dresses", "Heels", "Jewellery", "Perfumes"].includes(p.subcategory));
        label = "Party & Birthday looks";
      } else if (q.includes("office")) {
        list = products.filter((p) => ["Western Wear", "Jeans & Trousers", "Shirts", "Trousers", "Watches", "Handbags"].includes(p.subcategory));
        label = "sharp Office Wear picks";
      } else if (q.includes("college") || q.includes("casual")) {
        list = products.filter((p) => ["Tops & T-Shirts", "T-Shirts", "Jeans", "Sneakers", "Kurtis", "Flats"].includes(p.subcategory));
        label = "trendy College & Casual outfits";
      }
      if (budget) list = list.filter((p) => p.discountedPrice <= budget);
      if (list.length === 0) list = products.slice(0, 4);
      return {
        text: `Here are ${label}${budget ? ` under ${formatINR(budget)}` : ""} from our live catalog! ✨`,
        products: list.slice(0, 4)
      };
    }

    // 9. Smart Product Search (Category / Subcategory / Color / Budget / Keyword)
    let results = [...products];
    const keywords = q
      .replace(/show|find|me|kaatu|venum|under|below|less than|₹|please|some|best|good|for/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !/^\d+$/.test(w));

    if (matchedColors.length > 0) {
      const byColor = results.filter((p) => p.colors.some((c) => matchedColors.includes(c)));
      if (byColor.length > 0) results = byColor;
    }

    if (keywords.length > 0 && !q.includes("find products")) {
      const byKw = results.filter((p) => {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.subcategory} ${p.description}`.toLowerCase();
        return keywords.some((k) => hay.includes(k));
      });
      if (byKw.length > 0) results = byKw;
    }

    if (budget) {
      results = results.filter((p) => p.discountedPrice <= budget);
    }

    if (results.length > 0) {
      if (q.includes("find products") && prefs.consent && prefs.preferredCategory) {
        const prefList = products.filter((p) => p.category === prefs.preferredCategory).slice(0, 4);
        if (prefList.length > 0) {
          return {
            text: `Based on your preference for **${prefs.preferredCategory}**, here are curated picks for you! 💖`,
            products: prefList
          };
        }
      }
      return {
        text: budget
          ? `Found ${results.length} stylish match${results.length > 1 ? "es" : ""} under ${formatINR(budget)}! 🛍️`
          : `Here are the top matches from SAMYUKTHA right now: ✨`,
        products: results.slice(0, 4)
      };
    }

    return {
      text: `I couldn't find an exact match under ${budget ? formatINR(budget) : "that filter"} right now, so here are our top Best Sellers instead! Try raising your budget or searching a category like Kurtis, Sarees, Dresses, or Sneakers. 😊`,
      products: products.filter((p) => p.tag === "Best Seller").slice(0, 3)
    };
  };

  // Call Gemini API if available, grounded strictly in live catalog, with seamless local fallback
  const handleSend = async (customText) => {
    const text = (customText ?? input).trim();
    if (!text) return;

    const userMsg = { id: "u-" + Date.now(), role: "user", text, timestamp: nowTime() };
    setMessages((prev) => [...prev, userMsg]);
    if (customText === undefined) setInput("");
    setIsTyping(true);

    // Always compute grounded local action data (cards, comparison, orders, size chart)
    const localData = buildLocalResponse(text);
    let replyText = localData.text;

    try {
      const apiKey = "";
      if (apiKey) {
        const catalogSummary = products.map((p) => `${p.name} (${p.brand}, ${p.subcategory}, ₹${p.discountedPrice})`).join("; ");
        const systemPrompt = `You are SAMY AI, the warm, concise personal shopping assistant for SAMYUKTHA ("Style Your Life."). Understand English, Indian English, and Tanglish. Use emojis naturally. Keep replies under 3 sentences. Never invent prices, ratings, or order statuses. Live catalog: ${catalogSummary}. User preferences: ${prefs.consent ? JSON.stringify(prefs) : "not saved"}. Cart items: ${cart.length}. Wishlist items: ${wishlist.length}.`;
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ parts: [{ text }] }]
          })
        });
        if (resp.ok) {
          const data = await resp.json();
          const geminiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (geminiText) replyText = geminiText;
        }
      }
    } catch {
      // Seamless fallback to local grounded response
    }

    setTimeout(() => {
      const botMsg = {
        id: "b-" + Date.now(),
        role: "assistant",
        text: replyText,
        timestamp: nowTime(),
        products: localData.products || [],
        comparison: localData.comparison || null,
        sizeChart: Boolean(localData.sizeChart),
        orderActions: localData.orderActions || null,
        requireAuth: Boolean(localData.requireAuth)
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const clearChat = () => {
    setMessages([{ ...SAMY_WELCOME_MESSAGE, timestamp: nowTime() }]);
    showToast("Chat history cleared", "info");
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    showToast(`Order ${orderId} updated to ${newStatus}`);
    setMessages((prev) => [
      ...prev,
      {
        id: "b-ord-" + Date.now(),
        role: "assistant",
        text: `Done! ✅ Your request for **${orderId}** has been submitted. Status is now **${newStatus}**.`,
        timestamp: nowTime(),
        products: []
      }
    ]);
  };

  return (
    <>
      {/* Floating Chatbot Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 bg-gradient-to-r from-[#0F0F11] via-[#1C1917] to-[#DB2777] text-white pl-3.5 pr-4 py-3 rounded-full shadow-2xl border border-pink-400/50 hover:scale-105 transition-all duration-300"
          aria-label="Open SAMY AI Shopping Assistant"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#DB2777] shadow">
            <Sparkles className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#EC4899]" />
            </span>
          </span>
          <div className="text-left leading-tight hidden sm:block">
            <div className="text-xs font-bold tracking-wider">SAMY AI</div>
            <div className="text-[10px] text-pink-200">Ask me anything</div>
          </div>
        </button>
      )}

      {/* Expandable Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 w-full h-full sm:w-[410px] sm:h-[620px] sm:max-h-[88vh] bg-white sm:rounded-3xl shadow-2xl border border-pink-200/80 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#0F0F11] text-white px-4 py-3.5 flex items-center justify-between border-b border-pink-500/40 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#EC4899] to-[#DB2777] flex items-center justify-center shadow-lg">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm tracking-wide">SAMY AI</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" title="Online" />
                </div>
                <div className="text-[10px] text-pink-300">Your Personal Shopping Assistant</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowPrefs(!showPrefs)}
                className={`p-2 rounded-full transition-colors ${showPrefs ? "bg-[#EC4899] text-white" : "hover:bg-white/10 text-pink-200"}`}
                title="Preferences"
                aria-label="Preferences"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={clearChat}
                className="p-2 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors"
                title="Clear Chat"
                aria-label="Clear Chat"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors"
                title="Close"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Preferences Panel */}
          {showPrefs && (
            <div className="bg-pink-50/70 border-b border-pink-200 p-4 space-y-3 text-xs shrink-0 max-h-72 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0F0F11]">Personalization Preferences</span>
                <label className="flex items-center gap-1.5 text-[11px] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prefs.consent}
                    onChange={(e) => setPrefs({ ...prefs, consent: e.target.checked })}
                    className="accent-[#DB2777]"
                  />
                  Save with consent
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[10px] text-stone-600 uppercase font-semibold">Category</label>
                  <select
                    value={prefs.preferredCategory}
                    onChange={(e) => setPrefs({ ...prefs, preferredCategory: e.target.value })}
                    className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-pink-200 bg-white"
                  >
                    {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-stone-600 uppercase font-semibold">Size</label>
                  <select
                    value={prefs.size}
                    onChange={(e) => setPrefs({ ...prefs, size: e.target.value })}
                    className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-pink-200 bg-white"
                  >
                    {ALL_SIZES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-stone-600 font-semibold uppercase">
                  <span>Preferred Max Budget</span>
                  <span className="text-[#DB2777]">{formatINR(prefs.budgetMax)}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="15000"
                  step="500"
                  value={prefs.budgetMax}
                  onChange={(e) => setPrefs({ ...prefs, budgetMax: Number(e.target.value) })}
                  className="w-full accent-[#DB2777]"
                />
              </div>
              <div className="flex justify-between gap-2 pt-1">
                <button
                  onClick={() => {
                    setPrefs({ consent: false, preferredCategory: "Women's Fashion", preferredColors: [], size: "M", budgetMax: 3000, favoriteBrands: [] });
                    showToast("Preferences deleted", "info");
                  }}
                  className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 bg-white font-medium"
                >
                  Delete Saved
                </button>
                <button
                  onClick={() => { setShowPrefs(false); showToast("Preferences saved!"); }}
                  className="px-4 py-1.5 rounded-lg bg-[#DB2777] text-white font-semibold"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-pink-50/30 to-white">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                    msg.role === "user"
                      ? "bg-[#0F0F11] text-white rounded-br-sm"
                      : "bg-white border border-pink-100 text-[#0F0F11] rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Auth Prompt */}
                {msg.requireAuth && !user && (
                  <button
                    onClick={openAuth}
                    className="mt-2 px-4 py-1.5 rounded-full bg-[#DB2777] text-white text-[11px] font-semibold shadow hover:bg-pink-700"
                  >
                    Sign In to SAMYUKTHA
                  </button>
                )}

                {/* Order Action Pills */}
                {msg.orderActions && msg.orderActions.length > 0 && (
                  <div className="mt-2 w-full space-y-2">
                    {msg.orderActions.map((o) => (
                      <div key={o.id} className="bg-white border border-pink-200 rounded-xl p-2.5 text-[11px] shadow-sm">
                        <div className="flex justify-between font-bold text-[#0F0F11]">
                          <span>{o.id}</span>
                          <span className="text-[#DB2777]">{o.status}</span>
                        </div>
                        <div className="flex gap-2 mt-2">
                          {o.status === "Processing" && (
                            <button
                              onClick={() => updateOrderStatus(o.id, "Cancelled")}
                              className="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 font-semibold border border-red-200"
                            >
                              Cancel Order
                            </button>
                          )}
                          {o.status === "Delivered" && (
                            <button
                              onClick={() => updateOrderStatus(o.id, "Return Requested")}
                              className="px-2.5 py-1 rounded-lg bg-pink-50 text-[#DB2777] font-semibold border border-pink-200"
                            >
                              Request Return
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Mini Size Chart */}
                {msg.sizeChart && (
                  <div className="mt-2 w-full bg-white border border-pink-200 rounded-xl overflow-hidden text-[10px] shadow-sm">
                    <table className="w-full text-center">
                      <thead className="bg-[#0F0F11] text-pink-200">
                        <tr>
                          <th className="py-1.5">Size</th><th>Bust/Chest (in)</th><th>Waist (in)</th><th>Hip (in)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-pink-50">
                        {[
                          ["XS", "32", "26", "35"],
                          ["S", "34", "28", "37"],
                          ["M", "36", "30", "39"],
                          ["L", "38", "32", "41"],
                          ["XL", "40", "34", "43"],
                          ["XXL", "42", "36", "45"]
                        ].map((row) => (
                          <tr key={row[0]} className={prefs.size === row[0] ? "bg-pink-50 font-bold text-[#DB2777]" : ""}>
                            <td className="py-1">{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Product Comparison Table */}
                {msg.comparison && msg.comparison.length === 2 && (
                  <div className="mt-2 w-full bg-white border border-pink-200 rounded-xl overflow-hidden text-[10px] shadow-sm">
                    <table className="w-full text-left">
                      <thead className="bg-[#0F0F11] text-white">
                        <tr>
                          <th className="p-2">Feature</th>
                          <th className="p-2 truncate max-w-[100px]">{msg.comparison[0].name.split(" ").slice(0, 2).join(" ")}</th>
                          <th className="p-2 truncate max-w-[100px]">{msg.comparison[1].name.split(" ").slice(0, 2).join(" ")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        <tr><td className="p-2 font-semibold">Price</td><td className="p-2 font-bold text-[#DB2777]">{formatINR(msg.comparison[0].discountedPrice)}</td><td className="p-2 font-bold text-[#DB2777]">{formatINR(msg.comparison[1].discountedPrice)}</td></tr>
                        <tr><td className="p-2 font-semibold">Discount</td><td className="p-2">{calcDiscountPct(msg.comparison[0].originalPrice, msg.comparison[0].discountedPrice)}%</td><td className="p-2">{calcDiscountPct(msg.comparison[1].originalPrice, msg.comparison[1].discountedPrice)}%</td></tr>
                        <tr><td className="p-2 font-semibold">Rating</td><td className="p-2">⭐ {msg.comparison[0].rating}</td><td className="p-2">⭐ {msg.comparison[1].rating}</td></tr>
                        <tr><td className="p-2 font-semibold">Sizes</td><td className="p-2">{msg.comparison[0].sizes.join(", ")}</td><td className="p-2">{msg.comparison[1].sizes.join(", ")}</td></tr>
                        <tr><td className="p-2 font-semibold">Colours</td><td className="p-2">{msg.comparison[0].colors.join(", ")}</td><td className="p-2">{msg.comparison[1].colors.join(", ")}</td></tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Interactive Product Cards inside Chat */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-2.5 w-full space-y-2">
                    {msg.products.map((p) => {
                      const disc = calcDiscountPct(p.originalPrice, p.discountedPrice);
                      const wished = wishlist.includes(p.id);
                      return (
                        <div key={p.id} className="bg-white border border-pink-100 hover:border-[#EC4899] rounded-xl p-2 flex gap-2.5 shadow-sm transition-all">
                          <img
                            src={p.image}
                            alt={p.name}
                            onClick={() => onViewProduct(p)}
                            className="w-16 h-20 object-cover rounded-lg cursor-pointer shrink-0 bg-stone-100"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-1">
                                <span className="text-[9px] font-bold uppercase text-[#DB2777] tracking-wider truncate">{p.brand}</span>
                                <button onClick={() => onToggleWishlist(p.id)} aria-label="Wishlist">
                                  <Heart className={`w-3.5 h-3.5 ${wished ? "fill-[#DB2777] text-[#DB2777]" : "text-stone-400"}`} />
                                </button>
                              </div>
                              <div
                                onClick={() => onViewProduct(p)}
                                className="text-[11px] font-semibold text-[#0F0F11] truncate cursor-pointer hover:text-[#DB2777]"
                              >
                                {p.name}
                              </div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-xs font-bold text-[#0F0F11]">{formatINR(p.discountedPrice)}</span>
                                {disc > 0 && <span className="text-[9px] px-1.5 py-0.5 bg-pink-50 text-[#DB2777] font-bold rounded">{disc}% OFF</span>}
                              </div>
                            </div>
                            <div className="flex gap-1.5 mt-1.5">
                              <button
                                onClick={() => onAddToCart(p)}
                                className="flex-1 py-1 bg-[#0F0F11] hover:bg-[#DB2777] text-white text-[10px] font-semibold rounded-lg transition-colors"
                              >
                                Add to Cart
                              </button>
                              <button
                                onClick={() => onViewProduct(p)}
                                className="px-2.5 py-1 border border-stone-300 text-stone-700 text-[10px] font-semibold rounded-lg hover:border-[#DB2777]"
                              >
                                View
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <span className="text-[9px] text-stone-400 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {/* Quick Suggestion Chips (shown at welcome/start) */}
            {messages.length <= 2 && !isTyping && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {SAMY_QUICK_ACTIONS.map((action) => (
                  <button
                    key={action}
                    onClick={() => handleSend(action)}
                    className="px-2.5 py-1.5 rounded-full bg-white border border-pink-200 hover:border-[#DB2777] hover:bg-pink-50 text-[#0F0F11] text-[10px] font-semibold transition-all shadow-sm"
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-1.5 bg-white border border-pink-100 px-3.5 py-2.5 rounded-2xl rounded-bl-sm w-fit shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899] animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899] animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899] animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 bg-white border-t border-pink-100 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in English or Tanglish (e.g. 'black kurti under 1000')..."
              className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-full text-xs focus:outline-none focus:border-[#EC4899] focus:ring-2 focus:ring-pink-100"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-[#EC4899] to-[#DB2777] text-white flex items-center justify-center shadow disabled:opacity-40 hover:scale-105 transition-transform shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}