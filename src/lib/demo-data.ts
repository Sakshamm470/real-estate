export const demoSiteSettings = {
  id: 1,
  agent_name: "Sarah Johnson",
  agent_tagline: "Sydney Property Specialist",
  agent_bio: "A discreet, data-led real estate advisor for Sydney buyers and sellers.",
  agent_photo:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  logo_url: "",
  hero_image:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80",
  primary_color: "#0f172a",
  accent_color: "#c9a227",
  phone: "+61 2 9000 0000",
  email: "hello@sarahjohnson.example",
  whatsapp_number: "61290000000",
  address: "Sydney NSW",
  city: "Sydney",
  map_lat: -33.8688,
  map_lng: 151.2093,
  google_place_id: null,
  instagram_url: "",
  facebook_url: "",
  linkedin_url: "",
  stat_properties_sold: 240,
  stat_happy_clients: 180,
  stat_years_experience: 14,
  stat_volume_million: 320,
};

export const demoNeighborhoods = [
  {
    id: "00000000-0000-4000-8000-000000000101",
    slug: "bondi",
    name: "Bondi",
    description: "Beachside apartments, character homes, and polished coastal living.",
    hero_image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    median_price: 2650000,
    properties_count: 8,
  },
  {
    id: "00000000-0000-4000-8000-000000000102",
    slug: "mosman",
    name: "Mosman",
    description: "Harbour outlooks, prestige family homes, and village convenience.",
    hero_image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    median_price: 4100000,
    properties_count: 5,
  },
  {
    id: "00000000-0000-4000-8000-000000000103",
    slug: "paddington",
    name: "Paddington",
    description: "Terraces, leafy lanes, galleries, cafes, and inner-east energy.",
    hero_image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80",
    median_price: 3000000,
    properties_count: 6,
  },
];

export const demoProperties = [
  {
    id: "00000000-0000-4000-8000-000000000201",
    slug: "bondi-beach-house",
    title: "Architectural Beach House",
    location: "Bondi, NSW",
    price: 3850000,
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    listing_type: "sale" as const,
    property_type: "House",
    neighborhood_slug: "bondi",
    featured: true,
    description:
      "A bright coastal residence with open-plan living, refined finishes, and effortless access to the beach.",
    features: ["Ocean-view terrace", "Designer kitchen", "Private garden", "Secure parking"],
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
    ],
    lat: -33.8915,
    lng: 151.2767,
  },
  {
    id: "00000000-0000-4000-8000-000000000202",
    slug: "mosman-harbour-residence",
    title: "Harbour View Residence",
    location: "Mosman, NSW",
    price: 6200000,
    bedrooms: 5,
    bathrooms: 4,
    area: 420,
    listing_type: "sale" as const,
    property_type: "House",
    neighborhood_slug: "mosman",
    featured: true,
    description:
      "A private family retreat with generous entertaining areas, landscaped grounds, and harbour glimpses.",
    features: ["Harbour outlook", "Pool", "Wine room", "Three-car garage"],
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
    ],
    lat: -33.8281,
    lng: 151.2442,
  },
  {
    id: "00000000-0000-4000-8000-000000000203",
    slug: "paddington-terrace",
    title: "Restored Designer Terrace",
    location: "Paddington, NSW",
    price: 1950,
    bedrooms: 3,
    bathrooms: 2,
    area: 165,
    listing_type: "rent" as const,
    property_type: "Terrace",
    neighborhood_slug: "paddington",
    featured: true,
    description:
      "A beautifully restored terrace with warm interiors, flexible living spaces, and a quiet courtyard.",
    features: ["Courtyard", "Study nook", "Period detail", "Walk to cafes"],
    images: [
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
    ],
    lat: -33.8846,
    lng: 151.2273,
  },
];

export const demoRecentSales = [
  {
    id: "00000000-0000-4000-8000-000000000301",
    address: "18 Ocean Street, Bondi",
    price: 3425000,
    beds: 4,
    baths: 3,
    sold_at: "2026-04-18",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "00000000-0000-4000-8000-000000000302",
    address: "7 Harbour Road, Mosman",
    price: 5900000,
    beds: 5,
    baths: 4,
    sold_at: "2026-03-27",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "00000000-0000-4000-8000-000000000303",
    address: "41 Glenmore Road, Paddington",
    price: 2860000,
    beds: 3,
    baths: 2,
    sold_at: "2026-02-09",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
  },
];

export const demoTestimonials = [
  {
    id: "00000000-0000-4000-8000-000000000401",
    customer_name: "Amelia Chen",
    customer_role: "Seller, Bondi",
    rating: 5,
    featured: true,
    review: "Sarah made the process calm, precise, and far better than we expected.",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "00000000-0000-4000-8000-000000000402",
    customer_name: "Daniel Roberts",
    customer_role: "Buyer, Mosman",
    rating: 5,
    featured: true,
    review: "Her local knowledge and negotiation strategy made all the difference.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "00000000-0000-4000-8000-000000000403",
    customer_name: "Priya Sharma",
    customer_role: "Investor",
    rating: 5,
    featured: true,
    review: "Clear numbers, thoughtful advice, and a genuinely personal service.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80",
  },
];

export function hasSupabaseServiceRole() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
