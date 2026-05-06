'use strict';

/* ═══════════════════════════════════════════════════════════
   WOSOL UHNW LUXURY ACCESS DIRECTORY — script.js
   Strategic research hub · Internal use only · 2026
═══════════════════════════════════════════════════════════ */

/* ─── COMPANY DATASET ─── */
const COMPANIES = [

  /* ══ PRIVATE JETS ══ */
  {
    id: 1,
    name: 'NetJets',
    category: 'jets',
    categoryLabel: 'Private Aviation',
    region: 'USA / Global',
    hq: 'Columbus, Ohio, USA',
    website: 'https://www.netjets.com',
    services: ['Fractional jet ownership', 'Jet card programs', 'On-demand charter', 'Fleet of 700+ aircraft'],
    target: 'UHNW individuals, family offices, corporations',
    membership: 'Fractional ownership shares; Marquis Jet Card (25-hr increments)',
    positioning: 'World\'s largest private aviation company. Owned by Berkshire Hathaway.',
    wosolRelevance: 'High — Premier membership aviation partner model',
    wosolLesson: 'Fractional ownership creates consistent revenue & deep client relationships. The "share" model communicates exclusivity without fixed scheduling.',
    summary: 'NetJets pioneered the fractional private jet ownership model in 1986. With 700+ aircraft and global coverage, it serves the world\'s wealthiest individuals and institutions. Known for guaranteed availability, safety standards, and long-term client relationships.',
    segment: ['UHNW', 'Family Office', 'Corporate'],
    source: 'https://www.netjets.com'
  },
  {
    id: 2,
    name: 'VistaJet',
    category: 'jets',
    categoryLabel: 'Private Aviation',
    region: 'Global (Malta HQ)',
    hq: 'Valletta, Malta',
    website: 'https://www.vistajet.com',
    services: ['Global membership program', 'On-demand charter', 'Fleet of Bombardier aircraft', 'Concierge in-flight services'],
    target: 'UHNW individuals, global executives, sovereign wealth',
    membership: 'Program membership — guaranteed hours at fixed rates; no aircraft ownership',
    positioning: 'The first truly global private aviation company. 100% fleet in silver & red livery.',
    wosolRelevance: 'Very High — membership-based aviation without ownership; aligns with WOSOL Imperial tier',
    wosolLesson: 'The "Program" replaces ownership. Clients buy guaranteed access, not assets. Discretion and consistency are the brand pillars.',
    summary: 'VistaJet operates a unique membership model where clients buy guaranteed flight hours globally without owning aircraft. Their fleet of Bombardier jets serves 187 countries with consistent brand standards, catering, and crew excellence.',
    segment: ['UHNW', 'Sovereign Wealth', 'Global Executive'],
    source: 'https://www.vistajet.com'
  },
  {
    id: 3,
    name: 'Flexjet',
    category: 'jets',
    categoryLabel: 'Private Aviation',
    region: 'USA / Europe',
    hq: 'Dallas, Texas, USA',
    website: 'https://www.flexjet.com',
    services: ['Fractional jet ownership', 'Lease programs', 'Flexjet One (ultra-luxury tier)', 'Owner Services'],
    target: 'UHNW individuals, senior executives, family offices',
    membership: 'Fractional shares; Flexjet One for top-tier access',
    positioning: 'Forbes Five-Star rated. Known for Flexjet One ultra-premium experience.',
    wosolRelevance: 'High — tiered membership model with ultra-premium tier aligns with WOSOL Premier/Imperial',
    wosolLesson: 'A distinct "ultra tier" (Flexjet One) within a membership program creates aspirational pull for standard members to upgrade.',
    summary: 'Flexjet is one of North America\'s leading fractional jet operators, recognized for five-star service standards. Their Flexjet One program represents the pinnacle of private aviation hospitality, with bespoke catering and dedicated crew teams.',
    segment: ['UHNW', 'Family Office', 'Senior Executive'],
    source: 'https://www.flexjet.com'
  },
  {
    id: 4,
    name: 'VistaJet (XO Platform)',
    category: 'jets',
    categoryLabel: 'Private Aviation',
    region: 'USA / Global',
    hq: 'New York, USA',
    website: 'https://www.flyxo.com',
    services: ['App-based on-demand charter', 'Jet card', 'Empty leg marketplace', 'Guaranteed availability'],
    target: 'HNW individuals, frequent business travelers',
    membership: 'XO Jet Cards — 25-hour blocks at locked rates',
    positioning: 'Tech-forward private aviation — the "Uber of private jets" for HNW segment',
    wosolRelevance: 'Medium — relevant for WOSOL Journeys tech-enabled aviation partnerships',
    wosolLesson: 'Digital-first access lowers friction. App-based booking increases utilization. Good model for WOSOL sub-brand aviation requests.',
    summary: 'XO (formerly JetSmarter, acquired by Vista Global) offers app-based private jet access with guaranteed availability. Positioned between charter and fractional ownership, it serves tech-savvy HNW clients seeking convenience over prestige.',
    segment: ['HNW', 'Frequent Traveler', 'Corporate'],
    source: 'https://www.flyxo.com'
  },
  {
    id: 5,
    name: 'Air Charter Service',
    category: 'jets',
    categoryLabel: 'Private Aviation',
    region: 'UK / Global (20+ offices)',
    hq: 'Surbiton, UK',
    website: 'https://www.aircharterservice.com',
    services: ['Private jet charter', 'Commercial charter', 'Cargo charter', 'Helicopter charter', '24/7 operations desk'],
    target: 'UHNW, corporate, government, sports, entertainment',
    membership: 'No standard membership — bespoke charter only',
    positioning: 'One of the world\'s largest charter brokers with 24/7 global operations',
    wosolRelevance: 'High — broker model; WOSOL can use as a white-label aviation partner',
    wosolLesson: 'A broker model enables WOSOL to offer aviation without fleet ownership — pure concierge positioning.',
    summary: 'Air Charter Service is a global aviation broker facilitating thousands of charter flights annually across private, commercial, cargo, and helicopter sectors. Their 24/7 operations desk and global network make them a reliable backend partner.',
    segment: ['UHNW', 'Corporate', 'Government', 'Entertainment'],
    source: 'https://www.aircharterservice.com'
  },
  {
    id: 6,
    name: 'Wheels Up',
    category: 'jets',
    categoryLabel: 'Private Aviation',
    region: 'USA',
    hq: 'New York, USA',
    website: 'https://wheelsup.com',
    services: ['Membership-based private aviation', 'King Air turboprops', 'On-demand jets', 'Partner network'],
    target: 'HNW individuals, business executives',
    membership: 'Connect, Core, Business memberships with annual fees + hourly rates',
    positioning: 'Democratizing private aviation through accessible membership tiers',
    wosolRelevance: 'Medium — tiered membership pricing model is instructive for WOSOL pricing architecture',
    wosolLesson: 'Tiered membership entry points (lower to premium) allow a wider funnel with defined upgrade paths.',
    summary: 'Wheels Up offers multiple membership tiers providing access to private aviation via a large network of aircraft. Their model bridges the gap between charter and fractional ownership, making private flying accessible to the upper HNW segment.',
    segment: ['HNW', 'Corporate Executive'],
    source: 'https://wheelsup.com'
  },
  {
    id: 7,
    name: 'Jetex',
    category: 'jets',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'UAE / Global (GCC Focus)',
    hq: 'Dubai, UAE',
    website: 'https://www.jetex.com',
    services: ['FBO services', 'Trip support', 'Ground handling', 'Lounges in Dubai, Abu Dhabi, Riyadh'],
    target: 'UHNW, royalty, heads of state, corporate aviation',
    membership: 'VIP lounge memberships; institutional partnerships',
    positioning: 'Premium aviation services focused on Middle East market; operator of exclusive FBOs',
    wosolRelevance: 'Very High — GCC aviation infrastructure partner; relevant to WOSOL Premium tier',
    wosolLesson: 'FBO partnerships are the physical touchpoint for UHNW aviation clients. A WOSOL-Jetex partnership could provide seamless ground experience.',
    summary: 'Jetex is a leading global aviation services provider headquartered in Dubai, operating premium FBOs and VIP terminals across the GCC and globally. Their Middle East focus and royal/UHNW client base makes them directly relevant to WOSOL.',
    segment: ['UHNW', 'Royalty', 'Corporate', 'GCC'],
    source: 'https://www.jetex.com'
  },
  {
    id: 8,
    name: 'ExecuJet',
    category: 'jets',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'Middle East / Global',
    hq: 'Zurich, Switzerland (Dubai regional HQ)',
    website: 'https://execujet.com',
    services: ['Aircraft management', 'Charter', 'FBO', 'Maintenance'],
    target: 'UHNW, corporate, institutional aviation clients',
    membership: 'Not publicly stated — fleet management model',
    positioning: 'Global aircraft management and charter specialist with strong GCC presence',
    wosolRelevance: 'High — GCC aircraft management; relevant for fleet coordination for WOSOL Imperial tier',
    wosolLesson: 'Aircraft management services allow UHNW clients to monetize owned jets when not in use — a conversation starter for WOSOL Imperial clients who own aircraft.',
    summary: 'ExecuJet (a Luxaviation company) provides aircraft management, charter, FBO, and maintenance services globally. Their Middle East operations are particularly strong, serving GCC-based private aircraft owners and charter clients.',
    segment: ['UHNW', 'Aircraft Owner', 'Corporate', 'GCC'],
    source: 'https://execujet.com'
  },
  {
    id: 9,
    name: 'Royal Jet',
    category: 'jets',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'UAE / Middle East',
    hq: 'Abu Dhabi, UAE',
    website: 'https://royaljet.com',
    services: ['VIP charter', 'Aircraft management', 'Maintenance', 'Government & diplomatic aviation'],
    target: 'Royalty, heads of state, UHNW, diplomatic missions',
    membership: 'Exclusive — by arrangement only',
    positioning: 'UAE\'s premier VIP aviation operator; royal heritage and sovereign client base',
    wosolRelevance: 'Very High — Royal Jet\'s client profile mirrors WOSOL Imperial tier perfectly',
    wosolLesson: 'Sovereign-level aviation service requires protocol awareness, discretion, and dedicated operations — all applicable to WOSOL Imperial tier design.',
    summary: 'Royal Jet is Abu Dhabi-based, operating a fleet of ultra-VIP configured aircraft serving royalty, heads of state, and UHNW clients. Their service model emphasizes absolute privacy, protocol sensitivity, and bespoke configurations.',
    segment: ['Royalty', 'Heads of State', 'UHNW', 'GCC'],
    source: 'https://royaljet.com'
  },
  {
    id: 10,
    name: 'NasJet',
    category: 'jets',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'Saudi Arabia',
    hq: 'Riyadh, Saudi Arabia',
    website: 'https://www.nasjet.com',
    services: ['Private jet charter', 'Aircraft management', 'FBO in Riyadh and Jeddah', 'Maintenance'],
    target: 'Saudi UHNW, royal families, business leaders',
    membership: 'Not publicly stated',
    positioning: 'Saudi Arabia\'s leading private aviation operator with deep local market knowledge',
    wosolRelevance: 'Very High — Saudi-based; direct potential aviation partner for WOSOL Saudi clients',
    wosolLesson: 'A Saudi-focused aviation partner eliminates cultural and logistical friction for WOSOL Saudi UHNW clients — consider NasJet for domestic aviation coordination.',
    summary: 'NasJet is Saudi Arabia\'s premier private aviation company, operating from Riyadh and Jeddah with a fleet serving the Saudi royal family, business elite, and corporate clients. Their local expertise and Arabic-speaking teams are a significant advantage.',
    segment: ['Saudi UHNW', 'Royal Family', 'Corporate', 'GCC'],
    source: 'https://www.nasjet.com'
  },
  {
    id: 11,
    name: 'Qatar Executive',
    category: 'jets',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'Qatar / Middle East',
    hq: 'Doha, Qatar',
    website: 'https://www.qatarairways.com/en/qatar-executive.html',
    services: ['Ultra-VIP jet charter', 'Airbus ACJ / Boeing BBJ configurations', 'Full concierge support'],
    target: 'UHNW, royalty, government, diplomatic',
    membership: 'By arrangement — no public pricing',
    positioning: 'Qatar Airways\' ultra-premium private aviation division operating the world\'s largest ACJ fleet',
    wosolRelevance: 'High — GCC ultra-premium aviation; relevant for WOSOL Imperial tier international travel',
    wosolLesson: 'Airline-backed private aviation combines the safety/network of a major carrier with the intimacy of private charter — relevant partnership model.',
    summary: 'Qatar Executive is Qatar Airways\' private aviation arm, operating one of the world\'s largest fleets of Airbus Corporate Jets. They serve the ultra-premium segment with full concierge support and diplomatic-grade configurations.',
    segment: ['UHNW', 'Royalty', 'Government', 'GCC'],
    source: 'https://www.qatarairways.com/en/qatar-executive.html'
  },

  /* ══ PRIVATE YACHTS ══ */
  {
    id: 12,
    name: 'Burgess Yachts',
    category: 'yachts',
    categoryLabel: 'Superyacht Services',
    region: 'Monaco / Global',
    hq: 'Monaco',
    website: 'https://www.burgessynachts.com',
    services: ['Superyacht sales & purchase', 'Luxury yacht charter', 'Yacht management', 'New build projects'],
    target: 'UHNW yacht owners and charterers',
    membership: 'No membership — bespoke client relationships',
    positioning: 'One of the world\'s oldest and most respected superyacht brokerages',
    wosolRelevance: 'High — superyacht charter partner for WOSOL Journeys and Black/Imperial tiers',
    wosolLesson: 'Long-standing relationships with yacht owners enable privileged access to exclusive vessels — WOSOL can create a preferred charter agreement.',
    summary: 'Burgess has been at the forefront of the superyacht industry since 1975. They offer charter, sales, and management of superyachts globally, with a reputation for handling the most exclusive vessels and demanding clients.',
    segment: ['UHNW', 'Yacht Owner', 'Charter Client'],
    source: 'https://www.burgessynachts.com'
  },
  {
    id: 13,
    name: 'Camper & Nicholsons',
    category: 'yachts',
    categoryLabel: 'Superyacht Services',
    region: 'Monaco / Global',
    hq: 'Monaco (est. 1782)',
    website: 'https://www.camperandnicholsons.com',
    services: ['Superyacht charter', 'Sales & brokerage', 'Yacht management', 'Refit supervision'],
    target: 'UHNW yacht owners and charter clients',
    membership: 'Not publicly stated',
    positioning: 'World\'s oldest superyacht broker — 240+ years of history',
    wosolRelevance: 'High — heritage positioning mirrors WOSOL\'s approach to long-term relationships',
    wosolLesson: 'Heritage and trust are the strongest luxury brand currencies. WOSOL\'s long-standing relationships with GCC clients mirror this principle.',
    summary: 'Camper & Nicholsons is the world\'s oldest yacht brokerage, founded in 1782. Their portfolio includes some of the most significant superyachts ever built, and they maintain offices across major yachting hubs globally.',
    segment: ['UHNW', 'Yacht Owner'],
    source: 'https://www.camperandnicholsons.com'
  },
  {
    id: 14,
    name: 'Fraser Yachts',
    category: 'yachts',
    categoryLabel: 'Superyacht Services',
    region: 'Monaco / Global',
    hq: 'Monaco',
    website: 'https://www.fraseryachts.com',
    services: ['Superyacht charter', 'Sales & brokerage', 'Yacht management', 'New construction'],
    target: 'UHNW charter clients and yacht owners',
    membership: 'Not publicly stated',
    positioning: 'Top-tier charter fleet; known for seamless crewed charter experiences',
    wosolRelevance: 'High — charter partner for WOSOL Mediterranean and international experiences',
    wosolLesson: 'The crewed charter model — where the full crew and vessel are curated — is directly applicable to WOSOL\'s bespoke journey design.',
    summary: 'Fraser Yachts is one of the world\'s leading yacht brokerages, specializing in charter, sales, and management. Their charter fleet includes vessels from 20m to 90m+, serving demanding UHNW clients globally.',
    segment: ['UHNW', 'Charter Client'],
    source: 'https://www.fraseryachts.com'
  },
  {
    id: 15,
    name: 'Edmiston',
    category: 'yachts',
    categoryLabel: 'Superyacht Services',
    region: 'Monaco / UK / Global',
    hq: 'Monaco',
    website: 'https://www.edmistoncompany.com',
    services: ['Superyacht sales', 'Luxury charter', 'Yacht management', 'Private aviation brokerage'],
    target: 'UHNW clients seeking integrated yacht and aviation services',
    membership: 'Not publicly stated',
    positioning: 'One of very few firms offering both superyacht and private aviation services',
    wosolRelevance: 'Very High — integrated yacht + aviation = lifestyle infrastructure company; mirrors WOSOL\'s aspirational positioning',
    wosolLesson: 'Cross-category lifestyle infrastructure (yacht + aviation) is the future of UHNW services. WOSOL can replicate this through strategic partnerships.',
    summary: 'Edmiston uniquely combines superyacht and private aviation services under one firm, catering to UHNW clients who require seamless travel solutions. Their discreet, relationship-driven approach aligns closely with WOSOL\'s service philosophy.',
    segment: ['UHNW', 'Integrated Lifestyle Client'],
    source: 'https://www.edmistoncompany.com'
  },
  {
    id: 16,
    name: 'Northrop & Johnson',
    category: 'yachts',
    categoryLabel: 'Superyacht Services',
    region: 'USA / Global',
    hq: 'Fort Lauderdale, Florida, USA',
    website: 'https://www.northropandjohnson.com',
    services: ['Yacht sales & purchase', 'Charter', 'Crew placement', 'Yacht management'],
    target: 'UHNW yacht owners and charter clients',
    membership: 'Not publicly stated',
    positioning: 'Leading yacht broker known for high-quality fleet and client service',
    wosolRelevance: 'Medium — potential charter partner for WOSOL American market clients',
    wosolLesson: 'Crew placement services — an often overlooked service — shows how deep luxury service can go beyond the vessel itself.',
    summary: 'Northrop & Johnson is a premier yacht brokerage offering sales, charter, and management services. They are particularly strong in the Americas and Mediterranean markets with a reputation for high-caliber client service.',
    segment: ['UHNW', 'Charter Client'],
    source: 'https://www.northropandjohnson.com'
  },
  {
    id: 17,
    name: 'IYC — International Yacht Charter',
    category: 'yachts',
    categoryLabel: 'Superyacht Services',
    region: 'Monaco / Global',
    hq: 'Monaco',
    website: 'https://www.iyc.com',
    services: ['Luxury yacht charter', 'Sales & brokerage', 'Yacht management'],
    target: 'UHNW charter clients',
    membership: 'Not publicly stated',
    positioning: 'Specializes in personalized charter experiences with a focus on client matching',
    wosolRelevance: 'High — the "client matching" approach is directly applicable to WOSOL\'s service design',
    wosolLesson: 'Client-yacht matching (finding the right vessel for the client\'s lifestyle, not just availability) is a concierge principle WOSOL can adopt across all services.',
    summary: 'IYC (International Yacht Charter Group) provides luxury yacht charter, sales, and management services, with a particular emphasis on matching the right yacht to each client\'s specific lifestyle requirements.',
    segment: ['UHNW', 'Luxury Charter Client'],
    source: 'https://www.iyc.com'
  },
  {
    id: 18,
    name: 'Y.CO',
    category: 'yachts',
    categoryLabel: 'Superyacht Services',
    region: 'Monaco / UK',
    hq: 'Monaco',
    website: 'https://www.y.co',
    services: ['Superyacht charter', 'New construction management', 'Superyacht ownership consultancy'],
    target: 'UHNW first-time and experienced yacht owners',
    membership: 'Not publicly stated',
    positioning: 'Boutique firm focused on ultra-premium superyacht ownership advice',
    wosolRelevance: 'High — ownership consultancy model is analogous to WOSOL\'s Lifestyle Manager role',
    wosolLesson: 'Advising on superyacht ownership (not just charter) positions a firm as a trusted lifecycle partner — the same model WOSOL applies to lifestyle management.',
    summary: 'Y.CO is a boutique superyacht company specializing in charter, new construction project management, and ownership consultancy. Their advisory approach to superyacht ownership makes them a trusted long-term partner for UHNW clients.',
    segment: ['UHNW', 'Yacht Owner'],
    source: 'https://www.y.co'
  },

  /* ══ LUXURY CONCIERGE ══ */
  {
    id: 19,
    name: 'Quintessentially',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'UK / Global (60+ offices)',
    hq: 'London, UK',
    website: 'https://quintessentially.com',
    services: ['Lifestyle management', 'Travel planning', 'VIP events', 'Property services', 'Family office support'],
    target: 'UHNW individuals, families, and corporations globally',
    membership: 'Tiered membership (Quintessentially, Dedicated, Ambassador levels)',
    positioning: 'The world\'s leading private members\' lifestyle concierge club',
    wosolRelevance: 'Very High — primary competitive and inspirational reference for WOSOL membership model',
    wosolLesson: 'Tiered membership with a dedicated advisor at the core is the proven UHNW concierge model. WOSOL\'s Premier/Black/Imperial mirrors this architecture.',
    summary: 'Quintessentially is the global benchmark for luxury lifestyle concierge, operating in 60+ cities with tiered membership. Their Dedicated Lifestyle Manager model, A-Z service breadth, and white-glove approach directly inform WOSOL\'s membership design.',
    segment: ['UHNW', 'HNW', 'Corporate', 'Family Office'],
    source: 'https://quintessentially.com'
  },
  {
    id: 20,
    name: 'Knightsbridge Circle',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'UK / Global',
    hq: 'London, UK',
    website: 'https://www.knightsbridgecircle.com',
    services: ['Ultra-private lifestyle management', 'Impossible request fulfillment', 'UHNW personal services'],
    target: 'Ultra-UHNW — invitation only',
    membership: 'By private invitation only — limited membership; ultra-exclusive',
    positioning: 'The world\'s most exclusive concierge — famous for fulfilling "impossible" requests',
    wosolRelevance: 'Very High — WOSOL Imperial tier model; invitation-only and scarcity positioning',
    wosolLesson: 'Artificial scarcity through invitation-only membership creates extreme perceived value. The fewer members, the higher the cachet — directly applicable to WOSOL Imperial.',
    summary: 'Knightsbridge Circle is widely considered the world\'s most exclusive concierge service, operating by invitation only for ultra-UHNW clients. Their reputation for fulfilling extraordinary requests and maintaining absolute member privacy makes them the gold standard for top-tier concierge.',
    segment: ['Ultra-UHNW'],
    source: 'https://www.knightsbridgecircle.com'
  },
  {
    id: 21,
    name: 'Ten Lifestyle Group',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'UK / Global',
    hq: 'London, UK',
    website: 'https://www.tenlifestylegroup.com',
    services: ['Lifestyle management', 'Travel', 'Dining', 'Entertainment', 'Corporate concierge programs'],
    target: 'HNW individuals and corporate clients (B2B focus)',
    membership: 'B2B partnerships with banks and corporates; individual memberships',
    positioning: 'Tech-enabled lifestyle concierge at scale — listed on London Stock Exchange',
    wosolRelevance: 'High — technology-driven concierge model; relevant to WOSOL app and CRM design',
    wosolLesson: 'Scaling concierge through technology (their proprietary platform) without losing the human touch is WOSOL\'s core tech challenge. Ten\'s model provides a blueprint.',
    summary: 'Ten Lifestyle Group is a publicly listed luxury lifestyle concierge company that combines technology with human service at scale. Their B2B model (partnering with private banks and corporates) provides a stable revenue base complementing individual memberships.',
    segment: ['HNW', 'Corporate', 'Family Office'],
    source: 'https://www.tenlifestylegroup.com'
  },
  {
    id: 22,
    name: 'Sienna Charles',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'USA / Global',
    hq: 'New York, USA',
    website: 'https://siennacharles.com',
    services: ['Luxury travel planning', 'Private jet coordination', 'Hotel suite reservations', 'Bespoke experiences'],
    target: 'UHNW individuals — particularly travel-focused',
    membership: 'Application-based membership; by appointment',
    positioning: 'Boutique ultra-luxury travel and lifestyle concierge for the world\'s wealthiest',
    wosolRelevance: 'High — application-based model aligns with WOSOL\'s admission philosophy',
    wosolLesson: 'An application process (not sign-up) communicates selectivity and quality control. This admission model is WOSOL\'s core design principle.',
    summary: 'Sienna Charles offers ultra-premium lifestyle and travel concierge services on an application basis, serving a deliberately small and exclusive client roster. Their bespoke approach and refusal to publicly advertise pricing epitomize UHNW service etiquette.',
    segment: ['Ultra-UHNW'],
    source: 'https://siennacharles.com'
  },
  {
    id: 23,
    name: 'Velocity Black',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'UK / USA / Global',
    hq: 'London, UK',
    website: 'https://www.velocityblack.com',
    services: ['Lifestyle management', 'Travel', 'Dining', 'Events', 'App-based 24/7 access'],
    target: 'HNW millennials and Gen X — tech-savvy affluent',
    membership: 'App-based membership with tiered access',
    positioning: 'The luxury concierge built for the digital generation',
    wosolRelevance: 'High — WOSOL app design inspiration; younger UHNW client acquisition strategy',
    wosolLesson: 'App-first concierge experience with AI-assisted requests is the future for tech-native UHNW clients. WOSOL\'s app should aspire to this level of UX sophistication.',
    summary: 'Velocity Black (acquired by American Express) combines AI with human concierge service via a premium mobile app. Their success with younger affluent clients demonstrates that digital-native luxury is not a contradiction — it\'s the future.',
    segment: ['HNW', 'Affluent Millennial', 'Global Executive'],
    source: 'https://www.velocityblack.com'
  },
  {
    id: 24,
    name: 'John Paul',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'France / Global',
    hq: 'Paris, France',
    website: 'https://www.johnpaul.com',
    services: ['Concierge for corporations and banks', 'Employee lifestyle programs', 'B2B loyalty solutions'],
    target: 'Corporations, private banks, insurance companies',
    membership: 'B2B partnerships — white-label concierge programs',
    positioning: 'Leading B2B luxury concierge for private banks and Fortune 500',
    wosolRelevance: 'Medium — B2B model relevant if WOSOL pursues corporate/family office partnerships',
    wosolLesson: 'White-label concierge for private banks creates a B2B revenue stream. WOSOL could partner with Saudi banks to offer co-branded lifestyle management for premium clients.',
    summary: 'John Paul (acquired by AccorHotels) is the world\'s leading B2B luxury concierge company, providing white-label programs for private banks, insurance companies, and corporations globally. Their technology platform supports millions of requests annually.',
    segment: ['Corporate', 'Private Bank', 'B2B'],
    source: 'https://www.johnpaul.com'
  },
  {
    id: 25,
    name: 'Insignia',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'UK / Global',
    hq: 'London, UK',
    website: 'https://www.insignia.com',
    services: ['Lifestyle boutique services', 'Event access', 'Travel', 'Arts and culture experiences'],
    target: 'UHNW and corporate executives',
    membership: 'Boutique membership model',
    positioning: 'Specialist in curated lifestyle experiences — arts, culture, sport, and hospitality',
    wosolRelevance: 'Medium — relevant for WOSOL\'s curated experience offering within membership tiers',
    wosolLesson: 'Specialization in experience categories (art, sport, culture) creates depth of knowledge that generic concierge cannot match — WOSOL can develop category specialists.',
    summary: 'Insignia positions itself as a boutique lifestyle company specializing in curated access to cultural, sporting, and social experiences for UHNW clients. Their specialist expertise in specific domains creates a defensible niche.',
    segment: ['UHNW', 'Corporate Executive'],
    source: 'https://www.insignia.com'
  },
  {
    id: 26,
    name: 'Aspire Lifestyles',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'USA / Global',
    hq: 'Washington DC, USA',
    website: 'https://www.aspirelifestyles.com',
    services: ['Lifestyle concierge', 'Corporate concierge programs', 'Loyalty solutions', 'VIP services'],
    target: 'Corporate clients, luxury brands, financial institutions',
    membership: 'White-label and branded B2B programs',
    positioning: 'Global lifestyle concierge focused on corporate and B2B partnerships',
    wosolRelevance: 'Medium — relevant for WOSOL\'s corporate and family office service lines',
    wosolLesson: 'A hybrid B2B/B2C model (corporate programs that serve individual members) creates multiple revenue streams with shared operational infrastructure.',
    summary: 'Aspire Lifestyles is a leading global lifestyle services company providing concierge solutions to luxury brands, financial institutions, and corporations. Their award-winning programs serve millions of customers through corporate partnerships.',
    segment: ['Corporate', 'Loyalty Program', 'HNW'],
    source: 'https://www.aspirelifestyles.com'
  },
  {
    id: 27,
    name: 'The Sincura Group',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'UK',
    hq: 'London, UK',
    website: 'https://thesincuragroup.com',
    services: ['VIP access services', 'Events and entertainment', 'Luxury travel', 'Concierge membership'],
    target: 'HNW individuals seeking VIP access',
    membership: 'Concierge membership with VIP access focus',
    positioning: 'Specialist in VIP events, exclusive access, and luxury experiences',
    wosolRelevance: 'Medium — VIP access model relevant for WOSOL\'s member-only experience design',
    wosolLesson: 'VIP access to events and experiences (not just logistics) is a distinct product category that drives membership retention.',
    summary: 'The Sincura Group specializes in VIP access services, providing members with access to exclusive events, luxury experiences, and private gatherings. Their event-centric approach supplements traditional concierge with aspirational experiential content.',
    segment: ['HNW', 'Experience Seeker'],
    source: 'https://thesincuragroup.com'
  },
  {
    id: 28,
    name: 'Nota Bene Global',
    category: 'concierge',
    categoryLabel: 'Luxury Concierge',
    region: 'USA / Global',
    hq: 'Boston, USA',
    website: 'https://notabeneglobal.com',
    services: ['Boutique luxury travel concierge', 'Private villa and hotel access', 'Bespoke itinerary design'],
    target: 'UHNW independent travelers',
    membership: 'Membership by application — boutique client roster',
    positioning: 'Hyper-curated travel concierge for ultra-discerning global travelers',
    wosolRelevance: 'High — boutique model with application-based entry mirrors WOSOL\'s admission philosophy',
    wosolLesson: 'Keeping a deliberately small client roster (exclusivity through capacity limits) creates a highly personalized service standard impossible to replicate at scale.',
    summary: 'Nota Bene Global is a boutique luxury travel concierge serving an intentionally small roster of UHNW clients with hyper-personalized travel design. Their refusal to grow beyond capacity is itself a brand statement of quality over quantity.',
    segment: ['Ultra-UHNW', 'Global Traveler'],
    source: 'https://notabeneglobal.com'
  },

  /* ══ BESPOKE TRAVEL ══ */
  {
    id: 29,
    name: 'Black Tomato',
    category: 'travel',
    categoryLabel: 'Bespoke Travel',
    region: 'UK / USA / Global',
    hq: 'London, UK',
    website: 'https://www.blacktomato.com',
    services: ['Bespoke adventure travel', 'Private journeys', 'Expedition design', 'Remote access experiences'],
    target: 'UHNW experience seekers and adventure travelers',
    membership: 'No membership — project-based bespoke design',
    positioning: 'Award-winning luxury travel design — known for extraordinary and unrepeatable journeys',
    wosolRelevance: 'High — WOSOL Journeys sub-brand inspiration; adventure and experience positioning',
    wosolLesson: 'Designing travel as an art form (not logistics) commands premium pricing. WOSOL Journeys should aspire to "journey design" rather than "trip booking".',
    summary: 'Black Tomato creates extraordinary, bespoke travel experiences that prioritize emotional impact over luxury logistics. They are known for designing journeys no one has ever done before, from private Arctic expeditions to bespoke cultural immersions.',
    segment: ['UHNW', 'Experience Seeker', 'Adventure Traveler'],
    source: 'https://www.blacktomato.com'
  },
  {
    id: 30,
    name: 'Abercrombie & Kent',
    category: 'travel',
    categoryLabel: 'Bespoke Travel',
    region: 'UK / Global (since 1962)',
    hq: 'London, UK',
    website: 'https://www.abercrombiekent.co.uk',
    services: ['Private luxury tours', 'Safari journeys', 'Expedition travel', 'Group departures'],
    target: 'UHNW and HNW travelers seeking cultural depth',
    membership: 'A&K Philanthropy; no standard membership',
    positioning: 'Pioneer of luxury safari and private touring for 60+ years',
    wosolRelevance: 'High — heritage-backed luxury travel model; relevant to WOSOL\'s long-term relationship positioning',
    wosolLesson: 'Six decades of client relationships in luxury travel demonstrate that trust, expertise, and consistency create generational brand loyalty.',
    summary: 'Abercrombie & Kent pioneered luxury guided travel since 1962, operating in 100+ countries. Their private safari, cultural tour, and expedition offerings serve discerning travelers who value depth of experience over surface luxury.',
    segment: ['UHNW', 'HNW', 'Cultural Traveler'],
    source: 'https://www.abercrombiekent.co.uk'
  },
  {
    id: 31,
    name: 'Pelorus',
    category: 'travel',
    categoryLabel: 'Bespoke Travel',
    region: 'UK / Global',
    hq: 'London, UK',
    website: 'https://www.pelorus.com',
    services: ['Ultra-bespoke expedition design', 'Private aviation + yacht integration', 'Adventure and cultural journeys'],
    target: 'Ultra-UHNW clients seeking once-in-a-lifetime journeys',
    membership: 'By engagement — no open catalog',
    positioning: 'The world\'s most ambitious journeys — physically and intellectually',
    wosolRelevance: 'Very High — expedition-grade bespoke travel is directly applicable to WOSOL Imperial tier journeys',
    wosolLesson: 'Integrating private aviation, yacht, and land logistics into one journey design is the highest form of UHNW travel. WOSOL can replicate through partner coordination.',
    summary: 'Pelorus designs the world\'s most ambitious private journeys for ultra-UHNW clients, integrating private aviation, yacht, and land transportation into seamless expedition experiences. Their ethos of "no off-the-shelf travel" mirrors WOSOL\'s bespoke philosophy.',
    segment: ['Ultra-UHNW', 'Expedition Traveler'],
    source: 'https://www.pelorus.com'
  },
  {
    id: 32,
    name: 'Four Seasons Private Jet Experience',
    category: 'travel',
    categoryLabel: 'Bespoke Travel',
    region: 'USA / Global',
    hq: 'Toronto, Canada',
    website: 'https://www.fourseasons.com/privatejet/',
    services: ['Around-the-world private jet journeys', 'Exclusively Four Seasons properties', 'Full-service onboard team'],
    target: 'UHNW travelers seeking brand-consistent global experiences',
    membership: 'Journey-based booking — no standing membership',
    positioning: 'The intersection of the world\'s finest hotel brand and private aviation',
    wosolRelevance: 'High — brand-consistent experience chain applicable to WOSOL Black and Imperial tier design',
    wosolLesson: 'Extending a trusted brand into mobility (private jet) creates seamless brand experience — WOSOL can develop travel experiences branded with its own identity.',
    summary: 'Four Seasons Private Jet Experience offers curated around-the-world journeys exclusively on a custom-configured private jet, staying only at Four Seasons properties. This brand extension into aviation sets a standard for hospitality-to-mobility experience design.',
    segment: ['UHNW', 'Luxury Hospitality Client'],
    source: 'https://www.fourseasons.com/privatejet/'
  },
  {
    id: 33,
    name: 'Scott Dunn Private',
    category: 'travel',
    categoryLabel: 'Bespoke Travel',
    region: 'UK / Global',
    hq: 'London, UK',
    website: 'https://www.scottdunn.com',
    services: ['Bespoke family travel', 'Ski chalet management', 'Villa holidays', 'Private guiding'],
    target: 'UHNW families seeking seamless multi-generational travel',
    membership: 'Not publicly stated',
    positioning: 'Specialist in high-end family travel and multi-generational luxury holidays',
    wosolRelevance: 'High — family travel expertise is directly applicable to WOSOL Black tier (estate-level family coordination)',
    wosolLesson: 'Specializing in family travel logistics (nanny services, age-appropriate activities, group coordination) is a UHNW pain point WOSOL can address within Black tier.',
    summary: 'Scott Dunn Private specializes in ultra-premium family travel, ski vacations, and villa holidays, with expertise in multi-generational group logistics. Their family-first approach addresses the specific needs of UHNW parents traveling with children, staff, and extended family.',
    segment: ['UHNW Family', 'Multi-generational Group'],
    source: 'https://www.scottdunn.com'
  },
  {
    id: 34,
    name: 'Brown + Hudson',
    category: 'travel',
    categoryLabel: 'Bespoke Travel',
    region: 'UK / Global',
    hq: 'London, UK',
    website: 'https://www.brownandhudson.com',
    services: ['Handcrafted private journeys', 'Cultural immersion travel', 'Philanthropic travel'],
    target: 'UHNW clients seeking meaning alongside luxury',
    membership: 'Not publicly stated',
    positioning: 'Pioneering "meaningful travel" — journeys with purpose and depth',
    wosolRelevance: 'Medium — meaningful travel positioning relevant to WOSOL\'s emotional-selling approach',
    wosolLesson: 'Selling the "why" of travel (transformation, discovery, connection) rather than the "what" (hotels, flights) speaks directly to UHNW clients who have "done everything".',
    summary: 'Brown + Hudson creates handcrafted private journeys that prioritize cultural depth, transformative experience, and meaningful connection. Their approach goes beyond luxury logistics to design travel that changes perspectives.',
    segment: ['UHNW', 'Culturally Curious Traveler'],
    source: 'https://www.brownandhudson.com'
  },

  /* ══ PRIVATE CLUBS ══ */
  {
    id: 35,
    name: 'CORE Club',
    category: 'clubs',
    categoryLabel: 'Private Members Club',
    region: 'USA',
    hq: 'New York, USA',
    website: 'https://www.coreclub.com',
    services: ['Private club facilities', 'Health and wellness', 'Arts programming', 'Professional network'],
    target: 'UHNW business leaders, entrepreneurs, and executives',
    membership: 'By nomination only; $200,000+ initiation fee (est.); limited membership',
    positioning: 'The most exclusive private members\' club in America — intellectual and physical wellness',
    wosolRelevance: 'High — invitation/nomination model directly applicable to WOSOL Imperial tier design',
    wosolLesson: 'High initiation fees communicate exclusivity and commitment. The nomination process creates a vetting mechanism that protects the membership quality.',
    summary: 'CORE Club in New York is considered America\'s most exclusive private club, requiring member nomination, extensive vetting, and substantial initiation fees. Their programming integrates health, arts, business, and community in a way that makes the club a lifestyle hub.',
    segment: ['Ultra-UHNW', 'Business Leader', 'Entrepreneur'],
    source: 'https://www.coreclub.com'
  },
  {
    id: 36,
    name: 'Yellowstone Club',
    category: 'clubs',
    categoryLabel: 'Private Members Club',
    region: 'USA',
    hq: 'Big Sky, Montana, USA',
    website: 'https://www.yellowstoneclub.com',
    services: ['Private ski and golf resort', 'Luxury real estate ownership', 'Year-round recreation'],
    target: 'UHNW families seeking a private mountain community',
    membership: 'Real estate purchase required; $400,000+ initiation fee (est.)',
    positioning: 'The world\'s most exclusive private ski and golf community',
    wosolRelevance: 'Medium — private club real estate model is aspirational for future WOSOL property-linked services',
    wosolLesson: 'Community-based membership (living alongside peers) creates the strongest retention — members don\'t just pay for service, they invest in a lifestyle community.',
    summary: 'Yellowstone Club is a private ski and golf resort in Montana available exclusively to members who purchase real estate within the community. With only 864 memberships available, it epitomizes residential exclusivity and shared UHNW lifestyle.',
    segment: ['Ultra-UHNW', 'UHNW Family'],
    source: 'https://www.yellowstoneclub.com'
  },
  {
    id: 37,
    name: 'Annabel\'s',
    category: 'clubs',
    categoryLabel: 'Private Members Club',
    region: 'UK',
    hq: 'London, UK (Berkeley Square)',
    website: 'https://www.annabels.co.uk',
    services: ['Dining', 'Nightlife', 'Members bar', 'Private rooms', 'Garden'],
    target: 'UHNW social elite, celebrities, royalty, international clients',
    membership: 'By committee selection; long waiting list',
    positioning: 'London\'s most famous private members\' club — over 60 years of social history',
    wosolRelevance: 'Medium — social club model; relevant to WOSOL\'s network and events programming',
    wosolLesson: 'The social cachet of club membership (being seen, belonging) is a powerful driver. WOSOL\'s membership should carry social equity within GCC elite circles.',
    summary: 'Annabel\'s in Mayfair is one of London\'s most legendary private members\' clubs, renowned for its entertainment, dining, and glamorous atmosphere. A membership is a social credential as much as a service.',
    segment: ['UHNW Social Elite', 'Celebrity', 'Royalty'],
    source: 'https://www.annabels.co.uk'
  },
  {
    id: 38,
    name: '5 Hertford Street',
    category: 'clubs',
    categoryLabel: 'Private Members Club',
    region: 'UK',
    hq: 'London, UK (Mayfair)',
    website: 'https://www.5hertfordstreet.com',
    services: ['Dining', 'Private members bar', 'Casino', 'Live entertainment', 'Private rooms'],
    target: 'International UHNW elite, Middle East clients, royalty',
    membership: 'By personal introduction — the most selective club in London',
    positioning: 'The most exclusive private club in London — deliberately small and intensely curated',
    wosolRelevance: 'Very High — GCC clientele overlap; member introduction model directly applicable to WOSOL Imperial',
    wosolLesson: '5 Hertford Street\'s deliberately small membership (2,000 maximum) and personal introduction requirement is the model for WOSOL Imperial. Quality, not quantity.',
    summary: '5 Hertford Street in Mayfair is widely considered the most exclusive members\' club in London, known for its strict personal introduction policy and deliberately limited membership. Particularly popular among Middle East and international UHNW clients.',
    segment: ['Ultra-UHNW', 'Middle East Elite', 'International Royalty'],
    source: 'https://www.5hertfordstreet.com'
  },
  {
    id: 39,
    name: 'Arts Club Dubai',
    category: 'clubs',
    categoryLabel: 'Private Members Club (GCC)',
    region: 'UAE / Dubai',
    hq: 'Dubai, UAE (DIFC)',
    website: 'https://theartsclubdubai.com',
    services: ['Members dining', 'Art gallery', 'Wellness', 'Private events', 'Business facilities'],
    target: 'Dubai\'s creative and business UHNW community',
    membership: 'Application and committee approval; tiered membership',
    positioning: 'London\'s Arts Club brought to Dubai — culture, creativity, and community',
    wosolRelevance: 'High — GCC members club; WOSOL can explore partnerships for member events and networking',
    wosolLesson: 'A London-branded club in Dubai demonstrates that global luxury brands can successfully localize in the GCC market — relevant for WOSOL\'s positioning as a Saudi brand with global standards.',
    summary: 'The Arts Club Dubai (sister to London\'s The Arts Club) operates in the Dubai International Financial Centre, serving Dubai\'s culturally sophisticated UHNW community. Their art programming and curated membership creates a high-value social ecosystem.',
    segment: ['UHNW Dubai', 'Creative Professional', 'Business Elite'],
    source: 'https://theartsclubdubai.com'
  },

  /* ══ GCC SPECIFIC ══ */
  {
    id: 40,
    name: 'Empire Aviation Group',
    category: 'gcc',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'UAE / Middle East',
    hq: 'Dubai, UAE',
    website: 'https://www.empireairgroup.com',
    services: ['Aircraft management', 'Charter', 'ACMI lease', 'FBO services'],
    target: 'GCC UHNW aircraft owners and charter clients',
    membership: 'Not publicly stated — fleet management model',
    positioning: 'One of the fastest-growing private aviation groups in the Middle East',
    wosolRelevance: 'High — UAE-based aviation partner; relevant for WOSOL Black and Imperial tier aviation coordination',
    wosolLesson: 'A UAE-based aviation partner provides logistical and regulatory advantages for WOSOL\'s GCC clients that international operators cannot match.',
    summary: 'Empire Aviation Group is one of the Middle East\'s leading private aviation companies, providing aircraft management, charter, and FBO services with a focus on the GCC market and international routes.',
    segment: ['UHNW GCC', 'Aircraft Owner'],
    source: 'https://www.empireairgroup.com'
  },
  {
    id: 41,
    name: 'DC Aviation Al-Futtaim',
    category: 'gcc',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'UAE',
    hq: 'Dubai, UAE (Dubai South)',
    website: 'https://www.dc-aviation.ae',
    services: ['VIP terminal at Dubai South', 'Aircraft management', 'Charter', 'Maintenance'],
    target: 'UHNW and VIP clients at Dubai South',
    membership: 'Not publicly stated',
    positioning: 'Joint venture between DC Aviation (Germany) and Al-Futtaim Group; premium FBO at Dubai South',
    wosolRelevance: 'High — Al-Futtaim partnership gives local credibility; VIP terminal is a touchpoint for WOSOL clients departing Dubai',
    wosolLesson: 'A joint venture between a European aviation specialist and a GCC conglomerate demonstrates how local partnerships amplify international standards.',
    segment: ['UHNW GCC', 'Corporate Aviation'],
    source: 'https://www.dc-aviation.ae'
  },
  {
    id: 42,
    name: 'Alpha Star Aviation',
    category: 'gcc',
    categoryLabel: 'Private Aviation (GCC)',
    region: 'Saudi Arabia',
    hq: 'Jeddah, Saudi Arabia',
    website: 'https://www.alphastaraviation.com',
    services: ['VIP charter', 'Aircraft management', 'Ground handling in Jeddah'],
    target: 'Saudi UHNW and corporate aviation clients',
    membership: 'Not publicly stated',
    positioning: 'Established Saudi private aviation operator with Jeddah base',
    wosolRelevance: 'High — Jeddah-based aviation; relevant for WOSOL clients in Western Region',
    wosolLesson: 'Regional presence (Jeddah) matters for UHNW clients who prefer local operators with Arabic-speaking teams and understanding of Saudi protocols.',
    segment: ['Saudi UHNW', 'Corporate'],
    source: 'https://www.alphastaraviation.com'
  },
  {
    id: 43,
    name: 'Ahoy Club',
    category: 'gcc',
    categoryLabel: 'Superyacht Charter (GCC / Global)',
    region: 'UAE / Global',
    hq: 'Dubai, UAE',
    website: 'https://www.ahoyclub.com',
    services: ['Online yacht charter marketplace', 'Superyacht and gulet rentals', 'Instant booking capability'],
    target: 'HNW and UHNW charter clients globally',
    membership: 'No membership — platform-based booking',
    positioning: 'Technology-first superyacht charter platform with GCC presence',
    wosolRelevance: 'Medium — digital charter model relevant for WOSOL Journeys yacht experience design',
    wosolLesson: 'Digital yacht marketplaces democratize access but lack the personalization of true bespoke service — WOSOL can position above platforms by offering curated curation.',
    summary: 'Ahoy Club is a leading digital superyacht charter marketplace with a presence in Dubai, offering instant booking for yachts globally. Their technology approach contrasts with traditional brokerage models.',
    segment: ['HNW', 'Luxury Charter Client'],
    source: 'https://www.ahoyclub.com'
  },
  {
    id: 44,
    name: 'One&Only Private Homes & Residences',
    category: 'gcc',
    categoryLabel: 'Luxury Residence (GCC)',
    region: 'UAE / Global',
    hq: 'Dubai, UAE',
    website: 'https://www.oneandonlyresorts.com',
    services: ['Private villa rentals', 'Bespoke resort experiences', 'Private island access', 'Family retreat design'],
    target: 'UHNW families seeking exclusive resort access',
    membership: 'Not publicly stated',
    positioning: 'Ultra-luxury resort brand offering private residences and bespoke villa experiences',
    wosolRelevance: 'High — One&Only properties in Saudi, UAE, and Maldives align with WOSOL Premier and Black tier stay coordination',
    wosolLesson: 'Hotel brand partnerships at the ultra-luxury end (One&Only, Aman, Four Seasons) are a differentiator — WOSOL can develop preferred access agreements with these brands.',
    segment: ['UHNW', 'Family', 'GCC'],
    source: 'https://www.oneandonlyresorts.com'
  },
  {
    id: 45,
    name: 'Virtuoso',
    category: 'travel',
    categoryLabel: 'Luxury Travel Network',
    region: 'USA / Global',
    hq: 'Fort Worth, Texas, USA',
    website: 'https://www.virtuoso.com',
    services: ['Luxury travel advisor network', 'Preferred hotel partnerships', 'Exclusive amenities', 'VIP benefits'],
    target: 'HNW and UHNW travelers via advisor network',
    membership: 'Advisor membership network; clients book through member advisors',
    positioning: 'The global standard for luxury travel advising — access and benefits no individual can negotiate',
    wosolRelevance: 'Very High — Virtuoso membership gives WOSOL access to preferred rates and VIP status at 2,000+ luxury properties globally',
    wosolLesson: 'Joining Virtuoso (or similar networks) gives WOSOL instant credibility and access to negotiated benefits that would take years to build independently.',
    summary: 'Virtuoso is the world\'s leading luxury travel network, connecting over 20,000 travel advisors globally with 2,000+ preferred hotel, cruise, and travel partners. Virtuoso membership gives advisors — and their clients — access to exclusive amenities, upgrades, and rates.',
    segment: ['HNW', 'UHNW', 'Global Traveler'],
    source: 'https://www.virtuoso.com'
  }
];

