export interface Listing {
  slug: string;
  name: string;
  area: string;
  location: string;
  img: string;
  tags: string[];
  badge?: string;
  mapUrl?: string;
  summary: string;
  shortDescription?: string;
  galleryPosition?: string;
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
      "₹1,20,000 / month",
      "₹4 lakh deposit",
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
      { label: "Rent", value: "₹1,20,000 / month" },
      { label: "Deposit", value: "₹4 lakh" },
      { label: "Available", value: "Immediately" },
      { label: "Location", value: "ECC Road, Whitefield" },
    ],
    gallery: [
      {
        src: "/media/properties/prestige-langleigh-01.jpg",
        alt: "Building exterior at night with balconies and landscaped hedge",
      },
      {
        src: "/media/properties/prestige-langleigh-02.jpg",
        alt: "Living room with red patterned sofas and chandelier",
      },
      {
        src: "/media/properties/prestige-langleigh-03.jpg",
        alt: "Living room with sofas, coffee table and wall-mounted TV",
      },
      {
        src: "/media/properties/prestige-langleigh-04.jpg",
        alt: "Living and dining area with the kitchen visible beyond",
      },
      {
        src: "/media/properties/prestige-langleigh-05.jpg",
        alt: "L-shaped kitchen with wooden cabinets and granite counter",
      },
      {
        src: "/media/properties/prestige-langleigh-06.jpg",
        alt: "Bedroom with double bed, bedside table and work desk",
      },
      {
        src: "/media/properties/prestige-langleigh-07.jpg",
        alt: "Bedroom with grey bedding, wardrobe and desk chair",
      },
      {
        src: "/media/properties/prestige-langleigh-08.jpg",
        alt: "Bedroom with white bedding, curtains and built-in wooden wardrobe",
      },
      {
        src: "/media/properties/prestige-langleigh-09.jpg",
        alt: "Bedroom with brown bedding and brown curtains",
      },
      {
        src: "/media/properties/prestige-langleigh-10.jpg",
        alt: "Bathroom with white wall tiles, wall-hung basin and framed mirror",
      },
      {
        src: "/media/properties/prestige-langleigh-11.jpg",
        alt: "Bathroom with water heater, basin and iron-framed mirror",
      },
      {
        src: "/media/properties/prestige-langleigh-12.jpg",
        alt: "Bathroom with white tiles, shower and lit mirror",
      },
      {
        src: "/media/properties/prestige-langleigh-13.jpg",
        alt: "Bathroom with patterned feature wall and pedestal basin",
      },
      {
        src: "/media/properties/prestige-langleigh-14.jpg",
        alt: "Bathroom with vanity counter, black basin and mirror",
      },
      {
        src: "/media/properties/prestige-langleigh-15.jpg",
        alt: "Terrace with artificial grass and red wall",
      },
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
      "₹85,000 / month",
      "₹4 lakh deposit",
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
      { label: "Rent", value: "₹85,000 / month" },
      { label: "Deposit", value: "₹4 lakh" },
      { label: "Available", value: "Immediately" },
      { label: "Location", value: "Sarjapur Road, Bengaluru" },
    ],
    gallery: [
      {
        src: "/media/properties/sjr-verity-01.jpg",
        alt: "Living and dining area with sofas and dining table",
      },
      {
        src: "/media/properties/sjr-verity-02.jpg",
        alt: "Living room with two sofas, curtains and TV unit",
      },
      {
        src: "/media/properties/sjr-verity-03.jpg",
        alt: "Kitchen with island counter and refrigerator",
      },
      {
        src: "/media/properties/sjr-verity-04.jpg",
        alt: "L-shaped kitchen with wooden cabinets, hob and chimney",
      },
      {
        src: "/media/properties/sjr-verity-05.jpg",
        alt: "Bedroom with double bed and wardrobe-side door",
      },
      { src: "/media/properties/sjr-verity-06.jpg", alt: "Bedroom with bed and balcony door" },
      {
        src: "/media/properties/sjr-verity-07.jpg",
        alt: "Bedroom with white bedding and bedside table",
      },
      {
        src: "/media/properties/sjr-verity-08.jpg",
        alt: "Bedroom with built-in wardrobe, bed and balcony view",
      },
      {
        src: "/media/properties/sjr-verity-09.jpg",
        alt: "Bedroom with dark wardrobe and balcony door",
      },
      {
        src: "/media/properties/sjr-verity-10.jpg",
        alt: "Bathroom with pink tiles, toilet and basin",
      },
      {
        src: "/media/properties/sjr-verity-11.jpg",
        alt: "Bathroom with beige tiles, basin and toilet",
      },
      {
        src: "/media/properties/sjr-verity-12.jpg",
        alt: "Bathroom with patterned blue feature wall and water heater",
      },
      { src: "/media/properties/sjr-verity-13.jpg", alt: "Utility area with washing machine" },
      {
        src: "/media/properties/sjr-verity-14.jpg",
        alt: "Balcony with terracotta floor and railing, view of trees and buildings",
      },
    ],
  },
  {
    slug: "prestige-mayberry",
    name: "Prestige Mayberry",
    area: "Whitefield",
    location: "Whitefield, Bengaluru",
    img: "/media/properties/prestige-mayberry-04.jpg",
    tags: [
      "4 BHK",
      "Independent villa",
      "3,150 sq ft",
      "2 covered parking",
      "₹1,75,000 / month",
      "6 months’ deposit",
      "From 15 Dec 2026",
      "Private viewings",
    ],
    badge: "Available for Rent",
    galleryPosition: "center 35%",
    shortDescription:
      "Rent a 4-bedroom, 3,150 sq ft villa at Prestige Mayberry in Whitefield, Bengaluru. ₹1.75 lakh per month, available from 15 December 2026.",
    summary:
      "Villa 56 is a 3,150 sq ft, 4-bedroom independent villa in Prestige Mayberry: a quiet, gated community of 166 villas across 20 landscaped acres, minutes from ITPL and the Whitefield tech parks. Ideal for families and corporate leases, managed end-to-end by YoFo Homes.",
    highlights: [
      "Quiet gated community of 166 villas across ~20 landscaped acres",
      "Sunlit living and dining space with tall windows, deck lounge and private garden sit-out",
      "Spacious kitchen with central island and direct garden access",
      "Upstairs family lounge and roomy bedrooms with wooden wardrobes and balconies",
      "Residents-only clubhouse: swimming pool, tennis, badminton and squash courts, gym and billiards",
      "24/7 gated security, power backup and 2 covered parking bays",
      "Close to ITPL, Whitefield tech parks, Brookefield and Old Airport Road",
      "Private viewings by appointment; managed end-to-end by YoFo Homes with documented handover",
    ],
    facts: [
      { label: "Configuration", value: "4 BHK (Villa 56)" },
      { label: "Type", value: "Independent villa" },
      { label: "Area", value: "3,150 sq ft" },
      { label: "Parking", value: "2 covered" },
      { label: "Rent", value: "₹1,75,000 / month" },
      { label: "Deposit", value: "6 months’ rent" },
      { label: "Available", value: "15 December 2026" },
      { label: "Viewing", value: "Private viewing by appointment" },
      { label: "Lease", value: "Families & corporate leases" },
      { label: "Location", value: "Whitefield, Bengaluru" },
    ],
    gallery: [
      {
        src: "/media/properties/prestige-mayberry-01.jpg",
        alt: "Front exterior of Villa 56 with red brick cladding, covered parking and landscaped hedge",
      },
      {
        src: "/media/properties/prestige-mayberry-02.jpg",
        alt: "Front entrance doorway framed by red brick facade and greenery",
      },
      {
        src: "/media/properties/prestige-mayberry-03.jpg",
        alt: "Entrance foyer with wooden display shelves and glass-panel front door",
      },
      {
        src: "/media/properties/prestige-mayberry-04.jpg",
        alt: "Living room with sandstone accent wall, leather sofas, coffee table and wooden TV unit",
      },
      {
        src: "/media/properties/prestige-mayberry-06.jpg",
        alt: "Open living and dining space with carved wooden puja mandir and patio doors",
      },
      {
        src: "/media/properties/prestige-mayberry-07.jpg",
        alt: "Dining room with wooden table, carved puja mandir and glass sliding doors to the garden",
      },
      {
        src: "/media/properties/prestige-mayberry-08.jpg",
        alt: "Kitchen with central island, dark cabinetry, granite counters and glass garden doors",
      },
      {
        src: "/media/properties/prestige-mayberry-09.jpg",
        alt: "Kitchen view showing refrigerator, island counter and glass-front crockery cabinet",
      },
      {
        src: "/media/properties/prestige-mayberry-11.jpg",
        alt: "Covered deck lounge with cane seating, slatted wood accent wall and indoor plants",
      },
      {
        src: "/media/properties/prestige-mayberry-12.jpg",
        alt: "Private garden sit-out with wicker armchairs overlooking landscaped trees",
      },
      {
        src: "/media/properties/prestige-mayberry-13.jpg",
        alt: "Upstairs family lounge with reclining leather sofa, cove lighting and artwork",
      },
      {
        src: "/media/properties/prestige-mayberry-15.jpg",
        alt: "Master bedroom with wood-coffered ceiling, double bed, seating nook and garden balcony",
      },
      {
        src: "/media/properties/prestige-mayberry-17.jpg",
        alt: "Master bedroom showing wooden wardrobes, wood flooring and recessed ceiling lights",
      },
      {
        src: "/media/properties/prestige-mayberry-18.jpg",
        alt: "Master bedroom wardrobe wall with full-height wooden closets and study nook",
      },
      {
        src: "/media/properties/prestige-mayberry-19.jpg",
        alt: "Master bedroom balcony with seating overlooking palm trees and community greenery",
      },
      {
        src: "/media/properties/prestige-mayberry-20.jpg",
        alt: "Second bedroom with double bed, large window, air conditioner and green accent wall",
      },
      {
        src: "/media/properties/prestige-mayberry-21.jpg",
        alt: "Third bedroom with blue feature wall, double bed and wide window",
      },
      {
        src: "/media/properties/prestige-mayberry-22.jpg",
        alt: "Master bathroom with built-in bathtub, beige marble tiles, basin and framed mirror",
      },
      {
        src: "/media/properties/prestige-mayberry-23.jpg",
        alt: "Bathroom with dark stone tiles, countertop basin, mirror and glass shower enclosure",
      },
      {
        src: "/media/properties/prestige-mayberry-24.jpg",
        alt: "Upper stair landing with stone-cladded accent wall and recessed display niches",
      },
      {
        src: "/media/properties/prestige-mayberry-25.jpg",
        alt: "Marble staircase with wooden handrail leading to the upper level",
      },
      {
        src: "/media/properties/prestige-mayberry-26.jpg",
        alt: "Terrace view over lush palms and neighboring Prestige Mayberry villas",
      },
      {
        src: "/media/properties/prestige-mayberry-27.jpg",
        alt: "Tree-lined internal avenue inside the gated Prestige Mayberry community",
      },
      {
        src: "/media/properties/prestige-mayberry-28.jpg",
        alt: "Quiet landscaped driveway lined with hedges and independent villas in Prestige Mayberry",
      },
    ],
  },
];
