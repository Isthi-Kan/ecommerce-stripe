// =======================
// IMAGE IMPORTS
// =======================

// Kids
import kidset1 from "./kidset-1.jpg";
import kidset2 from "./kidset-2.jpg";
import kidset3 from "./kidset-3.jpg";
import kidset4 from "./kidset-4.jpg";
import kidset5 from "./kidset-5.jpg";
import kidset6 from "./kidset-6.jpg";

// Icons
import search_icon from "./search_icon.png";
import profile_icon from "./profile_icon.avif";
import cart_icon from "./cart_icon.jpg";
import menu_icon from "./menue_icon.png";
import drop_icon from "./drop_icon.png";
import exchange_icon1 from "./exchange_icon1.png";
import quality_icon from "./quality_icon.png";
import support_icon from "./support_icon.png";
import cross_icon from "./cross_icon.png";
import star_icon from "./star_icon.webp";
import bin_icon from "./bin_icon.png";
import stripe_logo from "./stripe_logo.svg";

// Branding / Hero
import hero_img from "./hero_img.png";
import logo1 from "./logo1.png";
import logo2 from "./logo2.png";
import contactImage from "./contactImage.jpg";

// Men
import manset1 from "./manset-1.jpg";
import manset2 from "./manset-2.jpg";
import manset3 from "./manset-3.jpg";
import manset4 from "./manset-4.jpg";
import manset5 from "./manset-5.jpg";

import manshirt1 from "./manshirt-1.jpg";
import manshirt2 from "./manshirt-2.jpg";
import manshirt3 from "./manshirt-3.jpg";

import mantrou1 from "./mantrou-1.jpg";
import mantrou2 from "./mantrou-2.jpg";
import mantrou3 from "./mantrou-3.jpg";
import mantrou4 from "./mantrou-4.jpg";
import mantrou5 from "./mantrou-5.jpg";
import mantrou6 from "./mantrou-6.jpg";

import manTS1 from "./manTS-1.jpg";
import manTS2 from "./manTS-2.jpg";
import manTS3 from "./manTS-3.jpg";

// Women
import womanset1 from "./womanset-1.jpg";
import womanset2 from "./womanset-2.jpg";
import womanset3 from "./womanset-3.jpg";

import womantop1 from "./womantop-1.jpg";
import womantop2 from "./womantop-2.jpg";
import womantop3 from "./womantop-3.jpg";
import womantop4 from "./womantop-4.jpg";

import womantrou1 from "./womantrou-1.jpg";
import womantrou2 from "./womantrou-2.jpg";
import womantrou3 from "./womantrou-3.jpg";
import womantrou4 from "./womantrou-4.jpg";
import womantrou5 from "./womantrou-5.png";

// sound
import add_sound from "./add_sound.mp3";

// =======================
// ASSETS EXPORT
// =======================

export const assets = {
  // Icons
  search_icon,
  profile_icon,
  cart_icon,
  menu_icon,
  exchange_icon1,
  drop_icon,
  quality_icon,
  support_icon,
  cross_icon,
  star_icon,
  bin_icon,
  stripe_logo,


  // Branding
  hero_img,
  logo1,
  logo2,

  // Kids
  kidset1,
  kidset2,
  kidset3,
  kidset4,
  kidset5,
  kidset6,

  // Men
  manset1,
  manset2,
  manset3,
  manset4,
  manset5,
  manshirt1,
  manshirt2,
  manshirt3,
  mantrou1,
  mantrou2,
  mantrou3,
  mantrou4,
  mantrou5,
  mantrou6,
  manTS1,
  manTS2,
  manTS3,

  // Women
  womanset1,
  womanset2,
  womanset3,
  womantop1,
  womantop2,
  womantop3,
  womantop4,
  womantrou1,
  womantrou2,
  womantrou3,
  womantrou4,
  womantrou5,
  contactImage,

  // sound
  add_sound,
};


// =======================
// PRODUCTS DATA
// =======================

