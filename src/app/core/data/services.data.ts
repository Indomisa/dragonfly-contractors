export interface ServiceInfo {
  slug: string;
  name: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  heroTagline: string;
  intro: string[];
  whatWeDo: string[];
  whyChooseUs: string[];
  icon: string;
}

export const SERVICES: ServiceInfo[] = [
  {
    slug: 'renovations',
    name: 'Renovations',
    shortDescription: 'Practical upgrades and refurbishments for homes, units and managed properties.',
    metaTitle: 'Renovations in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Residential and commercial renovations across Gauteng. Dragonfly Contractors plans and executes refurbishment work with minimal disruption to occupied properties.',
    heroTagline: 'Renovations that respect a live, occupied site',
    intro: [
      'Most of our renovation work happens in properties that are still lived in or operated day to day — apartments, complexes, offices and retail units. That changes how a renovation needs to be run: work is sequenced, protected and cleaned up so residents, tenants and staff are disrupted as little as possible.',
      'We scope the job properly up front, price it in plain terms, and coordinate every trade needed to finish it — so you deal with one contractor instead of chasing five.',
    ],
    whatWeDo: [
      'Unit and apartment refurbishments (kitchens, bathrooms, flooring, finishes)',
      'Office and retail space upgrades',
      'Common area and clubhouse renovations for managed complexes',
      'Partial and full property refurbishments',
      'Coordination of multiple trades under one point of contact',
    ],
    whyChooseUs: [
      'Experience renovating occupied residential buildings since 2010',
      'Clear scopes and pricing before work starts',
      'One contractor managing all trades on the job',
      'Site left clean and safe at the end of every working day',
    ],
    icon: 'renovation',
  },
  {
    slug: 'painting',
    name: 'Painting',
    shortDescription: 'Interior and exterior painting for residential, commercial and managed properties.',
    metaTitle: 'Painting Contractors in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Professional interior and exterior painting across Gauteng — units, complexes, offices and commercial buildings. Proper prep, quality paint systems, tidy execution.',
    heroTagline: 'Painting that starts with proper preparation',
    intro: [
      'Paintwork is only as good as the preparation behind it. We treat surface prep — scraping, sanding, patching, priming and protecting against damp — as the real work, with the paint application as the finishing step.',
      'We paint everything from single units and townhouses to full complex exteriors, boundary walls and commercial buildings, matching the right paint system to the surface and exposure.',
    ],
    whatWeDo: [
      'Interior painting for homes, units and offices',
      'Exterior painting of buildings, boundary walls and perimeter fencing',
      'Complex-wide repainting programmes for body corporates and managing agents',
      'Surface preparation, crack repair and damp treatment before painting',
      'Roof and gutter painting',
    ],
    whyChooseUs: [
      'Proper prep work, not just a quick coat over existing problems',
      'Experience quoting and executing large, multi-unit repaint projects',
      'Careful masking and protection of occupied areas and neighbouring surfaces',
      'Consistent, tidy finish signed off before we consider the job done',
    ],
    icon: 'painting',
  },
  {
    slug: 'plumbing',
    name: 'Plumbing',
    shortDescription: 'Responsive plumbing repairs and maintenance for homes, complexes and commercial sites.',
    metaTitle: 'Plumbing Repairs & Maintenance in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Plumbing repairs, leak detection, geyser work and maintenance plumbing for residential, commercial and managed properties across Gauteng.',
    heroTagline: 'Plumbing repairs that get to the actual cause',
    intro: [
      'Leaks, blockages and geyser failures cause damage fast, especially in multi-unit buildings where one problem can affect several units. We respond quickly, diagnose the actual source of the problem, and fix it properly rather than patching symptoms.',
      'For managing agents and body corporates, we also handle scheduled plumbing maintenance to catch problems before they become emergencies and insurance claims.',
    ],
    whatWeDo: [
      'Leak detection and repair',
      'Geyser repairs, replacements and installations',
      'Blocked drain clearing',
      'Bathroom and kitchen plumbing repairs and upgrades',
      'Scheduled plumbing maintenance for managed properties',
    ],
    whyChooseUs: [
      'Fast response for urgent leaks and burst pipes',
      'Clear explanation of the cause, not just the fix',
      'Comfortable working in occupied units with minimal disruption',
      'Experience with the specific plumbing issues common to older apartment blocks',
    ],
    icon: 'plumbing',
  },
  {
    slug: 'paving',
    name: 'Paving',
    shortDescription: 'Driveway, walkway and outdoor paving installation and repair.',
    metaTitle: 'Paving Contractors in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Paving installation and repair for driveways, walkways, parking areas and common outdoor areas in Gauteng homes, complexes and commercial properties.',
    heroTagline: 'Paving built to handle real foot and vehicle traffic',
    intro: [
      'Paving that fails early is almost always a base preparation problem. We compact and prepare the base properly before laying, so the surface holds up under vehicles, foot traffic and Gauteng\'s seasonal rain.',
      'We handle everything from single driveways to full parking areas and walkways across managed complexes and business parks.',
    ],
    whatWeDo: [
      'Driveway paving installation and repair',
      'Walkway and pathway paving',
      'Parking area paving for complexes and commercial sites',
      'Re-bedding and repair of sunken or uneven paving',
      'Edging, drainage falls and stormwater considerations',
    ],
    whyChooseUs: [
      'Base preparation treated as seriously as the visible finish',
      'Experience with common-area and parking paving at scale',
      'Practical repairs for sunken, cracked or uneven existing paving',
      'Clean site handover once work is complete',
    ],
    icon: 'paving',
  },
  {
    slug: 'fencing',
    name: 'Fencing',
    shortDescription: 'Perimeter fencing, palisade and security fencing installation and repair.',
    metaTitle: 'Fencing & Perimeter Security Repairs in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Fencing installation and repair for residential, commercial and managed properties in Gauteng, including palisade, security and boundary fencing.',
    heroTagline: 'Perimeter fencing that holds up as security infrastructure',
    intro: [
      'On managed and commercial properties, fencing is part of the security perimeter, not just a boundary line. We install and repair fencing with that in mind — solid posts, proper tensioning, and repairs that restore the fence to full working condition rather than a cosmetic patch.',
      'We work on everything from residential boundary fencing to palisade and security fencing for complexes and business parks.',
    ],
    whatWeDo: [
      'Palisade and security fencing installation and repair',
      'Boundary wall fencing for residential properties',
      'Complex and business park perimeter fencing maintenance',
      'Gate and access point repairs',
      'Post replacement, straightening and re-tensioning',
    ],
    whyChooseUs: [
      'Understands fencing as part of a property\'s security setup',
      'Repairs assessed for structural soundness, not just appearance',
      'Experience maintaining perimeter fencing for managed estates',
      'Responsive turnaround on damage and break-in repairs',
    ],
    icon: 'fencing',
  },
  {
    slug: 'waterproofing',
    name: 'Waterproofing',
    shortDescription: 'Roof, balcony and wall waterproofing to stop leaks at the source.',
    metaTitle: 'Waterproofing Contractors in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Waterproofing for roofs, balconies, flat roofs and walls across Gauteng — diagnosing the source of leaks and applying lasting waterproofing solutions.',
    heroTagline: 'Waterproofing that finds where the water is actually getting in',
    intro: [
      'Water finds the path of least resistance, which is rarely where the damp patch shows up. Before we apply any waterproofing system, we trace the leak back to its actual source — a cracked flashing, a failed membrane, a blocked drain outlet — so the fix lasts.',
      'This is one of the most common problems we\'re called out for in apartment blocks and complexes, particularly on flat roofs, balconies and parapet walls.',
    ],
    whatWeDo: [
      'Flat roof waterproofing',
      'Balcony and terrace waterproofing',
      'Parapet wall and flashing repairs',
      'Damp diagnosis and wall waterproofing',
      'Gutter and drainage repairs contributing to water ingress',
    ],
    whyChooseUs: [
      'Diagnoses the actual leak source before quoting a fix',
      'Familiar with the recurring waterproofing failure points in older apartment buildings',
      'Uses proven waterproofing systems suited to the surface and exposure',
      'Follow-up checks after heavy rain where needed',
    ],
    icon: 'waterproofing',
  },
  {
    slug: 'roofing',
    name: 'Roofing',
    shortDescription: 'Roof repairs, maintenance and replacement for residential and commercial buildings.',
    metaTitle: 'Roofing Repairs in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Roof repairs, maintenance and replacement work for homes, complexes and commercial buildings across Gauteng, including tiled, sheeting and flat roofs.',
    heroTagline: 'Roof repairs that address the whole roof, not just the leak',
    intro: [
      'A leaking roof is usually a symptom of a few small problems — a cracked tile, lifted flashing, worn sealant, rusted sheeting — rather than one obvious cause. We inspect the full roof area before repairing, so we\'re not back on site for the same leak a few months later.',
      'We handle tiled roofs, IBR and corrugated sheeting, and flat roof structures across residential complexes and commercial buildings.',
    ],
    whatWeDo: [
      'Roof leak repairs and tile replacement',
      'Sheeting roof repairs and replacement',
      'Flashing, ridge cap and gutter repairs',
      'Roof maintenance programmes for managed complexes',
      'Storm damage assessment and repair',
    ],
    whyChooseUs: [
      'Full-roof inspection approach rather than spot-fixing the visible leak',
      'Experience with the roof types common across Gauteng housing stock',
      'Storm damage repair experience',
      'Safe, insured work at height',
    ],
    icon: 'roofing',
  },
  {
    slug: 'carpentry',
    name: 'Carpentry',
    shortDescription: 'Custom and repair carpentry for doors, boards, built-in units and structures.',
    metaTitle: 'Carpentry Services in Gauteng | Dragonfly Contractors',
    metaDescription:
      'Carpentry repairs and custom woodwork for homes, complexes and commercial properties in Gauteng — doors, frames, built-in units, decking and structural timber work.',
    heroTagline: 'Carpentry work that fits properly and lasts',
    intro: [
      'From a single door that no longer closes properly to built-in cupboards, decking and timber repairs, our carpentry work is fitted to the actual space rather than forced to a standard size. That attention shows in how well it holds up over time.',
      'We handle both repair carpentry (doors, frames, boards, fascias) and built-in or custom joinery for renovation projects.',
    ],
    whatWeDo: [
      'Door and door frame repairs and replacement',
      'Built-in cupboards, shelving and joinery',
      'Decking construction and repair',
      'Fascia board and timber structure repairs',
      'General structural and finishing carpentry',
    ],
    whyChooseUs: [
      'Work measured and fitted to the actual space, not off-the-shelf sizing',
      'Comfortable with both repair jobs and custom builds',
      'Coordinates with painting and finishing trades for a complete result',
      'Solid, functional joinery built to be used, not just to look good',
    ],
    icon: 'carpentry',
  },
  {
    slug: 'general-repairs',
    name: 'General Repairs & Maintenance',
    shortDescription: 'Ongoing multi-trade maintenance and ad-hoc repairs for residential and commercial properties.',
    metaTitle: 'General Property Maintenance & Repairs in Gauteng | Dragonfly Contractors',
    metaDescription:
      'General repairs and multi-trade property maintenance for residential, commercial and managed properties across Gauteng — one contractor for the full maintenance list.',
    heroTagline: 'One contractor for the maintenance list that never seems to end',
    intro: [
      'Every property has an ongoing list of small and medium repairs — a sticking door, a cracked tile, a leaking tap, loose guttering — that individually don\'t need a specialist but collectively take real coordination to get done. This is where most of our work with managing agents and property owners actually happens.',
      'We take on that maintenance list as a whole, either as once-off call-outs or as a standing arrangement for managed properties, so you\'re not sourcing a different contractor for every small job.',
    ],
    whatWeDo: [
      'Scheduled and ad-hoc maintenance for managed residential and commercial properties',
      'General repairs across multiple trades on a single call-out',
      'Pre-sale and move-in/move-out repair punch lists',
      'Common area and facilities upkeep for body corporates',
      'Emergency call-outs for urgent repair issues',
    ],
    whyChooseUs: [
      'Since 2010, built specifically around live, occupied properties',
      'One point of contact across painting, plumbing, carpentry, roofing and more',
      'Established relationships with managing agents and property portfolios',
      'Responsive service and professional conduct on every job',
    ],
    icon: 'repairs',
  },
];

export function getServiceBySlug(slug: string): ServiceInfo | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
