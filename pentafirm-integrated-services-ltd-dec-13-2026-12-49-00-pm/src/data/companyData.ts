import heroConstructionImg from '../assets/images/hero_construction_site_1795639833190.jpg';
import engineeringTeamImg from '../assets/images/about_engineering_team_1795639833757.jpg';
import commercialComplexImg from '../assets/images/project_commercial_complex_1795639834496.jpg';
import roadDrainageImg from '../assets/images/project_road_drainage_1795639834745.jpg';
import modernResidenceImg from '../assets/images/project_modern_residence_1795639835198.jpg';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  idealFor: string;
}

export interface OtherServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Buildings' | 'Civil & Roads' | 'Engineering & Renovation';
  location: string;
  year: string;
  scopeSummary: string;
  description: string;
  image: string;
  video?: string;
  metrics: { label: string; value: string }[];
  specifications: string[];
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export interface DeliveryStep {
  step: string;
  title: string;
  detail: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  organization: string;
  location: string;
}

export const COMPANY_INFO = {
  brandShort: 'Pentafirm',
  legalName: 'Pentafirm Integrated Services Ltd',
  tagline: 'Revolutionizing the built environment',
  rcNumber: 'RC: 1625400',
  address: 'MCC Road, Beside Immaculate School, Before Umanu Junction, Amogbo, Nsukka, Enugu State, Nigeria',
  shortAddress: 'MCC Road, Amogbo, Nsukka, Enugu State',
  phoneDisplay: '0811 176 6665',
  phoneHref: 'tel:+2348111766665',
  whatsappDisplay: '+234 806 560 7435',
  whatsappNumber: '2348065607435',
  email: 'pentafirmservicesltd@gmail.com',
  workingHours: '9:00 AM – 6:00 PM, Monday – Saturday',
  areasServed: ['Enugu State', 'Anambra State', 'Delta State', 'Ebonyi State', 'Imo State', 'Abia State'],
  social: {
    tiktok: {
      label: 'TikTok',
      handle: '@pentafirm_integrated',
      url: 'https://www.tiktok.com/@pentafirm_integrated',
    },
    instagram: {
      label: 'Instagram',
      handle: '@pentafirm_integrated_service',
      url: 'https://www.instagram.com/pentafirm_integrated_service?avpt=MTc1bXV2a2kwdThsaA==',
    },
  },
};

export const HERO_IMAGE = heroConstructionImg;
export const TEAM_IMAGE = engineeringTeamImg;
export const COMPANY_LOGO = './assets/aistudio/WhatsApp_Image_2026-11-25_at_9.13.52_PM_83d2bc1a.jpeg';

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'construction-services',
    number: '01',
    title: 'Construction Services',
    summary:
      'Turnkey execution of residential developments, commercial complexes, civil works, and resilient public infrastructure built to endure regional terrain and climate demands.',
    deliverables: [
      'Residential and Commercial Building Construction',
      'Civil Engineering Works & Earthworks',
      'Infrastructure Development (roads, bridges, and drainage systems)',
    ],
    outcome: 'Structurally certified builds delivered with transparent material specifications and schedule discipline.',
    idealFor: 'Private estate developers, corporate headquarters, municipal road networks, and institutional campuses.',
  },
  {
    id: 'project-management',
    number: '02',
    title: 'Project Management',
    summary:
      'End-to-end site leadership that aligns subcontractors, procurement timelines, cost controls, and rigorous quality assurance from mobilization to commissioning.',
    deliverables: [
      'Comprehensive project planning and execution',
      'Resource allocation and cost management',
      'Quality assurance and risk management',
    ],
    outcome: 'Predictable project budgets, zero unverified material substitutions, and milestone-driven delivery.',
    idealFor: 'Multi-phase commercial builds, institutional expansions, and diaspora-funded developments requiring reliable oversight.',
  },
  {
    id: 'design-engineering',
    number: '03',
    title: 'Design and Engineering',
    summary:
      'Integrated architectural concepts and structural engineering calculations backed by soil investigation and environmental impact rigor before ground is broken.',
    deliverables: [
      'Architectural design services',
      'Structural and civil engineering design solutions',
      'Environmental impact assessments',
    ],
    outcome: 'Build-ready drawings and structural specifications engineered for safety, ventilation, and cost efficiency.',
    idealFor: 'Greenfield sites, sloped Nsukka & Enugu terrain developments, and multi-story reinforced concrete structures.',
  },
  {
    id: 'renovation-maintenance',
    number: '04',
    title: 'Renovation and Maintenance',
    summary:
      'Targeted structural retrofits, modern interior-exterior refurbishing, ongoing facility maintenance, and durable external landscaping that extend asset lifespan.',
    deliverables: [
      'Building renovation and refurbishing',
      'Facility management and maintenance services',
      'Landscape and external works',
    ],
    outcome: 'Revitalized commercial and residential assets with upgraded MEP systems, waterproofing, and site drainage.',
    idealFor: 'Existing commercial plazas, educational institutions, hospitality buildings, and private residences.',
  },
  {
    id: 'consultancy-services',
    number: '05',
    title: 'Consultancy Services',
    summary:
      'Independent technical advisory, pre-investment feasibility studies, and Nigerian statutory compliance guidance to de-risk capital expenditure.',
    deliverables: [
      'Construction consultancy and advisory',
      'Feasibility studies and project assessments',
      'Compliance and regulatory consultancy',
    ],
    outcome: 'Actionable cost estimates, regulatory permit readiness, and objective structural audit reporting.',
    idealFor: 'Land acquisition due diligence, corporate capital projects, and statutory approval planning.',
  },
];

