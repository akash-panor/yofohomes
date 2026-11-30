export const journeys = [
  {
    id: "owner",
    label: "Owner Onboarding",
    headline: "From property to peace of mind.",
    steps: [
      {
        title: "Assess",
        text: "Tell us about your property. We evaluate the asset, location, rental potential and eligibility.",
        meta: "Day 1–3",
      },
      {
        title: "Structure",
        text: "We recommend the right model. Rent, tenure, settlement cycle, deposit and responsibilities, clearly defined.",
        meta: "Day 4–7",
      },
      {
        title: "Onboard",
        text: "YoFo pays you the 3-month upfront deposit and the property enters the YoFo management system. Protection documentation is validated.",
        meta: "Day 7–10",
      },
      {
        title: "Manage",
        text: "We take over: tenant sourcing, screening, rent collection, maintenance, inspections, compliance and support.",
        meta: "Ongoing",
      },
      {
        title: "Earn",
        text: "Settlements land per your agreement. Where wealth integration applies, eligible capital works in the background.",
        meta: "Monthly",
      },
      {
        title: "Enjoy",
        text: "You retain ownership. We take care of the complexity. That’s Your Own Freedom.",
        meta: "Always",
      },
    ],
  },
  {
    id: "tenant",
    label: "Tenant Journey",
    headline: "A better way in, by design.",
    steps: [
      {
        title: "Find the home",
        text: "Tell us what you want. We match you to a YoFo-managed home, with no broker maze.",
        meta: "Step 01",
      },
      {
        title: "Choose your way in",
        text: "Standard, Invest, or Finance. Pick the path that fits your rent and deposit.",
        meta: "Step 02",
      },
      {
        title: "Move in",
        text: "Agreement, onboarding, keys. Clean documentation, clear terms, zero surprises.",
        meta: "Step 03",
      },
      {
        title: "Live supported",
        text: "Responsive maintenance and a relationship team that stays with you after you settle.",
        meta: "Always",
      },
    ],
  },
  {
    id: "bhumipe",
    label: "How BHuME Pay Works",
    headline: "Idle deposit to working capital.",
    steps: [
      {
        title: "Deposit lands",
        text: "The deposit sitting with your property is placed with BHuME Pay, instead of sitting idle.",
        meta: "Stage 01",
      },
      {
        title: "Backed by land",
        text: "Capital is allocated against curated, real land assets, tangible value underneath every rupee.",
        meta: "Stage 02",
      },
      {
        title: "It earns",
        text: "The deployed capital generates an indicative ~1.67% monthly, roughly 20% over a year.*",
        meta: "Stage 03",
      },
      {
        title: "Credited monthly",
        text: "Earnings accrue automatically, every month, for as long as you’re with YoFo. Nothing to track or manage.",
        meta: "Stage 04",
      },
      {
        title: "Returned intact",
        text: "When the tenancy ends, the deposit is settled per the agreement, and the earnings stay yours.",
        meta: "Stage 05",
      },
    ],
  },
];

export const depositEarnings = {
  eyebrow: "Deposit Earnings",
  paras: [
    "Every property owner already has a deposit just sitting idle which has to be returned back to the tenant when they move out. You can now earn an extra passive income instead of having the money that would otherwise just sit there, waiting to be returned. Through BHuME Pay, our trusted asset-backed investment partner, that same deposit goes to work for you instead: earning up to 1.67% every month, roughly 20% over a year*, completely separate from your rent.",
    "For comparison, most savings accounts earn a few percent a year. Your YoFo deposit, through BHuME Pay, earns several times that, automatically, with nothing for you to track or manage. Full structure, terms and risk details are on the BHuME Pay website.",
  ],
  closing:
    "That’s not small change. For many owners, it’s the difference between a rent cheque, and a rent cheque plus a family holiday, a year of school fees, or a healthy addition to savings, every single year.",
  effortless:
    "And you don’t have to do anything to make it happen. The moment your deposit lands with BHuME Pay, it starts earning automatically, every month, for as long as you’re with YoFo.",
  footnote:
    "*Illustrative figures based on indicative returns. Actual deposit and earnings depend on your specific property and agreement.",
};

export const BHUME_MONTHLY_RATE = 0.0167;

export const SAVINGS_MONTHLY_RATE = 0.03;

