// Sample rental listings. Swap in real data / a properties API whenever ready —
// every other part of the app (cart, checkout, orders) only needs
// { id, title, location, pricePerNight, image }.

const properties = [
  {
    id: "prop-01",
    title: "The Kessler House",
    type: "Villa",
    location: "Clifton, Karachi",
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    sizeSqft: 3800,
    pricePerNight: 45000,
    rating: 4.9,
    reviews: 128,
    tags: ["Sea view", "Private pool", "Modern"],
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "A concrete-and-glass villa built around a central courtyard, with a private pool that runs the length of the garden. Designed for long, quiet stays.",
  },
  {
    id: "prop-02",
    title: "Meridian Loft No. 7",
    type: "Loft",
    location: "DHA Phase 6, Karachi",
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    sizeSqft: 1650,
    pricePerNight: 22000,
    rating: 4.8,
    reviews: 94,
    tags: ["City view", "Rooftop", "Minimal"],
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "An exposed-concrete loft on the top floor, with a private rooftop deck facing the skyline. Furnished with commissioned pieces from local makers.",
  },
  {
    id: "prop-03",
    title: "Brass & Timber Cottage",
    type: "Cottage",
    location: "Bhurban, Murree",
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    sizeSqft: 2100,
    pricePerNight: 28000,
    rating: 5.0,
    reviews: 61,
    tags: ["Mountain view", "Fireplace", "Quiet"],
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "Timber-framed cottage in the pine hills, built low to the slope with a stone fireplace at its center. Mornings arrive as fog through the windows.",
  },
  {
    id: "prop-04",
    title: "The Glass Pavilion",
    type: "House",
    location: "Bahria Town, Lahore",
    bedrooms: 5,
    bathrooms: 4,
    guests: 10,
    sizeSqft: 4400,
    pricePerNight: 52000,
    rating: 4.7,
    reviews: 73,
    tags: ["Garden", "Family", "Modern"],
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "Floor-to-ceiling glazing wraps three sides of this pavilion-style house, blurring the line between the garden and the living room.",
  },
  {
    id: "prop-05",
    title: "Marina Sky Residence",
    type: "Apartment",
    location: "Emaar, Karachi",
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    sizeSqft: 1900,
    pricePerNight: 31000,
    rating: 4.6,
    reviews: 105,
    tags: ["Sea view", "High-rise", "Balcony"],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "A high-floor apartment with an unbroken view of the marina. Wraparound balcony, quiet finishes, and a kitchen built for actually cooking.",
  },
  {
    id: "prop-06",
    title: "Courtyard House No. 3",
    type: "House",
    location: "F-7, Islamabad",
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    sizeSqft: 3200,
    pricePerNight: 38000,
    rating: 4.9,
    reviews: 87,
    tags: ["Courtyard", "Garden", "Private"],
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop",
    ],
    description:
      "Built around a walled courtyard planted with citrus trees, this house turns its back on the street and opens entirely onto its own garden.",
  },
];

export default properties;

export function getPropertyById(id) {
  return properties.find((p) => p.id === id);
}