export const products = [
  {
    _id: "aaaaa",
    name: "Woman Round Neck Top",
    description: "A lightweight and comfortable round neck top perfect for casual wear.",
    price: 1200,
    image: [womantop1, womantop2, womantop3, womantop4],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    date: "2024-03-17",
    bestseller: true,
  },
  {
    _id: "aaaab",
    name: "Men's Casual Shirt",
    description: "A stylish and comfortable casual shirt for everyday wear.",
    price: 1500,
    image: [manshirt1, manshirt2, manshirt3],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["M", "L", "XL", "XXL", "XXXL"],
    date: "2024-03-16",
    bestseller: false,
  },
  {
    _id: "aaaac",
    name: "Kid's Casual set",
    description: "A fun and colorful playset for kids to enjoy their playtime.",
    price: 800,
    image: [kidset1, kidset2, kidset3, kidset4, kidset5, kidset6],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    date: "2024-03-15",
    bestseller: true,
  },
  {
    _id: "aaaad",
    name: "Men's Summer T-Shirt Pack",
    description: "Soft cotton t-shirts ideal for daily summer wear.",
    price: 1100,
    image: [manTS1, manTS2, manTS3],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    date: "2024-03-14",
    bestseller: false,
  },
  {
    _id: "aaaae",
    name: "Women's Casual Trousers",
    description: "Relaxed-fit trousers perfect for work and outings.",
    price: 1800,
    image: [womantrou1, womantrou2, womantrou3],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    date: "2024-03-13",
    bestseller: false,
  },
  {
    _id: "aaaaf",
    name: "Women's Co-ord Set",
    description: "A matching co-ord set for a chic, put-together look.",
    price: 2200,
    image: [womanset1, womanset2, womanset3],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: "2024-03-12",
    bestseller: true,
  },
  {
    _id: "aaaag",
    name: "Men's Formal Trousers",
    description: "Slim-fit formal trousers suitable for office and events.",
    price: 2000,
    image: [mantrou3, mantrou4, mantrou5, mantrou6],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["M", "L", "XL", "XXL"],
    date: "2024-03-11",
    bestseller: true,
  },
  {
    _id: "aaaah",
    name: "Men's Casual Wear Set",
    description: "A comfortable matching set perfect for relaxed weekends.",
    price: 1900,
    image: [manset1, manset2, manset3],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["M", "L", "XL"],
    date: "2024-03-10",
    bestseller: true,
  },
  {
    _id: "aaaai",
    name: "Men's Winter Wear Set",
    description: "Cozy winter set designed to keep you warm and stylish.",
    price: 2500,
    image: [manset4, manset5],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["M", "L", "XL", "XXL"],
    date: "2024-03-09",
    bestseller: false,
  },
  {
    _id: "aaaaj",
    name: "Kid's Everyday Outfit",
    description: "Comfortable everyday outfit for active kids.",
    price: 900,
    image: [kidset2, kidset3, kidset4],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: "2024-03-08",
    bestseller: false,
  },
  {
    _id: "aaaak",
    name: "Men's Office Shirt",
    description: "Classic slim-fit shirt ideal for office and formal events.",
    price: 1700,
    image: [manshirt2, manshirt3],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["M", "L", "XL", "XXL"],
    date: "2024-03-07",
    bestseller: false,
  },
  {
    _id: "aaaal",
    name: "Women's Party Top",
    description: "Elegant party top with a flattering fit for special occasions.",
    price: 2100,
    image: [womantop2, womantop4],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: "2024-03-06",
    bestseller: true,
  },
  {
    _id: "aaaam",
    name: "Men's Slim Trousers",
    description: "Versatile slim-fit trousers that work for both office and casual.",
    price: 1950,
    image: [mantrou1, mantrou2],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["M", "L", "XL"],
    date: "2024-03-05",
    bestseller: false,
  },
  {
    _id: "aaaan",
    name: "Women's Daily Wear Set",
    description: "Soft and breathable co-ord set for everyday comfort.",
    price: 2300,
    image: [womanset2, womanset3],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    date: "2024-03-04",
    bestseller: true,
  },
  {
    _id: "aaaao",
    name: "Kid's Weekend Set",
    description: "Playful weekend set designed for all‑day play and comfort.",
    price: 850,
    image: [kidset3, kidset5, kidset6],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: "2024-03-03",
    bestseller: true,
  },
];