export const tenantSolutions = {
  eyebrow: "For Tenants",
  title: "Love the home. Not the numbers?",
  question: "What’s stopping you from moving in?",
  solutions: [
    {
      id: "standard",
      tag: "Solution 01 · YoFo Standard Deposit Plan",
      title: "Simple when it’s simple.",
      text: "The classic route: pay the standard deposit and rent, and move straight in. Everything is handled professionally so you never chase paperwork or vendors.",
      steps: [
        "Pay the standard deposit and first month’s rent.",
        "We complete documentation, verification and the agreement.",
        "Move in. Maintenance and support stay with us throughout.",
      ],
      cta: "Proceed with Standard",
    },
    {
      id: "invest",
      tag: "Solution 02 · YoFo Earning through BHuME Pay Investment Plan",
      title: "Make your money work alongside your home.",
      text: "Instead of letting your deposit sit idle, an eligible amount is placed with BHuME Pay, our land asset-backed platform. The indicative earnings can offset a meaningful part of your rent every month.",
      steps: [
        "Choose an eligible amount to place with BHuME Pay.",
        "It is deployed against curated, documented land assets.",
        "Earnings accrue at an indicative ~1.67% per month (~20% a year).",
        "Use the earnings to offset your rent, or let them compound.",
      ],
      cta: "Explore BHuME Pay Invest",
    },
    {
      id: "finance",
      tag: "Solution 03 · YoFo Deposit Financing Plan",
      title: "Don’t let the deposit stop you from moving in.",
      text: "Pay only a part of the deposit upfront; the balance is financed through our lending partners and repaid in easy monthly instalments alongside your rent.",
      steps: [
        "Share a few details for a quick eligibility check.",
        "Pay a part upfront (for example ₹2L on a ₹5L deposit).",
        "Our lending partner finances the balance directly.",
        "Repay in easy EMIs bundled with your monthly rent.",
      ],
      cta: "Check my eligibility",
    },
  ],
};

export const bhumeInfo = {
  statement:
    "BHuME Pay is our trusted partner, a land asset-backed investment firm through which your deposit earns high returns. Your investment is secured against real land assets.",
  statementCta: "Full structure, terms and risk details: visit the BHuME Pay website",
  features: [
    {
      title: "Real land assets",
      text: "An underlying real-asset approach: tangible value beneath every deployment.",
    },
    {
      title: "Structured protection",
      text: "Subject to the applicable policy or contractual arrangement.",
    },
    {
      title: "Recurring income",
      text: "Designed around structured, recurring income flows.",
    },
    {
      title: "Transparency",
      text: "Clear terms, documentation and applicable conditions.",
    },
  ],
  engineStructure: [
    {
      title: "Source of capital",
      text: "The security deposit sitting with your property is placed with BHuME Pay, instead of lying idle until the tenancy ends.",
    },
    {
      title: "Backed by land",
      text: "Deployed capital is secured against curated, real land assets: tangible, documented value underneath every rupee.",
    },
    {
      title: "The yield",
      text: "The deployment generates an indicative ~1.67% every month, roughly 20% over a year, separate from your rent.",
    },
    {
      title: "Credit & settlement",
      text: "Earnings accrue automatically, every month. When the tenancy ends, the deposit is settled per the agreement and the earnings stay yours.",
    },
  ],
  note: "YoFo Homes is an independent property-management company; it is not the insurer. Any reference to BHuME Pay protection is subject to the applicable underlying policy/contract, eligibility, exclusions, limits, conditions and claims process.",
};

export const communities = [
  {
    name: "Prestige Shantiniketan",
    location: "Whitefield, Bengaluru",
    img: "/media/prestige-shantiniketan.jpg",
    tags: ["Integrated township", "2–4 BHK"],
  },
  {
    name: "Sobha City",
    location: "Thanisandra, Bengaluru",
    img: "/media/sobha-city.jpg",
    tags: ["Gated community", "2–3 BHK"],
  },
  {
    name: "Brigade Gateway",
    location: "Rajajinagar, Bengaluru",
    img: "/media/brigade-gateway.jpg",
    tags: ["City-centre enclave", "2–4 BHK"],
  },
  {
    name: "Sobha Victoria Park",
    location: "Hennur, Bengaluru",
    img: "/media/sobha-victoria-park.jpg",
    tags: ["Victorian-styled", "2–3 BHK"],
  },
  {
    name: "Purva Orient Grand",
    location: "Jayanagar, Bengaluru",
    img: "/media/purva-orient-grand.jpg",
    tags: ["Boutique high-rise", "3–4 BHK"],
  },
  {
    name: "Prestige Shantiniketan (Aerial)",
    location: "Whitefield, Bengaluru",
    img: "/media/shantiniketan-aerial.jpg",
    tags: ["100+ acre township", "Premium towers"],
  },
];

export const communitiesNote =
  "A selection of tier-1 communities across Bengaluru served by YoFo. Imagery is representative of the developments.";

