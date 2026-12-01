export interface Listing {
  slug: string;
  name: string;
  area: string;
  location: string;
  img: string;
  tags: string[];
  mapUrl?: string;
  summary: string;
  highlights: string[];
  facts: { label: string; value: string }[];
  gallery: { src: string; alt: string }[];
}

// Photos live in public/media/properties.
export const listings: Listing[] = [
  {
    slug: "prestige-langleigh",
    name: "Prestige Langleigh",
    area: "Whitefield",
    location: "ECC Road, Whitefield",
    img: "/media/properties/prestige-langleigh.jpg",
    tags: [
      "4 BHK + servant room",
      "Villa",
      "Fully or semi furnished",
      "Available immediately",
      "Pool, gardens & clubhouse",
      "Near ITPL & metro",
    ],
    summary: "Villa living, managed beautifully.",
    highlights: [
      "Community pool, gardens and clubhouse",
      "Tech parks, malls and metro nearby",
      "Spacious living and dining",
      "Modular kitchen with side-by-side fridge",
      "Calm bedrooms with wood flooring",
      "Floor-to-ceiling wardrobes",
      "Work-from-home nook",
      "Private green patio",
    ],
    facts: [
      { label: "Configuration", value: "4 BHK + servant room" },
      { label: "Type", value: "Villa" },
      { label: "Furnishing", value: "Fully or semi furnished" },
      { label: "Available", value: "Immediately" },
      { label: "Location", value: "ECC Road, Whitefield" },
    ],
    gallery: [
      { src: "/media/properties/prestige-langleigh-01.jpg", alt: "Building exterior at night with balconies and landscaped hedge" },
      { src: "/media/properties/prestige-langleigh-02.jpg", alt: "Living room with red patterned sofas and chandelier" },
      { src: "/media/properties/prestige-langleigh-03.jpg", alt: "Living room with sofas, coffee table and wall-mounted TV" },
      { src: "/media/properties/prestige-langleigh-04.jpg", alt: "Living and dining area with the kitchen visible beyond" },
      { src: "/media/properties/prestige-langleigh-05.jpg", alt: "L-shaped kitchen with wooden cabinets and granite counter" },
      { src: "/media/properties/prestige-langleigh-06.jpg", alt: "Bedroom with double bed, bedside table and work desk" },
      { src: "/media/properties/prestige-langleigh-07.jpg", alt: "Bedroom with grey bedding, wardrobe and desk chair" },
      { src: "/media/properties/prestige-langleigh-08.jpg", alt: "Bedroom with white bedding, curtains and built-in wooden wardrobe" },
      { src: "/media/properties/prestige-langleigh-09.jpg", alt: "Bedroom with brown bedding and brown curtains" },
      { src: "/media/properties/prestige-langleigh-10.jpg", alt: "Bathroom with white wall tiles, wall-hung basin and framed mirror" },
      { src: "/media/properties/prestige-langleigh-11.jpg", alt: "Bathroom with water heater, basin and iron-framed mirror" },
      { src: "/media/properties/prestige-langleigh-12.jpg", alt: "Bathroom with white tiles, shower and lit mirror" },
      { src: "/media/properties/prestige-langleigh-13.jpg", alt: "Bathroom with patterned feature wall and pedestal basin" },
      { src: "/media/properties/prestige-langleigh-14.jpg", alt: "Bathroom with vanity counter, black basin and mirror" },
      { src: "/media/properties/prestige-langleigh-15.jpg", alt: "Terrace with artificial grass and red wall" },
    ],
  },
  {
    slug: "sjr-verity",
    name: "SJR Verity",
    area: "Sarjapur Road",
    location: "Sarjapur Road, Bengaluru",
    img: "/media/properties/sjr-verity.jpg",
    tags: [
      "3 BHK",
      "4th floor",
      "1,800 sq ft",
      "3 bathrooms",
      "Fully furnished",
      "1 car parking",
      "₹80,000 / month",
      "₹3.5 lakh deposit",
      "Available immediately",
    ],
    mapUrl: "https://maps.app.goo.gl/yfnEdrRCA7eR3G5Q7",
    summary:
      "A fully furnished 3 BHK on the 4th floor of SJR Verity, Sarjapur Road: 1,800 sq ft with 3 bathrooms and 1 car parking.",
    highlights: [
      "Fully furnished 3 BHK",
      "1,800 sq ft on the 4th floor",
      "3 bathrooms",
      "1 car parking",
      "Available immediately",
    ],
    facts: [
      { label: "Configuration", value: "3 BHK" },
      { label: "Floor", value: "4th floor" },
      { label: "Area", value: "1,800 sq ft" },
      { label: "Bathrooms", value: "3" },
      { label: "Furnishing", value: "Fully furnished" },
      { label: "Parking", value: "1 car" },
      { label: "Rent", value: "₹80,000 / month" },
      { label: "Deposit", value: "₹3.5 lakh" },
      { label: "Available", value: "Immediately" },
      { label: "Location", value: "Sarjapur Road, Bengaluru" },
    ],
    gallery: [
      { src: "/media/properties/sjr-verity-01.jpg", alt: "Living and dining area with sofas and dining table" },
      { src: "/media/properties/sjr-verity-02.jpg", alt: "Living room with two sofas, curtains and TV unit" },
      { src: "/media/properties/sjr-verity-03.jpg", alt: "Kitchen with island counter and refrigerator" },
      { src: "/media/properties/sjr-verity-04.jpg", alt: "L-shaped kitchen with wooden cabinets, hob and chimney" },
      { src: "/media/properties/sjr-verity-05.jpg", alt: "Bedroom with double bed and wardrobe-side door" },
      { src: "/media/properties/sjr-verity-06.jpg", alt: "Bedroom with bed and balcony door" },
      { src: "/media/properties/sjr-verity-07.jpg", alt: "Bedroom with white bedding and bedside table" },
      { src: "/media/properties/sjr-verity-08.jpg", alt: "Bedroom with built-in wardrobe, bed and balcony view" },
      { src: "/media/properties/sjr-verity-09.jpg", alt: "Bedroom with dark wardrobe and balcony door" },
      { src: "/media/properties/sjr-verity-10.jpg", alt: "Bathroom with pink tiles, toilet and basin" },
      { src: "/media/properties/sjr-verity-11.jpg", alt: "Bathroom with beige tiles, basin and toilet" },
      { src: "/media/properties/sjr-verity-12.jpg", alt: "Bathroom with patterned blue feature wall and water heater" },
      { src: "/media/properties/sjr-verity-13.jpg", alt: "Utility area with washing machine" },
      { src: "/media/properties/sjr-verity-14.jpg", alt: "Balcony with terracotta floor and railing, view of trees and buildings" },
    ],
  },
];
