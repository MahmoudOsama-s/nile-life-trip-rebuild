export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
  date: string;
  tourSlug?: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "one-perfect-day-in-giza",
    title: "One Perfect Day in Giza: Pyramids, Sphinx and Camel Ride",
    category: "Giza",
    excerpt: "Stand in front of the last Wonder of the Ancient World, walk to the Sphinx, and ride a camel across the desert at sunset.",
    image: "/giza-pyramids.jpg",
    readTime: "5 min read",
    date: "Dec 2026",
    tourSlug: "giza-day",
  },
  {
    slug: "alexandria-in-a-day",
    title: "Alexandria in a Day: The Corniche, the Citadel and Seafood",
    category: "Alexandria",
    excerpt: "The Mediterranean, the Citadel of Qaitbay, and the freshest fish in Egypt — all in one perfect day by the sea.",
    image: "/alexandria-harbour.jpg",
    readTime: "6 min read",
    date: "Dec 2026",
    tourSlug: "alexandria-day-tour",
  },
  {
    slug: "nile-dinner-cruise-what-to-expect",
    title: "Nile Dinner Cruise: What to Expect on the Water",
    category: "Nile Cruise",
    excerpt: "Dinner, music and the Cairo skyline from the river. Here is everything you need to know before you board.",
    image: "/nile-cruise-sunset.webp",
    readTime: "4 min read",
    date: "Dec 2026",
    tourSlug: "nile-ride",
  },
  {
    slug: "old-cairo-on-foot",
    title: "Old Cairo on Foot: Mosques, Churches and Khan El Khalili",
    category: "Cairo",
    excerpt: "A slow walk through a thousand years: mosques, churches, and the oldest market in Cairo.",
    image: "/giza-pyramids.jpg",
    readTime: "7 min read",
    date: "Dec 2026",
    tourSlug: "giza-day",
  },
  {
    slug: "what-to-pack-for-a-day-tour",
    title: "What to Pack for a Day Tour in Egypt",
    category: "Tips",
    excerpt: "Sunscreen, comfortable shoes, water and a power bank. The small list that saves your whole day.",
    image: "/nile-cruise-sunset.webp",
    readTime: "3 min read",
    date: "Dec 2026",
  },
  {
    slug: "egyptian-food-to-try",
    title: "Egyptian Food to Try: Koshary, Taameya and Fresh Fish",
    category: "Food",
    excerpt: "Koshary in Cairo, taameya for breakfast, and fresh fish in Alexandria. Come hungry.",
    image: "/alexandria-harbour.jpg",
    readTime: "5 min read",
    date: "Dec 2026",
  },
];