export const areaGuides = {
  Whitefield: {
    area: "Whitefield",
    blurb:
      "Bengaluru’s original IT corridor: tech parks, malls and the Purple Line metro, all within minutes.",
    mapQuery: "IT parks near Whitefield, Bengaluru",
    nearby: [
      {
        name: "ITPL (International Tech Park)",
        kind: "IT Park",
        dist: "5 min",
      },
      { name: "Brigade Tech Park", kind: "IT Park", dist: "8 min" },
      { name: "EPIP Zone", kind: "IT Park", dist: "10 min" },
      { name: "Phoenix Marketcity", kind: "Mall", dist: "8 min" },
      { name: "Forum Neighbourhood Mall", kind: "Mall", dist: "6 min" },
      {
        name: "Whitefield Metro (Purple Line)",
        kind: "Metro",
        dist: "5 min",
      },
      { name: "Manipal Hospital", kind: "Hospital", dist: "7 min" },
    ],
  },
  Thanisandra: {
    area: "Thanisandra",
    blurb:
      "North Bengaluru’s growth corridor, anchored by Manyata Tech Park and fast airport access.",
    mapQuery: "Manyata Tech Park, Thanisandra, Bengaluru",
    nearby: [
      { name: "Manyata Tech Park", kind: "IT Park", dist: "5 min" },
      { name: "Karle Town Centre", kind: "Hub", dist: "8 min" },
      { name: "Elements Mall", kind: "Mall", dist: "8 min" },
      { name: "Nagawara Junction", kind: "Hub", dist: "10 min" },
      { name: "Hebbal Flyover", kind: "Hub", dist: "12 min" },
      { name: "Kempegowda Intl Airport", kind: "Hub", dist: "35 min" },
    ],
  },
  Rajajinagar: {
    area: "Rajajinagar",
    blurb:
      "A central, established address: World Trade Center, Orion Mall and Green Line metro next door.",
    mapQuery: "World Trade Center Bengaluru, Rajajinagar",
    nearby: [
      {
        name: "World Trade Center Bengaluru",
        kind: "IT Park",
        dist: "3 min",
      },
      { name: "Orion Mall", kind: "Mall", dist: "4 min" },
      {
        name: "Rajajinagar Metro (Green Line)",
        kind: "Metro",
        dist: "4 min",
      },
      { name: "ISKCON Temple", kind: "Leisure", dist: "6 min" },
      { name: "Malleshwaram Market", kind: "Hub", dist: "8 min" },
      {
        name: "Manasa / Columbia Asia Hospital",
        kind: "Hospital",
        dist: "6 min",
      },
    ],
  },
  Hennur: {
    area: "Hennur",
    blurb:
      "Leafy, fast-growing North-East corridor between Manyata Tech Park and the airport road.",
    mapQuery: "Hennur, Bengaluru",
    nearby: [
      { name: "Manyata Tech Park", kind: "IT Park", dist: "12 min" },
      { name: "Karle Town Centre", kind: "Hub", dist: "12 min" },
      { name: "Hennur Bagalur Road", kind: "Hub", dist: "4 min" },
      { name: "Elements Mall", kind: "Mall", dist: "14 min" },
      { name: "Byg Brewski Hennur", kind: "Leisure", dist: "8 min" },
      { name: "Kempegowda Intl Airport", kind: "Hub", dist: "30 min" },
    ],
  },
  Jayanagar: {
    area: "Jayanagar",
    blurb:
      "Classic South Bengaluru: tree-lined blocks, Lalbagh, and quick links to Koramangala and Electronic City.",
    mapQuery: "Jayanagar, Bengaluru",
    nearby: [
      { name: "Lalbagh Botanical Garden", kind: "Leisure", dist: "6 min" },
      { name: "Jayanagar 4th Block Complex", kind: "Hub", dist: "4 min" },
      { name: "South End Circle Metro", kind: "Metro", dist: "5 min" },
      { name: "Forum Mall, Koramangala", kind: "Mall", dist: "15 min" },
      { name: "Electronic City", kind: "IT Park", dist: "25 min" },
      { name: "Jayadeva Hospital", kind: "Hospital", dist: "8 min" },
    ],
  },
};

export const comparisonRows = [
  ["Rent halts during vacancies", "Guaranteed rent, even in vacancy, after 3-month stabilisation"],
  ["Deposit paid only after move-in", "3-month upfront deposit paid to you on signing"],
  ["Multiple brokers and vendors", "One integrated relationship"],
  ["Deposit sits idle until returned", "Deposit earns an indicative ~1.67% monthly via BHuME Pay"],
  ["Retail tenant sourcing", "Corporate-grade, verified premium tenants"],
  ["Hidden fees & reconciliation gaps", "A clean 10% transparent structure"],
  ["Unfurnished homes fetch lower rent", "Premium furnishing & styling included"],
  ["No protection on your deposit", "BHuME Pay protection layer on your deposit"],
  ["Owner manages the managers", "YoFo manages the experience"],
];

