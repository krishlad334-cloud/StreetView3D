import { DroneStageMeta, PortfolioProject, ServiceItem } from "@/types";

export const DRONE_STAGES: DroneStageMeta[] = [
  {
    id: "aerial-arrival",
    index: "00",
    label: "Aerial Exterior",
    category: "Architectural Overview",
    headline: "DESIGN BEYOND IMAGINATION",
    description:
      "Soaring above the cantilevered residence and reflecting pool before gliding through the main glass entrance and central hallway.",
    highlights: ["Aerial Facade", "Pivot Glass Portal", "Infinity Pool"],
    materials: ["Roman Travertine", "Bronze Glazing", "Cedar Soffits"],
    scrollStart: 0.0,
    scrollEnd: 0.1,
    align: "left",
  },
  {
    id: "living-room",
    index: "01",
    label: "Living Room",
    category: "Signature Salon",
    headline: "THE ART OF LIVING",
    description:
      "Double-height living room combining custom bouclé seating, sculpted travertine tables, marble flooring, and warm fluted walnut reliefs.",
    highlights: ["L-Shaped Bouclé Sofa", "Coffered Chandelier", "Floor-to-Ceiling Drapery"],
    materials: ["Calacatta Marble", "Fluted Walnut", "2700K Cove Lighting", "Belgian Linen"],
    scrollStart: 0.1,
    scrollEnd: 0.22,
    align: "left",
  },
  {
    id: "drawing-room",
    index: "02",
    label: "Drawing Room",
    category: "Formal Reception",
    headline: "TIMELESS RECEPTION",
    description:
      "Elegant formal drawing salon featuring symmetrical emerald-slate sofas, a sculpted marble fireplace mantel, molded walls, and tiered brass lighting.",
    highlights: ["Linear Hearth Mantel", "Decorative Wainscoting", "Crystal-Brass Chandelier"],
    materials: ["Emerald Velvet", "Venetian Plaster", "Burnished Copper", "Silk Wool Rug"],
    scrollStart: 0.22,
    scrollEnd: 0.34,
    align: "right",
  },
  {
    id: "kitchen",
    index: "03",
    label: "Kitchen",
    category: "Culinary Atelier",
    headline: "FUNCTION MEETS BEAUTY",
    description:
      "Modern modular kitchen engineered around a monolithic waterfall marble island, matte charcoal millwork, and backlit glass pantry storage.",
    highlights: ["Waterfall Stone Island", "Integrated Oven Tower", "Glass Pantry"],
    materials: ["Calacatta Quartzite", "Matte Charcoal", "Brushed Brass", "Smoked Glass"],
    scrollStart: 0.34,
    scrollEnd: 0.47,
    align: "right",
  },
  {
    id: "dining-room",
    index: "04",
    label: "Dining Room",
    category: "Entertaining Pavilion",
    headline: "MADE FOR MOMENTS",
    description:
      "Refined dining room anchored by a sculpted oval marble pedestal table, six upholstered chairs, ring chandeliers, and framed gallery art.",
    highlights: ["Oval Marble Table", "Ring Brass Pendants", "Gallery Sideboard"],
    materials: ["Honed Marble", "Smoked Walnut", "Upholstered Linen", "Gold-Leaf Art"],
    scrollStart: 0.47,
    scrollEnd: 0.59,
    align: "left",
  },
  {
    id: "bedroom",
    index: "05",
    label: "Bedroom",
    category: "Private Sanctuary",
    headline: "YOUR PERSONAL SANCTUARY",
    description:
      "Ascending the floating oak staircase into the upper master bedroom with a channeled wing headboard, warm wood floor, and glass walk-in wardrobe.",
    highlights: ["King Sanctuary Bed", "Smoked Glass Wardrobe", "Recessed Tray Ceiling"],
    materials: ["Wide-Plank Oak", "Cashmere Upholstery", "Roman Travertine", "Warm Sconces"],
    scrollStart: 0.59,
    scrollEnd: 0.72,
    align: "left",
  },
  {
    id: "gaming-room",
    index: "06",
    label: "Gaming Room",
    category: "Futuristic Entertainment",
    headline: "NEXT-GEN IMMERSION",
    description:
      "Acoustic nocturnal gaming lounge featuring 3D geometric sound panels, dual cyan-and-violet RGB strips, triple curved monitors, and liquid-cooled PC.",
    highlights: ["Triple Monitor Rig", "3D Acoustic Panels", "RGB Lighting & Esports Chair"],
    materials: ["Nero Marquina", "Carbon Fiber Desk", "Tempered Glass", "Addressable RGB"],
    scrollStart: 0.72,
    scrollEnd: 0.84,
    align: "right",
  },
  {
    id: "home-office",
    index: "07",
    label: "Home Office",
    category: "Executive Study",
    headline: "CLARITY & FOCUS",
    description:
      "Minimal luxury study room crafted with a smoked-oak and travertine executive desk, floor-to-ceiling backlit bookshelves, and reading lounge.",
    highlights: ["Monolith Studio Desk", "Backlit Library Wall", "Linear Copper Pendant"],
    materials: ["Smoked Oak", "Saddle Leather", "Honed Travertine", "Brushed Copper"],
    scrollStart: 0.84,
    scrollEnd: 1.0,
    align: "left",
  },
];

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    title: "Residential Interior Design",
    slug: "residential-interior-design",
    shortDescription:
      "Bespoke full-home environments crafted around proportion, natural light, and timeless materiality.",
    description:
      "From architectural space planning to custom millwork and curated art placement, our residential studio shapes sanctuaries that elevate daily living.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    features: ["Spatial Architecture", "Custom Millwork", "Material Curation"],
    order: 1,
    active: true,
  },
  {
    title: "Commercial Interior Design",
    slug: "commercial-interior-design",
    shortDescription:
      "High-impact hospitality, gallery, and flagship retail interiors engineered for memorable brand presence.",
    description:
      "We translate brand identity into spatial choreography, combining acoustic mastery, architectural lighting, and durable luxury finishes.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    features: ["Brand Storytelling", "Lighting Choreography", "Acoustic Engineering"],
    order: 2,
    active: true,
  },
  {
    title: "Luxury Home Design",
    slug: "luxury-home-design",
    shortDescription:
      "Private villas, penthouses, and estates executed with museum-grade stone, rare timbers, and sculptural lighting.",
    description:
      "Tailored for discerning homeowners, our luxury estates integrate smart architectural automation with handcrafted artisanal finishes.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    features: ["Estate Architecture", "Bookmatched Marble", "Bespoke Furnishings"],
    order: 3,
    active: true,
  },
  {
    title: "Modular Kitchen Design",
    slug: "modular-kitchen-design",
    shortDescription:
      "Sculptural culinary islands, concealed storage systems, and seamless European-grade cabinetry.",
    description:
      "We engineer kitchens where precision ergonomics meet monolithic stone waterfalls, integrated appliances, and warm architectural task lighting.",
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80",
    features: ["Waterfall Stone Islands", "Concealed Pantry Systems", "Integrated Appliances"],
    order: 4,
    active: true,
  },
  {
    title: "Bedroom Design",
    slug: "bedroom-design",
    shortDescription:
      "Restorative private suites layered with warm woods, upholstered paneling, and tranquil cove lighting.",
    description:
      "Designed as personal retreats, every master suite balances acoustic softness, walk-in glass wardrobes, and calibrated circadian illumination.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    features: ["Custom Headboard Walls", "Walk-In Glass Wardrobes", "Warm Cove Lighting"],
    order: 5,
    active: true,
  },
  {
    title: "Living Room Design",
    slug: "living-room-design",
    shortDescription:
      "Double-height salons anchored by bespoke seating, sculpted stone tables, and architectural wall reliefs.",
    description:
      "Social gathering spaces composed around conversation flow, dramatic glazing, custom drapery, and tactile natural materials.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    features: ["Fluted Timber Panels", "Coffered Ceilings", "Curated Furniture"],
    order: 6,
    active: true,
  },
  {
    title: "Office Interior Design",
    slug: "office-interior-design",
    shortDescription:
      "Executive suites and creative studios fostering clarity, focus, and understated architectural prestige.",
    description:
      "Modern workplaces tailored with bespoke boardrooms, acoustic glass partitions, biophilic lounges, and warm minimalist materiality.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    features: ["Executive Suites", "Acoustic Partitions", "Ergonomic Luxury"],
    order: 7,
    active: true,
  },
  {
    title: "Turnkey Interior Solutions",
    slug: "turnkey-interior-solutions",
    shortDescription:
      "Single-point accountability from initial architectural concept through fabrication, procurement, and handover.",
    description:
      "Our dedicated project directors oversee contractors, artisans, MEP detailing, and site execution so your vision is delivered effortlessly.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    features: ["End-to-End Execution", "Global Procurement", "Quality Assurance"],
    order: 8,
    active: true,
  },
  {
    title: "3D Visualization and Planning",
    slug: "3d-visualization-and-planning",
    shortDescription:
      "Photorealistic architectural walkthroughs, real-time lighting studies, and spatial CAD precision.",
    description:
      "Experience every shadow, reflection, and material transition in interactive 3D before a single stone slab is cut on site.",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    features: ["Interactive 3D Tours", "Lighting Simulation", "Material Prototyping"],
    order: 9,
    active: true,
  },
];

