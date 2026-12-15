export const PROFILE = {
  name: 'Kalas Yuoko',
  tagline: 'Roblox Map Builder, Full-Stack Developer & Creative Lead',
  location: 'Cikarang / Jakarta, Indonesia',
  coordinates: '-6.2088° S, 106.8456° E',
  email: 'kalasy1136@gmail.com',
  phone: '+62 813-9393-8174',
  linkedin: 'https://www.linkedin.com/in/kalas-yuoko',
  github: 'https://github.com/Kalais64',
  university: 'President University',
  degree: 'Bachelor of Information Systems',
  gpa: '3.93 / 4.00',
  studyPeriod: 'Sep 2024 – Expected Jun 2027',
  cvUrl: '/docs/Kalas_Yuoko_CV.pdf',
  portfolioPdfUrl: '/docs/Kalas_Yuoko_Portfolio.pdf',
};

export const PROOF_METRICS = [
  {
    value: '2.71M+',
    raw: '2,719,400+',
    label: 'Combined Roblox Visits',
    detail: 'Across shipped commercial experiences at Losi Studio & OnBlox Studios',
    accent: 'amber',
  },
  {
    value: '3.93',
    raw: '3.93 / 4.00',
    label: 'Information Systems GPA',
    detail: 'President University — ERP & Epicor, BPR, DBMS, System Analysis',
    accent: 'cobalt',
  },
  {
    value: '90%',
    raw: '-90% Friction',
    label: 'Miscommunication Reduced',
    detail: 'Led 6+ dev team as Project Leader at PT Jababeka Tbk (full SDLC)',
    accent: 'emerald',
  },
  {
    value: '120+',
    raw: '120+ Personnel',
    label: 'Creative Team Directed',
    detail: 'Chairperson at Shutter Photography — +40% efficiency, -15% overhead',
    accent: 'amber',
  },
  {
    value: '15+',
    raw: '15+ Developers',
    label: 'Tech Division Led',
    detail: 'Head of Technical Development @ President Univ. Roblox Dev (-35% latency)',
    accent: 'cobalt',
  },
  {
    value: '40%',
    raw: '-40% Onboarding',
    label: 'Faster ERP Field Adoption',
    detail: 'Full Stack Developer @ Waresys ERP Mobile (Flutter + Firebase, -30% entry time)',
    accent: 'emerald',
  },
];