export const OTHER_SERVICES: OtherServiceItem[] = [
  {
    id: 'block-manufacturing-supply',
    number: '01',
    title: 'Block Manufacturing and Supply',
    summary:
      'Machine-vibrated sandcrete hollow and solid blocks engineered for uniform compressive strength, crisp edges, and reliable bulk site delivery across Nsukka, Enugu, and surrounding corridors.',
    highlights: [
      '6-inch & 9-inch load-bearing sandcrete blocks',
      'Interlocking paving stones & concrete kerbs',
      'Proper water-curing & scheduled site haulage',
    ],
  },
  {
    id: 'solar-installation-maintenance',
    number: '02',
    title: 'Solar Installation and Maintenance',
    summary:
      'Dependable off-grid and hybrid solar power systems sized for residential homes, commercial plazas, and institutional facilities—reducing generator reliance with clean, quiet energy.',
    highlights: [
      'Load auditing, inverter & lithium battery sizing',
      'Monocrystalline rooftop & ground-mount arrays',
      'Surge protection & periodic panel maintenance',
    ],
  },
  {
    id: 'electrical-installation-maintenance',
    number: '03',
    title: 'Electrical Installation and Maintenance',
    summary:
      'Safe, code-compliant first-fix and second-fix electrical engineering—from concealed conduit layouts and balanced distribution boards to automated changeover and earthing protection.',
    highlights: [
      'Residential & commercial full-building wiring',
      'Distribution boards, earthing & lightning arrestors',
      'Fault diagnostics, load balancing & upgrades',
    ],
  },
  {
    id: 'plumbing-installation-repairs',
    number: '04',
    title: 'Plumbing Installation and Repairs',
    summary:
      'Leak-free water supply reticulation, sanitary ware installation, and durable waste drainage piping designed to maintain steady pressure and prevent concealed dampness.',
    highlights: [
      'PPR / PEX hot & cold water pipework & tanks',
      'Bathroom, kitchen & borehole reticulation fit-outs',
      'Leak detection, stack clearing & pipe repairs',
    ],
  },
  {
    id: 'general-building-construction',
    number: '05',
    title: 'General Building and Construction Services',
    summary:
      'Responsive day-to-day building execution for standalone homes, perimeter security walls, retail shops, structural concreting, roofing, and finishing works.',
    highlights: [
      'Substructure foundations, slabs & lintel works',
      'Masonry walling, plastering, tiling & roofing',
      'Perimeter fencing, gatehouses & compound works',
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Expert Multidisciplinary Team',
    description:
      'Our civil engineers, architects, quantity surveyors, and site supervisors bring deep regional field experience across South-East and South-South Nigeria.',
  },
  {
    number: '02',
    title: 'Rigorous Quality Assurance',
    description:
      'Every pour, reinforcement cage, and asphalt layer undergoes strict concrete cube testing, slump checks, and dimensional verification against international codes.',
  },
  {
    number: '03',
    title: 'Customer-Centric Collaboration',
    description:
      'We maintain open weekly progress reporting, milestone cost transparency, and direct executive access so your vision translates faithfully on site.',
  },
  {
    number: '04',
    title: 'Sustainability & Compliance',
    description:
      'Registered under Nigerian law (RC: 1625400), we prioritize erosion-conscious drainage design, responsible sourcing, and full statutory compliance.',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'pentafirm-terracotta-residence',
    title: 'Heritage-Patterned Terracotta Luxury Residence',
    category: 'Buildings',
    location: 'Enugu State',
    year: '2025',
    scopeSummary: 'Finished Turnkey Luxury Residence · Architecture, Structural Build & Landscape',
    description:
      'This is that clean Pentafirm look — beige, terracotta, white and black, with Nigerian patterns meeting luxury architecture. Sculpted terracotta arches and an embossed geometric feature tower anchor crisp white monolithic volumes, complemented by custom black-and-beige patterned entry gates, double-height black aluminum glazing, and natural travertine courtyard paving.',
    image: './assets/aistudio/WhatsApp_Image_2026-11-27_at_8.28.39_PM_9d0b0e05.jpeg',
    metrics: [
      { label: 'Signature Finish', value: 'Terracotta & Travertine' },
      { label: 'Delivery Scope', value: 'Turnkey Build' },
      { label: 'Handover Status', value: 'Completed' },
    ],
    specifications: [
      'Custom matte-black steel entry and pedestrian gates inlaid with traditional Nigerian geometric motifs',
      'Hand-troweled terracotta lime render over reinforced masonry arches and embossed vertical relief panels',
      'Natural beige travertine stone courtyard terraces with built-in terracotta planters and desert-tropical landscaping',
    ],
  },
  {
    id: 'enugu-neoclassical-duplex',
    title: 'Grand Contemporary Detached Duplex',
    category: 'Buildings',
    location: 'Enugu State',
    year: '2025',
    scopeSummary: 'Completed Turnkey Residential Build · Structural Frame, Facade & Compound',
    description:
      'Delivered from foundation to finish in Enugu State, this two-story detached residence pairs double-height black casement windows and horizontal facade scoring with brick-clad portico piers, dual classical entry columns, smoked-glass balcony balustrades, and a dark stone-coated pitched roof.',
    image: modernResidenceImg,
    video: './assets/aistudio/WhatsApp_Video_2026-11-29_at_11.34.02_AM_8105f3db.mp4',
    metrics: [
      { label: 'Structure', value: '2-Story Detached' },
      { label: 'Delivery Scope', value: 'Foundation to Finish' },
      { label: 'Handover Status', value: 'Completed' },
    ],
    specifications: [
      'Reinforced concrete portico columns anchored on textured brick-clad plinth bases and entry steps',
      'Full-height black aluminum casement glazing framed by scored white exterior stucco pilasters',
      'Tempered smoked-glass balcony railings, stone-coated roof tiles, and rigid concrete compound paving',
    ],
  },
  {
    id: 'enugu-terrace-interior-fitout',
    title: 'Modern Terrace Residences & Bespoke Interior Fit-Out',
    category: 'Buildings',
    location: 'Enugu State',
    year: '2025',
    scopeSummary: 'Multi-Unit Residential Build & Custom Kitchen / Living Carpentry',
    description:
      'A clean contemporary residential terrace development in Enugu delivering crisp white elevations, smoked-glass balconies, and interlocked estate paving alongside precision interior finishing—featuring floor-to-ceiling marble-veined wall tiling, custom matte-wood kitchen cabinetry, integrated appliance housings, and recessed living-room media paneling.',
    image: commercialComplexImg,
    video: './assets/aistudio/WhatsApp_Video_2026-11-29_at_11.34.01_AM_2abe8fae.mp4',
    metrics: [
      { label: 'Delivery Scope', value: 'Build & Interior' },
      { label: 'Estate Road', value: 'Interlocked Paving' },
      { label: 'Handover Status', value: 'Completed' },
    ],
    specifications: [
      'Multi-unit reinforced masonry terrace blocks with black casement glazing and perimeter boundary fencing',
      'Bespoke full-height modular kitchen cabinetry with integrated oven tower and concealed appliance bays',
      'Large-format marble-effect porcelain wall cladding, POP ceiling recesses, and custom TV console framing',
    ],
  },
  {
    id: 'enugu-commercial-plaza',
    title: 'Four-Story Corporate & Commercial Plaza',
    category: 'Buildings',
    location: 'Enugu Metropolis, Enugu State',
    year: '2025',
    scopeSummary: 'Design-Build Commercial Structure · 3,400 sqm Gross Floor Area',
    description:
      'Full structural design, reinforced concrete frame construction, solar-shading architectural facade, and external paved parking forecourt engineered for multi-tenant corporate offices.',
    image: commercialComplexImg,
    metrics: [
      { label: 'Floor Area', value: '3,400 sqm' },
      { label: 'Completion', value: '14 Months' },
      { label: 'Concrete Grade', value: 'C30 / C35' },
    ],
    specifications: [
      'Deep pad & strip foundation engineered after geotechnical borehole profiling',
      'Integrated storm-water harvesting and perimeter concrete drainage channels',
      'Curtain-wall glazing with precast aluminum solar fins for thermal load reduction',
    ],
  },
  {
    id: 'nsukka-corridor-road',
    title: 'Arterial Asphalt Road, Bridge & Storm Drainage',
    category: 'Civil & Roads',
    location: 'Nsukka – Umanu Corridor, Enugu State',
    year: '2024',
    scopeSummary: 'Civil Engineering & Infrastructure · 4.8 km Dual Carriageway & Culverts',
    description:
      'Heavy-duty earthworks, laterite sub-base stabilization, asphaltic concrete wearing course, reinforced concrete storm channels, and bridge abutment protection built to resist seasonal runoff.',
    image: roadDrainageImg,
    metrics: [
      { label: 'Roadway Span', value: '4.8 km' },
      { label: 'Drainage Runs', value: '9.6 km' },
      { label: 'Asphalt Course', value: '50 mm Wearing' },
    ],
    specifications: [
      'CBR-tested crushed stone base and prime coat bitumen tack application',
      'Reinforced concrete line drains and box culverts sized for peak rainy-season discharge',
      'Thermoplastic lane markings, kerbstones, and solar street lighting foundations',
    ],
  },
  {
    id: 'asaba-executive-villa',
    title: 'Cantilevered Contemporary Private Residence',
    category: 'Buildings',
    location: 'Asaba, Delta State',
    year: '2025',
    scopeSummary: 'Residential Turnkey Build & Landscape · 680 sqm Living Space',
    description:
      'Architectural execution of a bespoke cantilevered concrete and timber residence featuring expansive floor-to-ceiling glazing, acoustic insulation, and interlocking stone external works.',
    image: modernResidenceImg,
    metrics: [
      { label: 'Built Area', value: '680 sqm' },
      { label: 'Completion', value: '10 Months' },
      { label: 'Cantilever Span', value: '4.2 m Clear' },
    ],
    specifications: [
      'Post-tensioned slab reinforcement for wide-span column-free living spaces',
      'Concealed MEP routing, smart load distribution, and water filtration plant room',
      'Granite-edged driveway, subsurface drainage, and tropical landscape grading',
    ],
  },
  {
    id: 'awka-facility-retrofit',
    title: 'Institutional Campus Structural Retrofit & External Works',
    category: 'Engineering & Renovation',
    location: 'Awka, Anambra State',
    year: '2024',
    scopeSummary: 'Renovation, Consultancy & Facility Upgrade · 3 Academic Blocks',
    description:
      'Comprehensive structural assessment, roof truss rehabilitation, waterproofing, facade restoration, and perimeter stormwater channel reconstruction for an active institutional complex.',
    image: engineeringTeamImg,
    metrics: [
      { label: 'Structures', value: '3 Blocks' },
      { label: 'Schedule', value: '16 Weeks' },
      { label: 'Site Safety', value: '0 Incidents' },
    ],
    specifications: [
      'Non-destructive concrete rebound hammer testing and structural audit prior to retrofit',
      'Long-span aluminum roofing replacement with thermal foil insulation',
      'Phased execution plan allowing uninterrupted adjacent campus operations',
    ],
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    step: '01',
    title: 'Site Assessment & Feasibility',
    detail:
      'Topographical survey, geotechnical soil verification, and realistic bill of quantities before work commences.',
  },
  {
    step: '02',
    title: 'Architectural & Structural Design',
    detail:
      'Code-compliant engineering drawings, drainage hydraulics, and regulatory permit documentation.',
  },
  {
    step: '03',
    title: 'Controlled Site Execution',
    detail:
      'Dedicated project management, tested concrete & steel sourcing, and weekly milestone progress reports.',
  },
  {
    step: '04',
    title: 'Quality Verification & Handover',
    detail:
      'Joint snagging inspection, MEP load commissioning, as-built documentation, and post-handover maintenance support.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Before engaging Pentafirm, our previous contractor stalled on stormwater drainage around the sloped perimeter. Pentafirm redesigned the retaining channels, maintained weekly cost reporting, and delivered our commercial plaza two weeks ahead of the revised handover schedule.',
    name: 'Engr. Chukwudi Okafor',
    role: 'Director of Facilities',
    organization: 'Eastern Crest Properties Ltd',
    location: 'Enugu State',
  },
  {
    quote:
      'Managing a residential build in Delta State from abroad felt risky until Pentafirm took over project management. Their concrete test records, transparent BOQ breakdowns, and disciplined site supervision gave our family complete confidence from foundation to finishing.',
    name: 'Dr. Ngozi Ekechukwu',
    role: 'Principal Investor',
    organization: 'Private Residential Development',
    location: 'Asaba, Delta State',
  },
];
