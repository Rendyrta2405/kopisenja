// Interface untuk data testimoni
export interface Testimonial {
   id: number;
   name: string;
   role: string;
   avatar: string;
   rating: number;
   text: string;
}

// Data testimoni dari pelanggan
export const testimonials: Testimonial[] = [
   {
      id: 1,
      name: "Andi Pratama",
      role: "Coffee Enthusiast",
      avatar: "/testimonials/kopi-senja-testimoni-1.webp",
      rating: 5,
      text: "Kopi Senja adalah tempat favorit saya untuk bekerja. Suasananya tenang, kopinya enak, dan wifi-nya kencang. V60 mereka luar biasa!",
   },
   {
      id: 2,
      name: "Siti Nurhaliza",
      role: "Food Blogger",
      avatar: "/testimonials/kopi-senja-testimoni-2.webp",
      rating: 5,
      text: "Cappuccino-nya perfect! Foam-nya lembut dan rasanya balance. Banana bread-nya juga homemade dan enak banget. Highly recommended!",
   },
   {
      id: 3,
      name: "Budi Santoso",
      role: "Remote Worker",
      avatar: "/testimonials/kopi-senja-testimoni-3.webp",
      rating: 4,
      text: "Tempat yang cozy untuk WFC. Cold brew-nya smooth dan tidak terlalu asam. Staff-nya ramah dan cepat. Jadi langganan setiap hari!",
   },
   {
      id: 4,
      name: "Dewi Lestari",
      role: "Mahasiswa",
      avatar: "/testimonials/kopi-senja-testimoni-4.webp",
      rating: 5,
      text: "Harga mahasiswa-friendly tapi kualitas tidak murahan. Americano-nya strong dan pas untuk begadang tugas. Love this place!",
   },
   {
      id: 5,
      name: "Rizki Firmansyah",
      role: "Photographer",
      avatar: "/testimonials/kopi-senja-testimoni-5.webp",
      rating: 5,
      text: "Interior-nya aesthetic banget, perfect untuk foto-foto. Croissant-nya renyah dan buttery. Kopi Senja adalah hidden gem di kota ini!",
   },
];