export const ROBLOX_WORLDS = [
  {
    id: 'PRJ-01',
    placeId: '111385005478215',
    title: 'Fish And Monsters!',
    studio: 'Losi Studio',
    category: ['losi', 'scripting'],
    status: 'LIVE',
    role: 'Map Builder & LuaU Scripter',
    image: '/images/fish-and-monsters.png',
    stats: ['2.33M+ Visits', '9.7K+ Upvotes', '4.6K+ Favorites'],
    summary:
      'Open-ocean exploration & fishing RPG featuring 10+ distinct biome islands, 250+ fish variations, Sea Monster Raids, and weekly live-ops updates.',
    specs: [
      'Designed & assembled 10+ ocean islands, dock hubs, coastline terrain sculpting, and landmark traversal routes.',
      'Configured StreamingEnabled regions, collision boundaries, and asset LODs for smooth exploration.',
      'Built modular LuaU gameplay interactions and quest/event triggers under ClickUp Agile sprints.',
    ],
    url: 'https://www.roblox.com/games/111385005478215/Fish-And-Monsters',
  },
  {
    id: 'PRJ-02',
    placeId: '70575351571626',
    title: '[The Jail / BASEMENT] HOTEL ANOMALY',
    studio: 'Losi Studio',
    category: ['losi'],
    status: 'LIVE',
    role: 'Map Builder & Environment Artist (Build Only)',
    image: '/images/hotel-anomaly.png',
    stats: ['383K+ Visits', '2.2K+ Favorites', '30-Player Cap'],
    summary:
      'Atmospheric survival-horror night-shift hotel where players manage check-ins and room service while surviving lurking anomalies.',
    specs: [
      'Built multi-zone hotel interiors (lobby, guest corridors, service rooms, basement/jail sectors) engineered for horror sightlines and choke points.',
      'Tuned Future/ShadowMap lighting, localized PointLight/SpotLight falloff, fog density, and PBR materials.',
      'Enforced clean modular snap alignment, zero z-fighting, and CanCollide/CastShadow culling for 30-player servers.',
    ],
    url: 'https://www.roblox.com/games/70575351571626/BASEMENT-HOTEL-ANOMALY',
  },
  {
    id: 'PRJ-03',
    placeId: 'SHARE-PU',
    title: 'President University Official Release',
    studio: 'OnBlox Studios',
    category: ['onblox'],
    status: 'RELEASED',
    role: 'Lead Map Builder',
    image: '/images/president-university.jpg',
    stats: ['Official Campus', 'Public Release'],
    summary:
      'Official virtual campus experience recreating President University landmarks for interactive student orientation and public showcase.',
    specs: [
      'Recreated campus architecture at proportional player scale using modular building kits and exterior walkways.',
      'Structured spawn plazas and intuitive wayfinding for large virtual campus tours.',
    ],
    url: 'https://www.roblox.com/share?code=4cbb3f1e464d58498e29475dfc4ada9b&type=ExperienceDetails&stamp=1797271940377',
  },
  {
    id: 'PRJ-04',
    placeId: 'SHARE-COLDIAC',
    title: 'Coldiac Land',
    studio: 'OnBlox Studios',
    category: ['onblox'],
    status: 'RELEASED',
    role: 'Map Builder & Stage Designer',
    image: '/images/coldiac-land.jpg',
    stats: ['Branded World', 'Virtual Concert'],
    summary:
      'Interactive branded music & artist world built on Roblox for Coldiac fan engagement and live virtual stage showcases.',
    specs: [
      'Constructed branded music plaza, performance stage geometry, and clear crowd sightline zones.',
      'Balanced atmospheric stage lighting rigs and prop density for high client FPS.',
    ],
    url: 'https://www.roblox.com/share?code=565e1fe507609c40910f4dd16c7cd858&type=ExperienceDetails&stamp=1797271953266',
  },
  {
    id: 'PRJ-05',
    placeId: '117511136667389',
    title: 'AHQUOTE LAND',
    studio: 'OnBlox Studios',
    category: ['onblox'],
    status: 'CLIENT BUILD',
    role: 'Map Builder (Event Venue)',
    image: '/images/ahquote-land.jpg',
    stats: ['Oceanfront Venue', 'Live Gathering'],
    summary:
      'Oceanfront virtual event & community gathering venue featuring main stage, speaker rigs, sponsor backdrops, and structured open-air seating.',
    specs: [
      'Built oceanfront event plaza with modular stage, audio rigs, and branded sponsor signage.',
      'Designed open-air seating rows and crowd sightlines for large multiplayer events.',
    ],
    url: 'https://www.roblox.com/games/117511136667389/AHQUOTE-LAND',
  },
  {
    id: 'PRJ-06',
    placeId: '107064156536508',
    title: 'LOW SIGNAL: The Last Train',
    studio: 'OnBlox Studios',
    category: ['onblox', 'wip'],
    status: 'IN PROGRESS',
    role: 'Map Builder (Transit Horror)',
    image: '/images/low-signal.jpg',
    stats: ['Co-op Horror', '50-Player Cap'],
    summary:
      'Co-op horror story set in Dukuh Senja, a late-night MRT transit hub where players split roles (work vs. watch) with randomized fuse & key spawns.',
    specs: [
      'Designing late-night underground MRT platform concourses, maintenance corridors, and fuse/key rooms.',
      'Blocking co-op sightlines so one player operates objectives while a partner monitors corridors.',
    ],
    url: 'https://www.roblox.com/games/107064156536508/LOW-SIGNAL',
  },
  {
    id: 'PRJ-07',
    placeId: '86751499087111',
    title: 'Coal Empire [NEW!]',
    studio: 'Coal Empire Community',
    category: ['wip', 'scripting'],
    status: 'IN PROGRESS',
    role: 'Map Builder & LuaU Scripter',
    image: '/images/coal-empire.png',
    stats: ['194 Visits', '100% Upvotes'],
    summary:
      'Industrial mining progression simulator: mine, buy upgrades, sell resources, and scale from manual digging to an automated coal complex.',
    specs: [
      'Built industrial mining yard, ore excavation zones, and progression/upgrade hub layout.',
      'Scripted core LuaU mine-buy-sell economy loop and automated industrial tycoon mechanics.',
    ],
    url: 'https://www.roblox.com/games/86751499087111/Coal-Empire',
  },
  {
    id: 'PRJ-08',
    placeId: '115008314902830',
    title: 'Taman Ria',
    studio: 'OnBlox Studios',
    category: ['onblox', 'wip'],
    status: 'IN PROGRESS',
    role: 'Map Builder (Horror Theme Park)',
    image: '/images/taman-ria.jpg',
    stats: ['Horror Park', '50-Player Cap'],
    summary:
      'Abandoned amusement park horror experience ("The park was closed. The family vanished...") with chained gates, fog-drenched carnival grounds, and eerie rides.',
    specs: [
      'Building locked entrance gates, overgrown carnival rides, and atmospheric horror attraction zones.',
      'Tuning heavy ground fog, rain atmosphere, and shadow-cast lighting with strict draw-call budgets.',
    ],
    url: 'https://www.roblox.com/games/115008314902830/Taman-Ria-New-Building',
  },
];