export const faqs = [
  {
    q: "What does YOFO stand for?",
    a: "Your Own Freedom. It represents the experience we aim to create for property owners: ownership without the operational burden.",
  },
  {
    q: "What properties does YoFo accept?",
    a: "YoFo focuses on premium, tier-1 residential developments. Every property is evaluated and verified before onboarding.",
  },
  {
    q: "Does YoFo guarantee rent?",
    a: "Yes. Under Assured Rental, your rent is guaranteed even in vacancy. After the initial 3-month stabilisation period, YoFo absorbs 100% of vacancy risk, per the executed agreement.",
  },
  {
    q: "What is the 1.67% monthly yield?",
    a: "Under the applicable wealth arrangement with BHuME Pay, our trusted asset-backed investment partner, eligible deployed capital earns an indicative additional yield of approximately 1.67% monthly, roughly 20% over a year. Full structure, terms and risk details are on the BHuME Pay website.",
  },
  {
    q: "What happens if my property is vacant?",
    a: "Under Assured Rental, YoFo absorbs 100% of vacancy risk after the initial 3-month stabilisation period, and your monthly payout continues uninterrupted, per the executed agreement.",
  },
  {
    q: "How much is the upfront deposit, and who pays it?",
    a: "YoFo pays you, the owner, a 3-month upfront deposit immediately upon signing, subject to the final agreement.",
  },
  {
    q: "Do I still own my property?",
    a: "Absolutely. YoFo manages the property and its rental ecosystem; ownership remains entirely with you.",
  },
  {
    q: "Is YoFo part of BHuME Pay?",
    a: "No. YoFo Homes is an independent assured-rental property-management company. BHuME Pay is our trusted partner, an asset-backed investment firm through which eligible deposits earn high returns, subject to its underlying terms.",
  },
  {
    q: "How do I get started?",
    a: "Start with a free property assessment. We evaluate your asset, validate its market positioning and recommend the appropriate YoFo model, with no obligation.",
  },
];

export const stats = [
  { value: 40, suffix: "+", label: "Homes under YoFo care" },
  {
    value: 25,
    suffix: " Cr+",
    prefix: "₹",
    label: "Assets guided through YoFo",
  },
  { value: 96, suffix: "%", label: "On-time settlement rate" },
  { value: 14, suffix: " days", label: "Average time to tenant" },
];

export const pillars = [
  {
    title: "Real Assets",
    text: "Every strategy is backed by tangible value: homes you can walk through, land you can stand on.",
  },
  {
    title: "Technology & Transparency",
    text: "Real-time dashboards, automated reporting, zero black boxes.",
  },
  {
    title: "Trust & Security",
    text: "Your property. Our responsibility. Your freedom.",
  },
];

export const storyParas = [
  "YoFo began with a simple observation: owning a premium home in India’s top cities had quietly become a second job. Between finding tenants, chasing rent, coordinating repairs and watching deposits sit idle, the asset that was meant to create freedom was doing the opposite.",
  "So we built YoFo (Your Own Freedom) as a single, accountable relationship that wraps property management, assured rentals and wealth integration into one ecosystem. Owners keep the asset and the upside; we absorb the operational weight.",
  "Today, YoFo serves owners and tenants across Bengaluru’s tier-1 communities, from Whitefield to Rajajinagar, with a simple promise: real estate is the asset; freedom is the product.",
];

export const founder = {
  name: "Poojaa Gopinath",
  role: "Director & CXO, YoFo Homes",
  quote:
    "Every key we hold carries a family’s trust. I built YoFo so that handing over your home feels like gaining a partner, not losing control. Your peace of mind is the only return I measure personally.",
  about:
    "For Poojaa, property has never been about square footage; it is about the quiet confidence of owners who know their home is cared for and their capital is working. As Director & CXO, she walks every property YoFo onboards, meets owners personally before the first agreement is signed, and reviews each month’s settlements herself. Under her leadership, YoFo pairs meticulous, hotel-grade asset care with the discipline of the BHuME Pay land-backed engine, so that every family who trusts us with a home, or moves into one, feels genuinely looked after. Her door, and her WhatsApp, stay open.",
};

export const vision = {
  eyebrow: "Our Vision",
  title: "Real estate is the asset. Freedom is the product.",
  paras: [
    "We envision a future where owning a premium home never feels like a second job, where every rupee attached to that home, including the deposit that would otherwise sit idle, works as hard as the people who earned it.",
    "Over the coming years, YoFo will grow into India’s most trusted residential ecosystem: assured rentals, professional management and land-backed wealth integration, unified under one accountable relationship, for owners and for the tenants who call these homes their own.",
  ],
};
