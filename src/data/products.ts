export interface Product {
  id: string;
  name: string;
  price: number;
  category: "house" | "tree";
  image: string;
  description: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Luna Crescent",
    price: 189,
    category: "house",
    image: "/Photos/luna.png",
    description: "A celestial wall-mounted perch sculpted like a crescent moon. Dreamy, elegant, and perfect for stargazing cats.",
    features: ["Sound-dampening felt", "Memory foam cushion", "Machine washable cover"],
  },
  {
    id: "2",
    name: "The Redwood",
    price: 349,
    category: "tree",
    image: "/Photos/redwood.png",
    description: "A towering nature-inspired cat tree with plush forest-green platforms and hidden cave hideouts for adventurous climbers.",
    features: ["Solid oak wood", "Replaceable sisal pads", "Weighted base for stability"],
  },
  {
    id: "3",
    name: "The Birdhouse",
    price: 229,
    category: "house",
    image: "/Photos/birdhouse.png",
    description: "A charming botanical cat house with a vine-wrapped climbing post and lush greenery accents. Nature meets comfort.",
    features: ["Compact design", "Ultra-soft lining", "Non-slip bottom"],
  },
  {
    id: "4",
    name: "Petal Tower",
    price: 299,
    category: "tree",
    image: "/Photos/petal.png",
    description: "A whimsical flower-themed cat tree with plush blossom platforms and a cozy mushroom hideaway at the base.",
    features: ["Space-saving", "Modular components", "Heavy-duty wall anchors"],
  },
  {
    id: "5",
    name: "The Saguaro",
    price: 269,
    category: "tree",
    image: "/Photos/saguaro.png",
    description: "A desert-inspired cactus cat tower with dual cozy hideouts and soft sunlit perches. Southwest charm for modern homes.",
    features: ["Dual entry", "Scratch-resistant finish", "Modern aesthetic"],
  },
  {
    id: "6",
    name: "The Enchanted Oak",
    price: 449,
    category: "tree",
    image: "/Photos/enchanted.png",
    description: "A fairy-tale tree house carved from a grand oak trunk with mossy canopy shelves and a cozy hollow hideaway.",
    features: ["Hand-sculpted trunk", "Faux moss canopy", "Multi-level platforms"],
  },
  {
    id: "7",
    name: "The Bronto",
    price: 329,
    category: "house",
    image: "/Photos/bronto.png",
    description: "A playful dinosaur-shaped lounger that doubles as a statement piece. Your cat rides in prehistoric style.",
    features: ["Plush green upholstery", "Ergonomic seating", "Conversation starter"],
  },
  {
    id: "8",
    name: "The Bonsai",
    price: 389,
    category: "tree",
    image: "/Photos/bonsai.png",
    description: "A sculptural bonsai-inspired cat tree with cloud-soft platforms branching from a natural birchwood trunk.",
    features: ["Birch plywood frame", "Integrated sisal scratcher", "Six plush cloud perches"],
  },
];