export const ENGINEERING_PROJECTS = [
  {
    id: 'ENG-01',
    org: 'Waresys ERP Mobile',
    sourceUrl: 'https://github.com/Kalais64/WARESYS',
    role: 'Full Stack Developer',
    period: 'Aug 2024 – May 2025',
    location: 'Cikarang, Indonesia',
    metrics: ['-30% Manual Entry', '-40% Onboarding Time', '4 ERP Modules'],
    stack: ['Flutter', 'Firebase', 'RESTful APIs', 'Offline Local Storage'],
    highlights: [
      'Built a cross-platform Flutter ERP mobile app for SME warehouse operations, reducing manual data entry time by ~30%.',
      'Integrated Firebase backend APIs for real-time sync across Finance, Inventory, Sales, and HR modules with sub-second retrieval.',
      'Designed field-worker UI that cut onboarding time by 40% and implemented offline-first local storage for zero downtime during connectivity drops.',
    ],
  },
  {
    id: 'ENG-02',
    org: 'PT Jababeka Tbk',
    role: 'Project Leader (System Development)',
    period: 'Aug 2025 – Feb 2026',
    location: 'Jababeka Education Park',
    metrics: ['6+ Member Team', '-90% Miscommunication', 'Roblox USA Recognition'],
    stack: ['Full SDLC', 'Stakeholder Alignment', 'Roblox Studio', 'Agile'],
    highlights: [
      'Directed a 6+ member cross-functional team through full SDLC delivery under strict corporate deadlines.',
      'Served as primary technical liaison between developers and corporate stakeholders, cutting miscommunication by 90%.',
      'Drove thousands of initial user engagements and earned official recognition from Roblox USA executives.',
    ],
  },
  {
    id: 'ENG-03',
    org: 'Apple Swift Student Challenge',
    role: 'iOS Developer (Project-Based)',
    period: 'Feb 2026 – Mar 2026',
    location: 'Cupertino / Remote',
    metrics: ['3-Week Delivery', 'Zero Crashes', 'HIG Compliant'],
    stack: ['Swift', 'SwiftUI', 'MVVM'],
    highlights: [
      'Built a functional iOS prototype with SwiftUI and MVVM architecture in 3 weeks following Apple Human Interface Guidelines.',
      'Achieved zero crashes across full local testing and edge-case validation.',
    ],
  },
  {
    id: 'ENG-04',
    org: 'President University',
    role: 'Lead Developer — Campus Waste Sorting Simulation',
    period: '2025',
    location: 'Cikarang, Indonesia',
    metrics: ['University Rector Award', 'Epicor P2P Certified'],
    stack: ['Simulation Systems', 'Epicor Kinetic', 'SAP', 'Odoo'],
    highlights: [
      'Led end-to-end development of the Campus Waste Sorting Simulation System; awarded official recognition by the University Rector.',
      'Completed Professional Bootcamp: ERP – Epicor (2025), specializing in Procure-to-Pay (P2P) workflows and supply chain optimization.',
    ],
  },
];

