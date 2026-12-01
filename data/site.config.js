/* ==========================================================================
   SITE CONFIG — edit this file to rebrand the whole website.
   Everything below is SAMPLE content. Replace names, numbers, contacts and
   images with your client's real, verified information before publishing.
   ========================================================================== */
window.SITE = {
  brand: {
    name: "AURELIA",                 // logo wordmark (big)
    tagline: "DEVELOPMENTS",         // small text under / beside the wordmark
    logoImage: "",                   // optional: "assets/img/logo.svg" (replaces the wordmark)
    title: "Aurelia Developments — Luxury Real Estate Developer",
    description: "Award-winning developer of landmark residential, commercial and hospitality destinations."
  },
  theme: {                           // colours are applied automatically
    accent: "#c9a46a",               // champagne gold
    accent2: "#7fd3e8",              // cool cyan glow
    bg: "#070b12"
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "Residences", href: "#residences" },
    { label: "Location", href: "#location" },
    { label: "Contact", href: "#contact" }
  ],
  hero: {
    eyebrow: "Premium Real Estate Developer",
    title: ["Designing", "landmarks of", "tomorrow."],
    text: "We conceive, build and deliver architecturally ambitious residences, towers and resorts — crafted for the way the world wants to live next.",
    videos: ["assets/video/hero.mp4"],          // add more files to make a rotating playlist
    poster: "assets/img/hero-poster.jpg",
    primary: { label: "Explore Portfolio", href: "#portfolio" },
    secondary: { label: "Book a Private Visit", href: "#contact" },
    enable3D: true                              // set false to disable the Three.js hero model
  },
  stats: [
    { value: 18, suffix: "+", label: "Years of Excellence" },
    { value: 4200, suffix: "+", label: "Homes Delivered" },
    { value: 36, suffix: "", label: "Landmark Projects" },
    { value: 98, suffix: "%", label: "Client Satisfaction" }
  ],
  partners: ["Foster & Co.", "Skyline Capital", "Meridian Bank", "Atlas Engineering", "Northwind Group", "Oak & Stone", "Helix Systems", "Verde Energy"],
  about: {
    eyebrow: "Who we are",
    title: "Architecture with purpose. Developments with permanence.",
    text: [
      "For nearly two decades we have shaped skylines and communities with an uncompromising focus on design, quality and long-term value.",
      "From concept to handover, every project is delivered by one integrated team — land, design, construction, sales and after-care — so promises made on day one are kept on handover day."
    ],
    points: ["In-house design & engineering studio", "Transparent payment plans & escrow-protected sales", "Sustainable, energy-efficient construction", "Dedicated after-sales & facility management"],
    image: "assets/img/p03-1.jpg",
    image2: "assets/img/p07-2.jpg"
  },
  services: [
    { icon: "building", title: "Residential Development", text: "Apartments, townhouses and signature villas planned around light, space and community." },
    { icon: "briefcase", title: "Commercial & Mixed-Use", text: "Grade-A offices and retail destinations engineered for performance and footfall." },
    { icon: "palm", title: "Hospitality & Resorts", text: "Branded residences and boutique resorts with world-class operators." },
    { icon: "ruler", title: "Design & Master Planning", text: "Award-winning architecture, landscape and interior design under one roof." },
    { icon: "key", title: "Sales & Investment Advisory", text: "Transparent guidance on pricing, payment plans, yields and resale value." },
    { icon: "shield", title: "Facility Management", text: "24/7 concierge, security and maintenance that protects your asset for decades." }
  ],
  process: [
    { title: "Vision & Land", text: "We identify high-growth locations and define a distinctive concept for each site." },
    { title: "Design & Approvals", text: "Our studio develops architecture, engineering and regulatory approvals in parallel." },
    { title: "Construction", text: "Tier-1 contractors, rigorous QA and monthly progress reporting for every buyer." },
    { title: "Handover & Care", text: "Snagging, handover, community management and long-term asset care." }
  ],
  amenities: [
    { icon: "pool", title: "Infinity Pools" }, { icon: "gym", title: "Wellness & Gym" }, { icon: "park", title: "Landscaped Parks" },
    { icon: "shield", title: "24/7 Security" }, { icon: "car", title: "Smart Parking" }, { icon: "wifi", title: "Smart-Home Ready" },
    { icon: "kids", title: "Kids' Zones" }, { icon: "spa", title: "Private Spa" }
  ],
  residences: [
    { id: "studio", name: "Studio", area: "48 m²", beds: "Studio", baths: 1, price: "From $120,000",
      rooms: [["Living / Sleeping",4,4,52,38],["Kitchen",58,4,38,20],["Bath",58,28,38,14],["Balcony",4,46,92,16]] },
    { id: "one", name: "1 Bedroom", area: "72 m²", beds: 1, baths: 1, price: "From $185,000",
      rooms: [["Living",4,4,48,34],["Kitchen",56,4,40,18],["Bedroom",56,26,40,22],["Bath",4,42,24,20],["Balcony",32,42,64,20]] },
    { id: "two", name: "2 Bedroom", area: "118 m²", beds: 2, baths: 2, price: "From $290,000",
      rooms: [["Living & Dining",4,4,52,30],["Kitchen",60,4,36,16],["Master",60,24,36,22],["Bedroom 2",4,38,26,24],["Bath",34,38,22,12],["Bath",34,52,22,10],["Terrace",60,50,36,12]] },
    { id: "pent", name: "Penthouse", area: "260 m²", beds: 4, baths: 5, price: "On request",
      rooms: [["Grand Living",4,4,46,30],["Kitchen",54,4,24,16],["Dining",54,24,24,12],["Master Suite",82,4,14,34],["Bedroom 2",4,38,22,24],["Bedroom 3",30,38,22,24],["Bedroom 4",56,38,22,24],["Sky Terrace",82,42,14,20]] }
  ],
  brochure: "",                                    // e.g. "assets/brochure.pdf"
  location: {
    title: "Connected to everything that matters",
    text: "Our flagship communities sit minutes from business districts, international schools, hospitals and leisure.",
    lat: 25.2048, lon: 55.2708, zoom: 0.06,        // map centre (sample)
    points: [["Business District","8 min"],["International Airport","20 min"],["Waterfront & Beach","12 min"],["Top Schools","6 min"],["Medical Centre","9 min"]]
  },
  testimonials: [
    { name: "Sample Client One", role: "Homeowner", text: "From the first viewing to the keys in my hand, the team was transparent and professional. The finishing quality is exceptional." },
    { name: "Sample Client Two", role: "Investor", text: "Payment plans were clear, progress updates were regular and the asset has appreciated well above projection." },
    { name: "Sample Client Three", role: "Business Owner", text: "We relocated our headquarters into their tower. Design, amenities and management are world-class." }
  ],
  team: [
    { name: "Sample Name", role: "Founder & CEO" }, { name: "Sample Name", role: "Chief Architect" },
    { name: "Sample Name", role: "Head of Construction" }, { name: "Sample Name", role: "Director of Sales" }
  ],
  faqs: [
    { q: "Can overseas buyers purchase your properties?", a: "Yes. Our sales team guides overseas buyers through documentation, payment and registration end-to-end." },
    { q: "What payment plans are available?", a: "Flexible plans from a low down-payment with milestone-linked instalments. Ask our team for the current plan on each project." },
    { q: "How do I track construction progress?", a: "Every buyer receives monthly photo and video progress reports and can schedule a site visit at any time." },
    { q: "Do you offer property management?", a: "Yes. Our facility-management arm handles leasing, maintenance and concierge services." }
  ],
  contact: {
    heading: "Let's build something remarkable.",
    text: "Tell us what you are looking for and a senior advisor will respond within one business day.",
    address: "Your Office Address, City, Country",
    phone: "+00 000 000 0000",
    whatsapp: "000000000000",                   // digits only, with country code
    email: "hello@yourdomain.com",
    hours: "Mon – Sat · 9:00 – 18:00"
  },
  social: [ { label: "Instagram", href: "#" }, { label: "LinkedIn", href: "#" }, { label: "YouTube", href: "#" }, { label: "Facebook", href: "#" } ],
  leadEndpoint: "",   // optional: Formspree / Google Apps Script / Make webhook URL. Leads are always kept in the browser too.
  chatbot: {
    name: "Aria",
    subtitle: "Virtual property advisor",
    welcome: "Hello! I'm Aria, your virtual property advisor. How can I help you today?",
    chips: ["View projects", "Prices & payment plans", "Book a site visit", "Contact the team"],
    fallback: "I didn't quite catch that. I can help with projects, prices, payment plans, locations, site visits and contact details — or I can connect you with a human advisor.",
    intents: [
      { keys: ["hello", "hi ", "salam", "assalam", "hey", "good morning", "good evening"], reply: "Hello and welcome! Are you looking for a home, an investment or a commercial space?", chips: ["Home to live in", "Investment", "Commercial space"] },
      { keys: ["price", "cost", "rate", "qeemat", "budget", "how much", "starting"], reply: "Pricing depends on the project and unit type — apartments start from around $120,000 (sample figure). Flexible payment plans are available. Share your details and an advisor will send the current price list.", chips: ["Book a site visit", "Payment plans"], lead: true },
      { keys: ["payment plan", "instal", "installment", "down payment", "emi", "finance", "mortgage"], reply: "We offer milestone-based payment plans with a low down-payment, and we can introduce partner banks for mortgages. An advisor can tailor a plan to your budget.", chips: ["Book a site visit", "View projects"], lead: true },
      { keys: ["location", "where", "address", "map", "area", "kahan"], reply: "Our communities are in prime, well-connected locations. See the Location section for travel times, or ask for the exact address of a specific project.", chips: ["View projects", "Contact the team"], jump: "#location" },
      { keys: ["visit", "viewing", "appointment", "tour", "show me", "meet"], reply: "I'd be glad to arrange a private site visit.", lead: true },
      { keys: ["amenit", "facility", "gym", "pool", "park", "security"], reply: "Our communities include infinity pools, wellness centres, landscaped parks, 24/7 security, smart parking and smart-home-ready apartments.", chips: ["View projects", "Book a site visit"], jump: "#residences" },
      { keys: ["handover", "delivery", "ready", "completion", "possession"], reply: "We have completed, under-construction and upcoming projects. Each project page shows its status and expected handover.", chips: ["View projects"] },
      { keys: ["invest", "roi", "yield", "rental", "return", "appreciation"], reply: "Many buyers invest for rental yield and capital growth. An advisor can share the latest yield and resale data for each community.", chips: ["Book a site visit", "Prices & payment plans"], lead: true },
      { keys: ["overseas", "foreign", "abroad", "international buyer", "expat"], reply: "Yes — overseas buyers are welcome. We guide you through documentation, payment and registration remotely.", chips: ["Book a site visit"], lead: true },
      { keys: ["contact", "phone", "call", "email", "whatsapp", "number", "human", "agent", "advisor"], reply: "You can reach the team directly:", contact: true },
      { keys: ["thank", "shukria", "great", "ok thanks"], reply: "You're very welcome! Is there anything else I can help with?", chips: ["View projects", "Contact the team"] }
    ]
  }
};