export const FALLBACK_PORTFOLIO: PortfolioProject[] = [
  {
    title: "StreetView Horizon Villa",
    slug: "streetview-horizon-villa",
    category: "Modern Villas",
    location: "Beverly Hills, CA",
    area: "9,200 sq ft",
    year: "2026",
    client: "Private Estate Commission",
    shortDescription:
      "A cantilevered limestone and glass residence overlooking the canyon with seamless indoor-outdoor living.",
    description:
      "StreetView Horizon Villa orchestrates travertine monoliths, smoked walnut ceilings, and floor-to-ceiling bronze glazing into a tranquil multi-level sanctuary. Every room connects visually to the infinity water plane while preserving intimate warmth through indirect 2700K architectural lighting.",
    materials: ["Honed Roman Travertine", "Fluted American Walnut", "Brushed Champagne Brass", "Calacatta Oro"],
    featuredImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    ],
    featured: true,
    order: 1,
  },
  {
    title: "The Meridian Penthouse",
    slug: "the-meridian-penthouse",
    category: "Luxury Apartments",
    location: "Tribeca, New York",
    area: "5,400 sq ft",
    year: "2026",
    client: "Private Collector",
    shortDescription:
      "Skyline penthouse pairing Venetian plaster walls with custom bouclé salons and gallery-grade illumination.",
    description:
      "Occupying the entire 48th floor, The Meridian Penthouse frames sweeping Hudson River views through minimalist steel mullions. We introduced curved oak millwork, recessed ceiling coves, and sculptural Italian stone furniture to create gallery serenity above the city.",
    materials: ["Venetian Plaster", "White Oak Chevron", "Nero Marquina Marble", "Belgian Linen"],
    featuredImage:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
    ],
    featured: true,
    order: 2,
  },
  {
    title: "Sora Culinary Atelier",
    slug: "sora-culinary-atelier",
    category: "Kitchen",
    location: "Zurich, Switzerland",
    area: "1,150 sq ft",
    year: "2025",
    client: "Sora Residence",
    shortDescription:
      "Monolithic Taj Mahal quartzite island paired with pocket-door walnut pantry walls and brass linear lighting.",
    description:
      "Designed as the architectural heart of a lakeside residence, the Sora Culinary Atelier conceals heavy prep zones behind floor-to-ceiling fluted walnut pocket doors, leaving a serene sculpted quartzite island at center stage.",
    materials: ["Taj Mahal Quartzite", "Smoked Walnut", "Patinaed Brass", "Smoked Bronze Glass"],
    featuredImage:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=80",
    ],
    featured: true,
    order: 3,
  },
  {
    title: "Nocturne Master Sanctuary",
    slug: "nocturne-master-sanctuary",
    category: "Bedroom",
    location: "Milan, Italy",
    area: "1,650 sq ft",
    year: "2025",
    client: "Palazzo Brera Suite",
    shortDescription:
      "A calm nocturnal suite featuring channeled cashmere headboards, ribbed wood paneling, and glass dressing rooms.",
    description:
      "Balancing historic Milanese proportions with contemporary restraint, Nocturne Master Sanctuary wraps the sleeping zone in acoustic linen, warm oak flooring, and bespoke backlit bronze-glass wardrobes.",
    materials: ["Cashmere Bouclé", "Brushed Oak", "Smoked Glass", "Alabaster Sconces"],
    featuredImage:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1400&q=80",
    ],
    featured: false,
    order: 4,
  },
  {
    title: "Kanso Courtyard Residence",
    slug: "kanso-courtyard-residence",
    category: "Residential",
    location: "Austin, Texas",
    area: "6,100 sq ft",
    year: "2025",
    client: "Private Family Residence",
    shortDescription:
      "Warm organic minimalism organized around a tranquil olive tree courtyard and travertine dining pavilion.",
    description:
      "Kanso Courtyard Residence celebrates tactile restraint—limewash walls, custom oak dining tables, and recessed shadow-gap ceilings create effortless continuity between interior rooms and shaded limestone terraces.",
    materials: ["Limestone Slab", "White Oak", "Raw Linen", "Architectural Concrete"],
    featuredImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
    ],
    featured: false,
    order: 5,
  },
  {
    title: "Vespera Capital Headquarters",
    slug: "vespera-capital-headquarters",
    category: "Office",
    location: "Mayfair, London",
    area: "11,000 sq ft",
    year: "2026",
    client: "Vespera Capital Partners",
    shortDescription:
      "Executive investment headquarters combining private library lounges with acoustic glass boardrooms.",
    description:
      "Replacing corporate sterility with residential hospitality, Vespera Capital features fluted walnut reception portals, travertine coffee bars, and whisper-quiet glass meeting pavilions.",
    materials: ["Acoustic Bronze Glazing", "Saddle Leather", "Walnut Millwork", "Pietra Grey Marble"],
    featuredImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    ],
    featured: false,
    order: 6,
  },
  {
    title: "Maison Solenne Flagship",
    slug: "maison-solenne-flagship",
    category: "Commercial",
    location: "Paris, France",
    area: "4,800 sq ft",
    year: "2025",
    client: "Maison Solenne",
    shortDescription:
      "Sculptural luxury boutique featuring travertine plinths, arched plaster alcoves, and museum-grade lighting.",
    description:
      "Maison Solenne was conceived as an intimate Parisian salon rather than a retail store, welcoming guests through carved limestone portals into softly illuminated display galleries.",
    materials: ["Carved Limestone", "Champagne Brass", "Marmorino Plaster", "Silk Velvet"],
    featuredImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
    ],
    featured: false,
    order: 7,
  },
];

