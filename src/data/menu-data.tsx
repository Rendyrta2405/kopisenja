export interface MenuItem {
  id: number;
  number: string; // Nomor editorial (01, 02, dst)
  name: string;
  description: string;
  longDescription: string; // Deskripsi panjang untuk hover reveal
  price: number;
  category: "espresso" | "manual-brew" | "food";
  image: string;
  tags: string[]; // Tags seperti "Signature", "New", "Best Seller"
  origin?: string; // Asal biji kopi
}

export const menuItems: MenuItem[] = [
  // ESPRESSO BASED
  {
    id: 1,
    number: "01",
    name: "Espresso",
    description: "Pekat & intens",
    longDescription: "Double shot espresso dengan crema sempurna. Dasar dari semua kopi kami.",
    price: 18000,
    category: "espresso",
    image: "/menus/espresso.webp",
    tags: ["Classic"],
    origin: "Aceh Gayo",
  },
  {
    id: 2,
    number: "02",
    name: "Cappuccino",
    description: "Sempurna & lembut",
    longDescription: "Espresso dengan susu steamed dan microfoam velvet. Seni latte art di setiap cangkir.",
    price: 28000,
    category: "espresso",
    image: "/menus/cappuccino.webp",
    tags: ["Popular"],
  },
  {
    id: 3,
    number: "03",
    name: "Caramel Macchiato",
    description: "Manis & creamy",
    longDescription: "Espresso, vanilla, susu steamed, dan caramel drizzle. Dessert dalam cangkir.",
    price: 32000,
    category: "espresso",
    image: "/menus/caramel-macchiato.webp",
    tags: ["Signature"],
  },
  {
    id: 4,
    number: "04",
    name: "Americano",
    description: "Kuat & clean",
    longDescription: "Espresso dengan air panas. Untuk pencinta kopi murni tanpa gangguan.",
    price: 22000,
    category: "espresso",
    image: "/menus/americano.webp",
    tags: ["Classic"],
    origin: "Toraja",
  },
  {
    id: 5,
    number: "05",
    name: "Flat White",
    description: "Smooth & balanced",
    longDescription: "Double ristretto dengan susu microfoam. Australian classic yang creamy.",
    price: 30000,
    category: "espresso",
    image: "/menus/flat-white.webp",
    tags: ["New"],
    origin: "Kintamani Bali",
  },

  // MANUAL BREW
  {
    id: 6,
    number: "06",
    name: "V60 Pour Over",
    description: "Clean & fruity",
    longDescription: "Single origin pour over dengan V60. Highlight karakter unik setiap biji kopi.",
    price: 30000,
    category: "manual-brew",
    image: "/menus/v60-pour-over.webp",
    tags: ["Signature", "Single Origin"],
    origin: "Ethiopia Yirgacheffe",
  },
  {
    id: 7,
    number: "07",
    name: "French Press",
    description: "Full-bodied",
    longDescription: "Immersion brewing 4 menit. Body tebal dengan oils alami kopi.",
    price: 28000,
    category: "manual-brew",
    image: "/menus/french-press.webp",
    tags: ["Classic"],
    origin: "Sumatra Mandheling",
  },
  {
    id: 8,
    number: "08",
    name: "Cold Brew",
    description: "Smooth & sweet",
    longDescription: "Steeping 18 jam dengan air dingin. Natural sweetness tanpa pahit.",
    price: 26000,
    category: "manual-brew",
    image: "/menus/cold-brew.webp",
    tags: ["Popular"],
  },
  {
    id: 9,
    number: "09",
    name: "Aeropress",
    description: "Versatile & clean",
    longDescription: "Pressure brewing yang menghasilkan cup clean dengan body medium.",
    price: 28000,
    category: "manual-brew",
    image: "/menus/aeropress.webp",
    tags: ["New"],
    origin: "Java Preanger",
  },
  {
    id: 10,
    number: "10",
    name: "Siphon",
    description: "Theatrical & pure",
    longDescription: "Vacuum brewing dengan visual memukau. Rasa paling clean dan tea-like.",
    price: 35000,
    category: "manual-brew",
    image: "/menus/siphon.webp",
    tags: ["Signature", "Premium"],
    origin: "Panama Geisha",
  },

  // FOOD
  {
    id: 11,
    number: "11",
    name: "Croissant Butter",
    description: "Renyah & buttery",
    longDescription: "French croissant dengan 27 layer butter. Fresh dari oven setiap pagi.",
    price: 22000,
    category: "food",
    image: "/menus/croissan-butter.webp",
    tags: ["Fresh Daily"],
  },
  {
    id: 12,
    number: "12",
    name: "Banana Bread",
    description: "Moist & warm",
    longDescription: "Homemade banana bread dengan walnut dan chocolate chips.",
    price: 25000,
    category: "food",
    image: "/menus/banana-bread.webp",
    tags: ["Popular", "Homemade"],
  },
  {
    id: 13,
    number: "13",
    name: "Avocado Toast",
    description: "Fresh & healthy",
    longDescription: "Sourdough toast dengan alpukat, poached egg, dan chili flakes.",
    price: 35000,
    category: "food",
    image: "/menus/avocado-toast.webp",
    tags: ["Healthy"],
  },
  {
    id: 14,
    number: "14",
    name: "Chocolate Lava Cake",
    description: "Decadent & rich",
    longDescription: "Warm chocolate cake dengan molten center. Served dengan vanilla ice cream.",
    price: 38000,
    category: "food",
    image: "/menus/chocolate-lava-cake.webp",
    tags: ["Signature", "Dessert"],
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}