// Modular Creative section — easy to update by replacing image/link fields later!
export const CREATIVE_HIGHLIGHTS = {
  organization: 'Shutter Photography — President University',
  role: 'Chairperson (President)',
  period: 'Aug 2025 – Apr 2026',
  metrics: [
    { value: '120+', label: 'Personnel Directed' },
    { value: '+40%', label: 'Team Output Efficiency' },
    { value: '+50%', label: 'Faster Field Decisions' },
    { value: '-15%', label: 'Event Overhead Costs' },
  ],
};

// Gallery — drop new photos in /public/gallery (+ a small copy in /public/gallery/thumbs)
// and add a line here. Categories drive the filter tabs.
export const GALLERY_CATEGORIES = [
  { key: 'event', label: 'Event', caption: "L'Oréal Corporate Event" },
  { key: 'concert', label: 'Concert', caption: 'Concert & Live Stage' },
  { key: 'automotive', label: 'Automotive', caption: 'Automotive Show' },
  { key: 'pageant', label: 'Putri Indonesia', caption: 'Putri Indonesia 2025' },
  { key: 'product', label: 'Product', caption: 'Product Photography' },
  { key: 'street', label: 'Street & Nature', caption: 'Street & Nature' },
];

const GALLERY_COUNTS = { event: 6, concert: 7, automotive: 7, pageant: 3, product: 4, street: 6 };

export const GALLERY = Object.entries(GALLERY_COUNTS).flatMap(([category, count]) =>
  Array.from({ length: count }, (_, i) => {
    const file = `${category}-${String(i + 1).padStart(2, '0')}.jpg`;
    return { category, src: `/gallery/${file}`, thumb: `/gallery/thumbs/${file}` };
  })
);

// Creative portfolio deck (pages rendered from the photography portfolio PDF)
export const CREATIVE_PORTFOLIO = {
  title: 'Photography & Creative Portfolio',
  pages: Array.from({ length: 14 }, (_, i) => `/creative-portfolio/page-${String(i + 1).padStart(2, '0')}.jpg`),
};

export const TECHNICAL_PIPELINE = {
  mapBuilding: [
    { key: 'Level Design', value: 'Greyboxing, sightline blocking, choke points, player flow & proportional scale' },
    { key: 'Geometry & Kits', value: 'Modular snap-grid kitbashing, CSG/MeshPart trim sheets, terrain sculpting' },
    { key: 'Lighting & Look', value: 'Future / ShadowMap, PBR SurfaceAppearance, Fog, ColorCorrection, Bloom' },
    { key: 'Optimization', value: 'StreamingEnabled, CastShadow & CanCollide/CanTouch culling, part budgets' },
    { key: 'Scene Hygiene', value: 'Structured Workspace folders, anchored/welded assemblies, zero z-fighting' },
  ],
  engineering: [
    { key: 'Roblox LuaU', value: 'Modular ModuleScripts, ReplicatedStorage / ServerScriptService separation' },
    { key: 'Game Systems', value: 'Tycoon economy loops, tool/inventory state, quest triggers, RemoteEvent guards' },
    { key: 'Full-Stack Dev', value: 'Flutter, React.js, Swift (SwiftUI), RESTful APIs, Firebase, Supabase, RDBMS' },
    { key: 'ERP & Process', value: 'Epicor Kinetic (P2P Certified), SAP, Odoo, BPR, Gap Analysis, WMS' },
    { key: 'Leadership', value: 'Agile / SDLC, ClickUp, Git/GitHub, SOP Development, Cross-Functional Ops' },
  ],
};