export const DESIGN_PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation",
    subtitle: "Discovery & Architectural Brief",
    description:
      "Private dialogue to understand your lifestyle, architectural context, spatial ambitions, timeline, and investment parameters.",
  },
  {
    step: "02",
    title: "Concept & Planning",
    subtitle: "Spatial Choreography",
    description:
      "Circulation studies, architectural zoning, ceiling geometry, and mood direction establishing the visual soul of the residence.",
  },
  {
    step: "03",
    title: "3D Visualization",
    subtitle: "Immersive Spatial Walkthroughs",
    description:
      "Photorealistic 3D modeling, daylight calibration, and virtual drone fly-throughs so every proportion is validated before build.",
  },
  {
    step: "04",
    title: "Material Selection",
    subtitle: "Stone, Timber & Craft",
    description:
      "Hand-selecting natural stone slabs, custom fluted veneers, textiles, architectural hardware, and bespoke luminaire schedules.",
  },
  {
    step: "05",
    title: "Execution",
    subtitle: "Turnkey Craftsmanship",
    description:
      "Precision site supervision, millwork fabrication, MEP integration, and rigorous quality audits across every craft discipline.",
  },
  {
    step: "06",
    title: "Final Handover",
    subtitle: "Styling & White-Glove Reveal",
    description:
      "Fine art installation, bespoke styling, lighting scene programming, and seamless key handover ready for immediate living.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Walking through the 3D drone simulation before construction gave us absolute clarity. The finished villa surpassed every expectation—every marble seam and cove light feels effortless.",
    author: "Elena & Marcus Vance",
    role: "Private Villa Owners",
    project: "StreetView Horizon Villa • Beverly Hills",
  },
  {
    quote:
      "StreetView transformed our Tribeca penthouse into a serene gallery above the Manhattan skyline. Devang Mistry's mastery of proportion, timber acoustics, and restraint is unmatched.",
    author: "Julian Thorne",
    role: "Art Collector & Managing Partner",
    project: "The Meridian Penthouse • New York",
  },
  {
    quote:
      "From the monolithic quartzite island to the concealed walnut pantry, our kitchen functions like a Michelin atelier while feeling effortlessly sculptural.",
    author: "Claire & Henrik Lindqvist",
    role: "Residence Commission",
    project: "Sora Culinary Atelier • Zurich",
  },
];