/* ─── STATE ─── */
let filtered = [...COMPANIES];
let activeCategory = 'all';
let searchQuery = '';
let modalOpen = false;
let sortCol = null;
let sortDir = 1;

/* ─── CATEGORY MAP ─── */
const CATEGORIES = {
  all:       { label: 'All Companies', count: 0 },
  jets:      { label: 'Private Jets', count: 0 },
  yachts:    { label: 'Superyachts', count: 0 },
  concierge: { label: 'Luxury Concierge', count: 0 },
  travel:    { label: 'Bespoke Travel', count: 0 },
  clubs:     { label: 'Private Clubs', count: 0 },
  gcc:       { label: 'GCC / Saudi', count: 0 }
};

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  buildCounts();
  renderFilters();
  renderCards();
  renderTable();
  initSearch();
  initScrollBehavior();
  initBackToTop();
  animateStats();
});

/* ─── COUNT CATEGORIES ─── */
function buildCounts() {
  CATEGORIES.all.count = COMPANIES.length;
  COMPANIES.forEach(c => {
    if (CATEGORIES[c.category]) CATEGORIES[c.category].count++;
  });
}

/* ─── FILTER LOGIC ─── */
function applyFilters() {
  filtered = COMPANIES.filter(c => {
    const matchCat = activeCategory === 'all' || c.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.categoryLabel.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.services.join(' ').toLowerCase().includes(q) ||
      c.positioning.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
  renderCards();
  renderTable();
  updateFilterCounts();
}

/* ─── RENDER FILTERS ─── */
function renderFilters() {
  const container = document.getElementById('filterBtns');
  if (!container) return;
  container.innerHTML = Object.entries(CATEGORIES).map(([key, val]) =>
    `<button class="filter-btn ${key === 'all' ? 'active' : ''}" data-cat="${key}"
      onclick="setCategory('${key}')">
      <span class="filter-label">${val.label}</span>
      <span class="filter-count">${val.count}</span>
    </button>`
  ).join('');
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cat === cat);
  });
  applyFilters();
  const grid = document.getElementById('companyGrid');
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateFilterCounts() {
  const countEl = document.getElementById('resultsCount');
  if (countEl) countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'company' : 'companies'}`;
}

/* ─── RENDER COMPANY CARDS ─── */
function renderCards() {
  const grid = document.getElementById('companyGrid');
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">
      <div class="no-results-icon">◇</div>
      <div class="no-results-title">No companies found</div>
      <div class="no-results-sub">Try a different category or search term</div>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => `
    <div class="company-card" data-id="${c.id}" onclick="openModal(${c.id})">
      <div class="card-header">
        <span class="card-category">${c.categoryLabel}</span>
        <span class="card-region">${c.region}</span>
      </div>
      <h3 class="card-name">${c.name}</h3>
      <p class="card-summary">${c.summary.substring(0, 120)}…</p>
      <div class="card-tags">
        ${c.segment.map(s => `<span class="tag">${s}</span>`).join('')}
      </div>
      <div class="card-footer">
        <div class="card-relevance">
          <span class="rel-dot ${getRelevanceDot(c.wosolRelevance)}"></span>
          <span class="rel-text">${c.wosolRelevance.split('—')[0].trim()}</span>
        </div>
        <button class="card-btn" onclick="event.stopPropagation(); openModal(${c.id})">Details →</button>
      </div>
    </div>
  `).join('');
}

function getRelevanceDot(rel) {
  if (rel.startsWith('Very High')) return 'rel-vh';
  if (rel.startsWith('High')) return 'rel-h';
  return 'rel-m';
}

/* ─── MODAL ─── */
function openModal(id) {
  const c = COMPANIES.find(x => x.id === id);
  if (!c) return;
  modalOpen = true;
  document.body.style.overflow = 'hidden';

  const m = document.getElementById('companyModal');
  const mc = document.getElementById('modalContent');

  mc.innerHTML = `
    <div class="modal-head">
      <div class="modal-meta">
        <span class="modal-cat">${c.categoryLabel}</span>
        <span class="modal-region">${c.hq}</span>
      </div>
      <h2 class="modal-name">${c.name}</h2>
    </div>
    <div class="modal-body">
      <div class="modal-section">
        <div class="modal-section-title">Overview</div>
        <p class="modal-text">${c.summary}</p>
      </div>
      <div class="modal-grid">
        <div class="modal-section">
          <div class="modal-section-title">Services</div>
          <ul class="modal-list">
            ${c.services.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-section">
          <div class="modal-section-title">Target Segment</div>
          <div class="modal-tags">
            ${c.segment.map(s => `<span class="tag">${s}</span>`).join('')}
          </div>
          <div class="modal-section-title" style="margin-top:16px">Access Model</div>
          <p class="modal-text">${c.membership}</p>
        </div>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Market Positioning</div>
        <p class="modal-text">${c.positioning}</p>
      </div>
      <div class="modal-highlight">
        <div class="modal-section-title">WOSOL Strategic Relevance</div>
        <div class="modal-relevance-row">
          <span class="rel-dot ${getRelevanceDot(c.wosolRelevance)}"></span>
          <strong>${c.wosolRelevance.split('—')[0].trim()}</strong>
        </div>
        <p class="modal-text" style="margin-top:10px">${c.wosolRelevance.includes('—') ? c.wosolRelevance.split('—')[1].trim() : ''}</p>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Key Lesson for WOSOL</div>
        <p class="modal-text modal-lesson">${c.wosolLesson}</p>
      </div>
      <div class="modal-actions">
        <a href="${c.website}" target="_blank" rel="noopener noreferrer" class="modal-link-btn" onclick="event.stopPropagation()">
          Visit Website ↗
        </a>
        <button class="modal-copy-btn" onclick="copyLink('${c.website}')">Copy Link</button>
        <button class="modal-close-btn" onclick="closeModal()">Close</button>
      </div>
    </div>
  `;

  m.classList.add('open');
}

function closeModal() {
  modalOpen = false;
  document.body.style.overflow = '';
  document.getElementById('companyModal').classList.remove('open');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalOpen) closeModal();
});

function copyLink(url) {
  navigator.clipboard.writeText(url).then(() => {
    showToast('Link copied to clipboard');
  }).catch(() => {
    prompt('Copy this link:', url);
  });
}

/* ─── TOAST ─── */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

/* ─── COMPARISON TABLE ─── */
function renderTable() {
  const tbody = document.getElementById('tableBody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map(c => `
    <tr onclick="openModal(${c.id})" style="cursor:pointer">
      <td><strong>${c.name}</strong></td>
      <td><span class="table-cat">${c.categoryLabel}</span></td>
      <td>${c.region}</td>
      <td>${c.services[0]}${c.services.length > 1 ? ` +${c.services.length - 1}` : ''}</td>
      <td>${c.membership.length > 60 ? c.membership.substring(0, 60) + '…' : c.membership}</td>
      <td>${c.segment.join(', ')}</td>
      <td>
        <span class="rel-dot ${getRelevanceDot(c.wosolRelevance)}"></span>
        ${c.wosolRelevance.split('—')[0].trim()}
      </td>
      <td><a href="${c.website}" target="_blank" rel="noopener" onclick="event.stopPropagation()" class="table-link">↗</a></td>
    </tr>
  `).join('');
}

/* ─── TABLE SORT ─── */
const sortKeys = ['name', 'categoryLabel', 'region', 'services', 'membership', 'segment', 'wosolRelevance'];
document.querySelectorAll('.sort-th').forEach((th, i) => {
  th.addEventListener('click', () => {
    const key = sortKeys[i];
    if (sortCol === key) sortDir *= -1;
    else { sortCol = key; sortDir = 1; }
    filtered.sort((a, b) => {
      const av = Array.isArray(a[key]) ? a[key][0] : a[key];
      const bv = Array.isArray(b[key]) ? b[key][0] : b[key];
      return av.localeCompare(bv) * sortDir;
    });
    document.querySelectorAll('.sort-th').forEach(t => t.classList.remove('asc', 'desc'));
    th.classList.add(sortDir === 1 ? 'asc' : 'desc');
    renderTable();
  });
});

/* ─── SEARCH ─── */
function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      searchQuery = input.value.trim();
      applyFilters();
    }, 250);
  });
}

/* ─── SCROLL / NAV ─── */
function initScrollBehavior() {
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}

/* ─── BACK TO TOP ─── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ─── STAT COUNTER ─── */
function animateStats() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + (el.dataset.suffix || '');
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}

/* ─── MODAL OVERLAY CLICK ─── */
document.getElementById('companyModal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});
