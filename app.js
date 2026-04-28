const localities = [
  {
    name: "Whitefield",
    zone: "East IT corridor",
    market: [7500, 11000],
    plot: [7500, 11000],
    home: [9000, 14000],
    agriculture: [2500, 5200],
    guidance: [5500, 9000],
    growth: 0.095,
    infra: 86,
    tags: ["Operational Purple Line metro", "ITPL and EPIP demand", "High apartment supply"],
    story:
      "Whitefield is a mature IT market with strong end-user demand, operational metro access and steady rental depth. Prices move street by street, with main-road and metro-close stock trading above inner-lane plots."
  },
  {
    name: "Sarjapur Road",
    zone: "South-east growth belt",
    market: [7200, 10500],
    plot: [7200, 10500],
    home: [8500, 13500],
    agriculture: [2200, 4800],
    guidance: [10500, 11500],
    growth: 0.105,
    infra: 88,
    tags: ["IT corridor expansion", "ORR access", "High future-connectivity premium"],
    story:
      "Sarjapur Road is a fast-appreciating corridor because of IT demand, ORR access and planned connectivity improvements. Check exact approach road and water/legal status carefully because micro-location variation is high."
  },
  {
    name: "Electronic City",
    zone: "South IT hub",
    market: [6000, 9000],
    plot: [6000, 9000],
    home: [7000, 10500],
    agriculture: [1600, 3600],
    guidance: [5900, 7800],
    growth: 0.085,
    infra: 80,
    tags: ["Large IT employment base", "Metro-led upside", "More affordable entry point"],
    story:
      "Electronic City remains comparatively affordable for the IT belt while benefiting from strong office demand and improving metro access. Plots near arterial roads and gated layouts command a premium."
  },
  {
    name: "Devanahalli",
    zone: "Airport corridor",
    market: [4500, 8000],
    plot: [4500, 8600],
    home: [5500, 12000],
    agriculture: [900, 2500],
    guidance: [5000, 7800],
    growth: 0.11,
    infra: 82,
    tags: ["Airport proximity", "Long-term plotted demand", "Project-led appreciation"],
    story:
      "Devanahalli is a long-horizon land market driven by airport proximity, industrial activity and large township launches. Current public listing bands show a wide spread: agricultural/private raw land can be far lower, while branded plotted communities near the airport command a strong premium."
  },
  {
    name: "Hebbal",
    zone: "North premium corridor",
    market: [9000, 13000],
    plot: [9000, 13000],
    home: [11000, 17000],
    agriculture: [3200, 6500],
    guidance: [8500, 12000],
    growth: 0.082,
    infra: 84,
    tags: ["Manyata Tech Park access", "Airport road advantage", "Premium residential demand"],
    story:
      "Hebbal has premium pricing due to airport-road connectivity, employment access and mature social infrastructure. Upside is steadier than speculative corridors because much of the connectivity premium is already priced in."
  },
  {
    name: "Yelahanka",
    zone: "North residential corridor",
    market: [6500, 9000],
    plot: [6500, 9000],
    home: [7500, 11500],
    agriculture: [1800, 4200],
    guidance: [8750, 11550],
    growth: 0.08,
    infra: 76,
    tags: ["Airport-side demand", "Good residential layouts", "Moderate growth risk"],
    story:
      "Yelahanka is a stable residential market with airport-side demand and livable layouts. Pricing differs sharply between older layouts, gated communities and peripheral village pockets."
  },
  {
    name: "Hennur Road",
    zone: "North-east corridor",
    market: [7500, 11000],
    plot: [7500, 11000],
    home: [8500, 13500],
    agriculture: [2000, 4500],
    guidance: [7000, 9800],
    growth: 0.09,
    infra: 78,
    tags: ["North-east growth", "Access to Manyata side", "Family housing demand"],
    story:
      "Hennur Road is popular with mid-budget buyers looking for access to north and east Bengaluru. Better road frontage and proximity to established schools raise the fair rate."
  },
  {
    name: "Kanakapura Road",
    zone: "South residential belt",
    market: [6500, 10500],
    plot: [6500, 10500],
    home: [7500, 12500],
    agriculture: [1700, 3900],
    guidance: [7500, 9000],
    growth: 0.078,
    infra: 77,
    tags: ["Metro corridor benefit", "Villas and plotted layouts", "Value-conscious buyers"],
    story:
      "Kanakapura Road benefits from metro reach and relatively lower entry prices than core south Bengaluru. Layout approval, distance from metro and water access matter strongly."
  },
  {
    name: "Indiranagar",
    zone: "Central premium",
    market: [15000, 25000],
    plot: [15000, 25000],
    home: [16000, 28000],
    agriculture: [7000, 12000],
    guidance: [10000, 20000],
    growth: 0.06,
    infra: 92,
    tags: ["Premium scarcity", "Metro and CBD proximity", "Strong resale liquidity"],
    story:
      "Indiranagar is a scarce, mature premium market. Future appreciation is usually steadier, but clean-title independent sites hold value because supply is limited."
  },
  {
    name: "Koramangala",
    zone: "Central-south premium",
    market: [14000, 25000],
    plot: [14000, 25000],
    home: [16000, 28000],
    agriculture: [6500, 11500],
    guidance: [10000, 19000],
    growth: 0.062,
    infra: 90,
    tags: ["Premium social infrastructure", "Startup and office demand", "Low land supply"],
    story:
      "Koramangala has high rates due to limited land supply, strong rental demand and mature social infrastructure. Layout block and road width can change value materially."
  },
  {
    name: "HSR Layout",
    zone: "South-east premium",
    market: [13000, 22000],
    plot: [13000, 22000],
    home: [15000, 25000],
    agriculture: [5200, 9000],
    guidance: [9500, 17000],
    growth: 0.068,
    infra: 88,
    tags: ["Planned layout", "ORR access", "Strong family demand"],
    story:
      "HSR Layout trades at a premium for planned streets, ORR access and strong end-user demand. Corner plots and wider roads deserve higher rates."
  },
  {
    name: "Begur",
    zone: "South emerging",
    market: [6000, 8500],
    plot: [6000, 8500],
    home: [6500, 10000],
    agriculture: [1400, 3200],
    guidance: [7000, 8000],
    growth: 0.082,
    infra: 70,
    tags: ["Affordable south market", "Improving access", "Layout quality varies"],
    story:
      "Begur is an affordable south Bengaluru option with improving access. Verify layout approval, drainage and approach roads before pricing it close to stronger corridors."
  },
  {
    name: "Mysore Road",
    zone: "West corridor",
    market: [6000, 8500],
    plot: [6000, 8500],
    home: [6500, 10000],
    agriculture: [1300, 3100],
    guidance: [7500, 8500],
    growth: 0.075,
    infra: 73,
    tags: ["Metro and highway access", "Industrial and residential mix", "Moderate pricing"],
    story:
      "Mysore Road benefits from metro and highway connectivity, with mixed industrial and residential demand. Value depends on distance from stations and quality of surrounding development."
  },
  {
    name: "Manual Bengaluru estimate",
    zone: "Custom",
    market: [6500, 10000],
    plot: [6500, 10000],
    home: [7500, 12000],
    agriculture: [1500, 3800],
    guidance: [6000, 8500],
    growth: 0.075,
    infra: 65,
    tags: ["Use when area is not listed", "Adjust location advantages", "Verify with local data"],
    story:
      "Use this custom estimate for a micro-area not listed above. Treat the output as a starting point and replace the base rate with recent nearby sale quotes whenever available."
  }
];

localities.push(
  ...[
    createLocality("Jayanagar", "South premium", [13000, 22000], 0.065, 90, ["Metro and core-south access", "Scarce independent sites", "Strong resale liquidity"]),
    createLocality("JP Nagar", "South residential", [8500, 15000], 0.074, 84, ["Established residential demand", "Metro reach in pockets", "Phase-wise price variation"]),
    createLocality("Banashankari", "South-west residential", [8000, 14500], 0.072, 82, ["Large residential catchment", "Metro access in select pockets", "Plot quality varies by stage"]),
    createLocality("Basavanagudi", "Old south premium", [14000, 24000], 0.06, 91, ["Heritage premium", "Low land supply", "Strong end-user market"]),
    createLocality("Malleshwaram", "Old north-west premium", [14500, 24500], 0.06, 91, ["Central scarcity", "Metro and civic access", "High liquidity for clean title"]),
    createLocality("Rajajinagar", "West premium", [11500, 19000], 0.066, 87, ["Metro and mall access", "Mature social infrastructure", "Strong west Bengaluru demand"]),
    createLocality("Vijayanagar", "West residential", [8500, 14500], 0.07, 82, ["Metro corridor", "Established residential layouts", "Good resale demand"]),
    createLocality("RT Nagar", "North central", [9000, 15500], 0.068, 82, ["Central-north access", "Airport road proximity", "Mixed plot and apartment market"]),
    createLocality("Sahakara Nagar", "North residential", [8500, 14500], 0.072, 82, ["Airport-side demand", "Planned residential feel", "Good family buyer base"]),
    createLocality("Vidyaranyapura", "North residential", [6500, 10500], 0.073, 76, ["Affordable north option", "Stable layouts", "Airport-side growth spillover"]),
    createLocality("Jakkur", "North growth corridor", [7500, 12500], 0.083, 80, ["Airport-road influence", "Premium apartment activity", "Lake and approach-road variation"]),
    createLocality("Thanisandra", "North-east growth", [7500, 12000], 0.086, 80, ["Manyata access", "New apartment supply", "Road upgrade premium"]),
    createLocality("Bagalur", "Airport growth belt", [4800, 8500], 0.105, 78, ["Airport corridor", "Township launches", "Long-horizon land upside"]),
    createLocality("IVC Road", "Airport plotted corridor", [4200, 8500], 0.108, 78, ["Premium plotted projects", "Airport proximity", "High micro-location spread"]),
    createLocality("Doddaballapur Road", "North plotted belt", [3800, 7600], 0.098, 75, ["Industrial and plotted demand", "Airport-side long-term growth", "Title quality matters"]),
    createLocality("Hoskote", "East industrial-growth belt", [4200, 8000], 0.092, 74, ["Industrial corridor", "Highway access", "Affordable plotted demand"]),
    createLocality("Budigere Cross", "East-airport connector", [5500, 9500], 0.098, 78, ["Airport and east Bengaluru access", "Township development", "Project-level variation"]),
    createLocality("Kadugodi", "East metro belt", [7000, 11000], 0.087, 82, ["Whitefield metro spillover", "Residential demand", "Rail and road access"]),
    createLocality("Hoodi", "East IT residential", [8000, 12500], 0.083, 84, ["Metro-side demand", "IT corridor access", "Apartment and plot scarcity"]),
    createLocality("Mahadevapura", "East IT core", [9000, 14500], 0.08, 86, ["ORR IT access", "Metro influence", "Strong rental market"]),
    createLocality("KR Puram", "East transit hub", [7000, 11500], 0.082, 80, ["Rail and metro interchange", "East Bengaluru connectivity", "Traffic and micro-road variation"]),
    createLocality("Marathahalli", "ORR IT belt", [9000, 14500], 0.078, 85, ["ORR job demand", "Strong rental base", "High traffic sensitivity"]),
    createLocality("Bellandur", "ORR premium IT belt", [10500, 16500], 0.078, 85, ["ORR offices", "High apartment demand", "Lake-buffer checks needed"]),
    createLocality("Kadubeesanahalli", "ORR tech node", [10500, 16500], 0.08, 86, ["Direct tech-park demand", "ORR connectivity", "Premium apartment absorption"]),
    createLocality("Panathur", "East growth pocket", [8500, 13500], 0.088, 82, ["ORR spillover", "Varthur-Whitefield access", "Road-width variation"]),
    createLocality("Varthur", "East emerging", [7000, 11500], 0.09, 80, ["Whitefield spillover", "Developing social infrastructure", "Lake/road checks matter"]),
    createLocality("Brookefield", "East residential", [9500, 15000], 0.078, 84, ["Whitefield and ORR access", "Strong rental demand", "Mature retail catchment"]),
    createLocality("Kundalahalli", "East IT residential", [9500, 15000], 0.078, 84, ["Metro and IT access", "High rental depth", "Limited plot supply"]),
    createLocality("Kalyan Nagar", "North-east premium", [9000, 14500], 0.073, 83, ["Social infrastructure", "Manyata-side access", "High family demand"]),
    createLocality("HRBR Layout", "North-east premium layout", [10500, 16500], 0.068, 86, ["Planned layout scarcity", "Premium residential demand", "Strong resale"]),
    createLocality("Kammanahalli", "North-east residential", [8500, 13500], 0.072, 81, ["Retail and residential mix", "Central access", "Road-width sensitivity"]),
    createLocality("Banaswadi", "North-east residential", [8000, 13000], 0.073, 80, ["Rail and road access", "Established layouts", "Mixed-use demand"]),
    createLocality("Horamavu", "North-east growth", [6500, 10500], 0.082, 76, ["Affordable family demand", "Growing social infrastructure", "Drainage checks matter"]),
    createLocality("Ramamurthy Nagar", "East residential", [6500, 10500], 0.08, 76, ["Affordable east access", "Established neighbourhoods", "Layout quality spread"]),
    createLocality("Kengeri", "West growth corridor", [5500, 9500], 0.08, 76, ["Metro extension benefit", "Mysore Road access", "Value buyer demand"]),
    createLocality("RR Nagar", "South-west residential", [7500, 12500], 0.075, 80, ["Metro-side access", "Established residential demand", "Good family market"]),
    createLocality("Nagarbhavi", "West residential", [7000, 11500], 0.074, 78, ["Education and residential demand", "Outer Ring Road access", "Layout variation"]),
    createLocality("Yeshwanthpur", "North-west transit", [9500, 15500], 0.074, 83, ["Metro and railway hub", "Commercial activity", "Redevelopment premium"]),
    createLocality("Peenya", "North-west industrial", [6000, 10000], 0.068, 72, ["Industrial demand", "Metro access", "Use classification matters"]),
    createLocality("Jalahalli", "North-west residential", [6500, 10500], 0.071, 75, ["Metro-side access", "Defence and residential mix", "Steady demand"]),
    createLocality("Mathikere", "North-west residential", [7500, 12000], 0.07, 78, ["Education and city access", "Established layouts", "Resale demand"]),
    createLocality("Sanjay Nagar", "North central residential", [9000, 14500], 0.068, 82, ["Central-north access", "Strong residential demand", "Limited good plots"]),
    createLocality("Dollars Colony", "North premium", [14000, 24000], 0.06, 90, ["Premium scarcity", "Large independent homes", "High clean-title value"]),
    createLocality("Sadashivanagar", "Ultra premium", [22000, 38000], 0.052, 96, ["Ultra-scarce land", "Top-tier residential profile", "Liquidity depends on ticket size"]),
    createLocality("Ulsoor", "Central-east premium", [13000, 22000], 0.062, 88, ["CBD and metro access", "Lake and central premium", "Low land supply"]),
    createLocality("MG Road", "CBD premium", [18000, 32000], 0.055, 94, ["CBD commercial premium", "Metro access", "High redevelopment value"]),
    createLocality("Richmond Town", "Central premium", [15000, 26000], 0.058, 91, ["CBD proximity", "Premium old-Bangalore demand", "Scarce independent sites"]),
    createLocality("BTM Layout", "South-east residential", [8500, 14000], 0.073, 82, ["ORR and south access", "Strong rental base", "Mature market"]),
    createLocality("Bommanahalli", "South-east corridor", [7000, 11500], 0.078, 78, ["Hosur Road access", "IT corridor spillover", "Mixed residential demand"]),
    createLocality("Bilekahalli", "South residential", [7500, 12000], 0.074, 79, ["Bannerghatta Road access", "Hospital and retail demand", "Plot scarcity"]),
    createLocality("Arekere", "South residential", [7500, 12000], 0.075, 79, ["Bannerghatta Road demand", "Established housing", "Road-width variation"]),
    createLocality("Bannerghatta Road", "South growth corridor", [7000, 11500], 0.08, 78, ["Metro and road project upside", "Hospital and office demand", "Pocket-level spread"]),
    createLocality("Bommasandra", "South industrial-tech belt", [5200, 9000], 0.088, 76, ["Metro extension benefit", "Industrial and tech demand", "Affordable entry"]),
    createLocality("Chandapura", "South affordable corridor", [4200, 7800], 0.086, 72, ["Hosur Road access", "Affordable plotted demand", "Long commute sensitivity"]),
    createLocality("Attibele", "South border growth", [3800, 7200], 0.085, 70, ["Industrial belt", "Affordable land", "Long-horizon growth"]),
    createLocality("Jigani", "South industrial plotted belt", [3500, 7000], 0.086, 70, ["Industrial demand", "Affordable plotted layouts", "Access and title checks"]),
    createLocality("Anekal", "South peripheral", [2800, 6200], 0.084, 66, ["Peripheral affordability", "Large land parcels", "Conversion and access risk"]),
    createLocality("Nelamangala", "North-west peripheral", [3000, 6500], 0.082, 68, ["Highway and logistics demand", "Large land parcels", "Peripheral liquidity risk"])
  ]
);

function createLocality(name, zone, plot, growth, infra, tags) {
  const agriLow = Math.max(700, Math.round(plot[0] * 0.22));
  const agriHigh = Math.max(agriLow + 600, Math.round(plot[0] * 0.52));
  return {
    name,
    zone,
    market: plot,
    plot,
    home: [Math.round(plot[0] * 1.08), Math.round(plot[1] * 1.18)],
    agriculture: [agriLow, agriHigh],
    guidance: [Math.round(plot[0] * 0.72), Math.round(plot[1] * 0.88)],
    growth,
    infra,
    tags,
    story:
      `${name} is modeled from current Bengaluru corridor bands and adjusted by property type, road quality, approval status, infrastructure and live quote inputs. For exact street-level value, use the survey-number fields and add a current broker or builder rate.`
  };
}

const constructionRates = {
  economy: { label: "Economy", rate: 1550 },
  standard: { label: "Standard", rate: 2050 },
  premium: { label: "Premium", rate: 3050 }
};

const infrastructureRadar = {
  Whitefield: [
    ["Operational metro", "Purple Line reach supports stronger end-user and rental demand.", "Active"],
    ["IT corridor depth", "ITPL, EPIP and nearby tech parks keep absorption resilient.", "Active"],
    ["Supply pressure", "High apartment supply can cap weak projects while good plots stay scarce.", "Watch"]
  ],
  "Sarjapur Road": [
    ["Metro and ORR upside", "Future connectivity and ORR access drive a higher growth premium.", "Future"],
    ["IT expansion", "Large employment catchment supports housing demand.", "Active"],
    ["Micro-road risk", "Inner-lane approach roads can sharply reduce fair value.", "Watch"]
  ],
  "Electronic City": [
    ["Metro-led reset", "Improving mass transit access supports a broader buyer base.", "Future"],
    ["Established IT base", "Infosys, Wipro and surrounding offices keep demand steady.", "Active"],
    ["Value corridor", "Entry pricing remains below many east and central micro-markets.", "Active"]
  ],
  Devanahalli: [
    ["Airport economy", "Airport proximity, KIADB and aerospace activity support long-term land demand.", "Active"],
    ["Suburban rail link", "Airport-side rail plans can re-rate clean-title land when execution improves.", "Future"],
    ["Raw land spread", "Agricultural/raw land and branded plotted communities can differ by multiples.", "Watch"]
  ],
  Hebbal: [
    ["Airport road advantage", "Premium connectivity and office access are already priced into strong locations.", "Active"],
    ["Manyata demand", "Large job base keeps resale and rental depth healthy.", "Active"],
    ["Premium saturation", "Upside is steadier because the corridor is already mature.", "Watch"]
  ],
  Yelahanka: [
    ["North Bengaluru growth", "Airport-side demand and planned infrastructure support residential absorption.", "Active"],
    ["Rail momentum", "Yelahanka rail and suburban rail news can influence sentiment.", "Future"],
    ["Layout variation", "Older layouts, gated stock and village pockets need separate pricing.", "Watch"]
  ],
  "Hennur Road": [
    ["North-east demand", "Access to Manyata and growing residential catchments supports mid-premium demand.", "Active"],
    ["Social infrastructure", "Schools and family housing demand improve liquidity.", "Active"],
    ["Road dependence", "Better frontage and access roads deserve a visible premium.", "Watch"]
  ],
  "Kanakapura Road": [
    ["Metro benefit", "Metro reach improves liveability and broadens demand.", "Active"],
    ["Villa and plot demand", "Lower entry than core south Bengaluru supports plotted layouts.", "Active"],
    ["Water and approvals", "Water access and layout approval drive real transaction quality.", "Watch"]
  ],
  Indiranagar: [
    ["Scarcity premium", "Low land supply keeps clean-title independent sites valuable.", "Active"],
    ["CBD and metro access", "Central access supports high liquidity.", "Active"],
    ["Mature-market growth", "Future upside is steadier, not speculative.", "Watch"]
  ],
  Koramangala: [
    ["Premium social grid", "Office, retail and startup demand support high values.", "Active"],
    ["Low land supply", "Scarcity keeps independent plots resilient.", "Active"],
    ["Block-level spread", "Exact block and road width can move value sharply.", "Watch"]
  ],
  "HSR Layout": [
    ["Planned layout", "Street quality and ORR access support premium buyer demand.", "Active"],
    ["Corner-site premium", "Corner and wider-road plots command higher rates.", "Active"],
    ["Price sensitivity", "High base rates make buyer negotiation more data-driven.", "Watch"]
  ],
  Begur: [
    ["Affordable south option", "Lower entry pricing attracts value-focused buyers.", "Active"],
    ["Connectivity improvement", "Better road access can lift selected pockets.", "Future"],
    ["Approval checks", "Drainage, title and layout approval need strict validation.", "Watch"]
  ],
  "Mysore Road": [
    ["Metro and highway access", "Transit plus highway connectivity supports mixed demand.", "Active"],
    ["Industrial-residential mix", "Use and surroundings affect buyer pool and pricing.", "Watch"],
    ["Station distance", "Station-close properties deserve higher confidence.", "Active"]
  ],
  "Manual Bengaluru estimate": [
    ["Custom micro-market", "Use manual signals and quote override for street-level accuracy.", "Custom"],
    ["Source verification", "Compare at least three current listings before paying advance.", "Custom"],
    ["Title first", "Exact survey number, khata and EC matter more than model output.", "Custom"]
  ]
};

let liveState = {
  locality: "",
  type: "",
  rate: null,
  sources: [],
  news: [],
  status: "idle",
  fetchedAt: null
};
let liveFetchTimer = 0;
let currentModel = null;

const els = {
  locality: document.getElementById("locality"),
  manualArea: document.getElementById("manualArea"),
  surveyNumber: document.getElementById("surveyNumber"),
  villageName: document.getElementById("villageName"),
  hobliName: document.getElementById("hobliName"),
  recordStatus: document.getElementById("recordStatus"),
  approvalStatus: document.getElementById("approvalStatus"),
  homeFields: document.getElementById("homeFields"),
  plotSize: document.getElementById("plotSize"),
  manualRate: document.getElementById("manualRate"),
  roadWidth: document.getElementById("roadWidth"),
  floors: document.getElementById("floors"),
  builtUp: document.getElementById("builtUp"),
  quality: document.getElementById("quality"),
  age: document.getElementById("age"),
  metro: document.getElementById("metro"),
  techHub: document.getElementById("techHub"),
  schools: document.getElementById("schools"),
  legalRisk: document.getElementById("legalRisk"),
  useLiveRate: document.getElementById("useLiveRate"),
  documentPlan: document.getElementById("documentPlan"),
  docEc: document.getElementById("docEc"),
  docRtc: document.getElementById("docRtc"),
  docKhata: document.getElementById("docKhata"),
  docRera: document.getElementById("docRera"),
  confidence: document.getElementById("confidence"),
  years: document.getElementById("years"),
  presentValue: document.getElementById("presentValue"),
  presentRange: document.getElementById("presentRange"),
  fairOffer: document.getElementById("fairOffer"),
  futureValue: document.getElementById("futureValue"),
  futureNote: document.getElementById("futureNote"),
  guidanceValue: document.getElementById("guidanceValue"),
  sourceBaseline: document.getElementById("sourceBaseline"),
  baseRate: document.getElementById("baseRate"),
  adjustedRate: document.getElementById("adjustedRate"),
  growthRate: document.getElementById("growthRate"),
  infraScore: document.getElementById("infraScore"),
  riskBadge: document.getElementById("riskBadge"),
  zoneBadge: document.getElementById("zoneBadge"),
  localityStory: document.getElementById("localityStory"),
  signalList: document.getElementById("signalList"),
  barChart: document.getElementById("barChart"),
  heroSignal: document.getElementById("heroSignal"),
  heroMeter: document.getElementById("heroMeter"),
  heroSubSignal: document.getElementById("heroSubSignal"),
  premiumIndex: document.getElementById("premiumIndex"),
  liquidityScore: document.getElementById("liquidityScore"),
  negotiationBand: document.getElementById("negotiationBand"),
  futureUpside: document.getElementById("futureUpside"),
  scenarioGrid: document.getElementById("scenarioGrid"),
  liveStatus: document.getElementById("liveStatus"),
  refreshLive: document.getElementById("refreshLive"),
  liveRate: document.getElementById("liveRate"),
  liveRateNote: document.getElementById("liveRateNote"),
  liveConfidence: document.getElementById("liveConfidence"),
  liveStamp: document.getElementById("liveStamp"),
  projectCount: document.getElementById("projectCount"),
  sourceDock: document.getElementById("sourceDock"),
  newsGrid: document.getElementById("newsGrid"),
  radarGrid: document.getElementById("radarGrid"),
  projectionChart: document.getElementById("projectionChart"),
  confidenceChart: document.getElementById("confidenceChart"),
  documentBadge: document.getElementById("documentBadge"),
  documentGrid: document.getElementById("documentGrid"),
  downloadPdf: document.getElementById("downloadPdf"),
  printReport: document.getElementById("printReport"),
  marketCount: document.getElementById("marketCount"),
  resetButton: document.getElementById("resetButton")
};

function money(value) {
  if (!Number.isFinite(value)) return "Rs. 0";
  if (value >= 10000000) return `Rs. ${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `Rs. ${(value / 100000).toFixed(2)} L`;
  return `Rs. ${Math.round(value).toLocaleString("en-IN")}`;
}

function rate(value) {
  return `Rs. ${Math.round(value).toLocaleString("en-IN")} / sq ft`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(value) {
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

function selectedLocality() {
  return localities.find((item) => item.name === els.locality.value) || localities[0];
}

function propertyType() {
  return document.querySelector("input[name='propertyType']:checked").value;
}

function typeLabel(type) {
  if (type === "agriculture") return "Agriculture land";
  if (type === "home") return "Home / building";
  return "Residential plot / site";
}

function clampNumber(value, fallback, min, max) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(Math.max(num, min), max);
}

function locationMultiplier() {
  let value = Number(els.roadWidth.value);
  if (els.metro.checked) value += 0.04;
  if (els.techHub.checked) value += 0.035;
  if (els.schools.checked) value += 0.025;
  if (els.legalRisk.checked) value -= 0.12;
  if (propertyType() === "agriculture") value -= 0.08;
  value += manualAreaSignal().multiplier;
  value *= surveySignal().multiplier;
  value *= Number(els.confidence.value);
  return Math.max(0.72, Math.min(value, 1.24));
}

function manualAreaSignal() {
  const text = els.manualArea.value.toLowerCase();
  const rules = [
    { words: ["near metro", "metro station", "walkable metro"], multiplier: 0.035, label: "Manual note: metro proximity premium" },
    { words: ["main road", "80 ft", "100 ft", "wide road"], multiplier: 0.035, label: "Manual note: main/wide road premium" },
    { words: ["corner", "corner site"], multiplier: 0.025, label: "Manual note: corner site premium" },
    { words: ["gated", "bbmp a khata", "a khata", "bda"], multiplier: 0.03, label: "Manual note: stronger approval/layout signal" },
    { words: ["airport", "highway", "orr", "outer ring road"], multiplier: 0.025, label: "Manual note: corridor access premium" },
    { words: ["school", "hospital", "mall"], multiplier: 0.015, label: "Manual note: social infrastructure premium" },
    { words: ["interior", "village", "narrow", "dead end"], multiplier: -0.045, label: "Manual note: access discount" },
    { words: ["lake buffer", "rajakaluve", "drain", "flood"], multiplier: -0.09, label: "Manual note: environmental/title caution discount" },
    { words: ["b khata", "dc converted", "litigation", "legal issue"], multiplier: -0.08, label: "Manual note: approval/legal caution discount" }
  ];

  return rules.reduce(
    (acc, rule) => {
      if (rule.words.some((word) => text.includes(word))) {
        acc.multiplier += rule.multiplier;
        acc.labels.push(rule.label);
      }
      return acc;
    },
    { multiplier: 0, labels: [] }
  );
}

function surveySignal() {
  const survey = els.surveyNumber.value.trim();
  const village = els.villageName.value.trim();
  const hobli = els.hobliName.value.trim();
  const recordMultiplier = Number(els.recordStatus.value);
  const approvalMultiplier = Number(els.approvalStatus.value);
  const labels = [];

  if (survey) labels.push(`Survey ${survey} included in report`);
  if (village || hobli) labels.push(`Village/hobli context: ${[village, hobli].filter(Boolean).join(", ")}`);
  if (recordMultiplier >= 1) labels.push("Survey record verification premium applied");
  if (recordMultiplier < 0.95) labels.push("Survey/title verification discount applied");
  if (approvalMultiplier > 1) labels.push("Approved layout/A-khata premium applied");
  if (approvalMultiplier < 0.9) labels.push("Land-use conversion risk discount applied");

  return {
    multiplier: Math.max(0.68, Math.min(1.14, recordMultiplier * approvalMultiplier)),
    labels
  };
}

function estimate() {
  const loc = selectedLocality();
  const plotSize = clampNumber(els.plotSize.value, 1200, 100, 1000000);
  const years = clampNumber(els.years.value, 5, 1, 15);
  const type = propertyType();
  const manualSignal = manualAreaSignal();
  const survey = surveySignal();
  const band = marketBandFor(loc, type);
  const quoteOverride = clampNumber(els.manualRate.value, 0, 0, 100000);
  const hasQuoteOverride = quoteOverride > 0;
  const hasLiveRate = !hasQuoteOverride && els.useLiveRate.checked && liveState.locality === loc.name && liveState.type === type && Number.isFinite(liveState.rate);
  const midMarketRate = hasQuoteOverride ? quoteOverride : hasLiveRate ? liveState.rate : (band[0] + band[1]) / 2;
  const adjustedLandRate = midMarketRate * locationMultiplier();
  const landValue = adjustedLandRate * plotSize;
  const minValue = (hasQuoteOverride || hasLiveRate ? midMarketRate * 0.9 : band[0] * 0.9) * plotSize;
  const maxValue = (hasQuoteOverride || hasLiveRate ? midMarketRate * 1.12 : band[1] * 1.15) * plotSize;
  const guidanceRate = (loc.guidance[0] + loc.guidance[1]) / 2;
  const guidanceValue = guidanceRate * plotSize;
  const sourceMarketValue = midMarketRate * plotSize;

  let buildingValue = 0;
  let totalBuiltUp = 0;
  if (type === "home") {
    const floors = clampNumber(els.floors.value, 2, 1, 8);
    const builtUp = clampNumber(els.builtUp.value, 900, 100, 20000);
    totalBuiltUp = floors * builtUp;
    const qualityRate = constructionRates[els.quality.value].rate;
    buildingValue = totalBuiltUp * qualityRate * Number(els.age.value);
  }

  const present = landValue + buildingValue;
  const growth = Math.max(
    0.035,
    loc.growth +
      (type === "agriculture" ? -0.018 : 0) +
      (type === "home" ? -0.006 : 0) +
      (els.metro.checked ? 0.008 : 0) +
      (els.techHub.checked ? 0.006 : 0) -
      (els.legalRisk.checked ? 0.025 : 0)
  );
  const future = present * Math.pow(1 + growth, years);
  const fairOffer = present * (els.legalRisk.checked ? 0.84 : 0.93);
  const premiumIndex = Math.round(
    Math.max(35, Math.min(100, scoreFromRate(midMarketRate) * 0.36 + loc.infra * 0.44 + growth * 180))
  );
  const score = Math.round(
    Math.max(25, Math.min(100, loc.infra + (els.metro.checked ? 5 : -4) + (els.techHub.checked ? 4 : 0) + (els.schools.checked ? 3 : 0) - (els.legalRisk.checked ? 18 : 0)))
  );

  render({
    loc,
    type,
    plotSize,
    totalBuiltUp,
    midMarketRate,
    adjustedLandRate,
    landValue,
    buildingValue,
    present,
    minValue: type === "home" ? minValue + buildingValue * 0.85 : minValue,
    maxValue: type === "home" ? maxValue + buildingValue * 1.1 : maxValue,
    guidanceValue,
    sourceMarketValue,
    fairOffer,
    future,
    growth,
    score,
    premiumIndex,
    years,
    manualLabels: [...manualSignal.labels, ...survey.labels],
    surveyMultiplier: survey.multiplier,
    band,
    type,
    hasQuoteOverride,
    hasLiveRate
  });
}

function scoreFromRate(value) {
  return Math.max(30, Math.min(100, (value / 25000) * 100));
}

function marketBandFor(loc, type) {
  if (type === "agriculture") return loc.agriculture || [loc.market[0] * 0.22, loc.market[0] * 0.52];
  if (type === "home") return loc.home || [loc.market[0] * 1.05, loc.market[1] * 1.18];
  return loc.plot || loc.market;
}

function render(model) {
  currentModel = model;
  els.presentValue.textContent = money(model.present);
  els.presentRange.textContent = `${money(model.minValue)} to ${money(model.maxValue)}`;
  els.fairOffer.textContent = money(model.fairOffer);
  els.futureValue.textContent = money(model.future);
  els.futureNote.textContent = `${model.years}-year estimate at ${(model.growth * 100).toFixed(1)}% yearly`;
  els.guidanceValue.textContent = money(model.sourceMarketValue);
  els.sourceBaseline.textContent = `${typeLabel(model.type)} band: ${rate(model.band[0])} to ${rate(model.band[1])}`;
  els.baseRate.textContent = rate(model.midMarketRate);
  els.adjustedRate.textContent = rate(model.adjustedLandRate);
  els.growthRate.textContent = `${(model.growth * 100).toFixed(1)}% yearly`;
  els.infraScore.textContent = `${model.score} / 100`;
  els.zoneBadge.textContent = model.loc.zone;
  els.localityStory.textContent = model.loc.story;
  renderRadar(model.loc.name);
  renderCharts(model);
  renderDocumentPack(model);

  const confidence = confidenceLabel(model);
  els.riskBadge.textContent = confidence.label;
  els.riskBadge.style.background = confidence.bg;
  els.riskBadge.style.color = confidence.color;
  els.heroSignal.textContent = confidence.signal;
  els.heroMeter.style.width = `${model.score}%`;
  els.heroSubSignal.textContent = `${model.score}/100 infrastructure confidence`;
  els.premiumIndex.textContent = `${model.premiumIndex}/100`;
  els.liquidityScore.textContent = liquidityLabel(model);
  els.negotiationBand.textContent = `${money(model.fairOffer * 0.96)} - ${money(model.present * 0.98)}`;
  els.futureUpside.textContent = money(model.future - model.present);

  const signals = [
    ...model.loc.tags,
    `${typeLabel(model.type)} pricing mode selected`,
    model.hasQuoteOverride
      ? "Manual quote override applied as the base rate"
      : model.hasLiveRate
        ? "Fetched company listing rate applied as the base rate"
        : "Built-in current listing band used as the base rate",
    ...model.manualLabels,
    model.type === "home"
      ? `Building value included for ${model.totalBuiltUp.toLocaleString("en-IN")} sq ft built-up`
      : "Site value based on plot size only",
    els.legalRisk.checked ? "Legal risk discount applied" : "No legal-risk discount selected"
  ];
  els.signalList.innerHTML = signals
    .map(
      (signal, index) => `
        <div class="signal">
          <strong>${index < 3 ? "Market factor" : "Model factor"}</strong>
          <small>${signal}</small>
        </div>`
    )
    .join("");

  const bars = [
    { label: "Land", value: model.landValue, color: "#2f7d55" },
    { label: "Building", value: model.buildingValue, color: "#315f8f" },
    { label: "Listing base", value: model.sourceMarketValue, color: "#bc7a1e" },
    { label: "Future gain", value: Math.max(0, model.future - model.present), color: "#6f5a9c" }
  ];
  const maxBar = Math.max(...bars.map((bar) => bar.value), 1);
  els.barChart.innerHTML = bars
    .map(
      (bar) => `
        <div class="bar-row">
          <span>${bar.label}</span>
          <div class="bar-bg"><div class="bar" style="width:${Math.max(2, (bar.value / maxBar) * 100)}%; background:${bar.color}"></div></div>
          <strong>${money(bar.value)}</strong>
        </div>`
    )
    .join("");

  const bear = model.present * Math.pow(1 + Math.max(0.025, model.growth - 0.03), model.years);
  const base = model.future;
  const bull = model.present * Math.pow(1 + model.growth + 0.025, model.years);
  els.scenarioGrid.innerHTML = [
    {
      label: "Conservative",
      value: bear,
      note: "Slower approvals, delayed infra or weaker resale liquidity."
    },
    {
      label: "Base case",
      value: base,
      note: "Current corridor demand and selected infrastructure assumptions."
    },
    {
      label: "Breakout",
      value: bull,
      note: "Faster metro/project delivery, stronger job demand and clean title."
    }
  ]
    .map(
      (item) => `
        <div class="scenario">
          <span>${item.label}</span>
          <strong>${money(item.value)}</strong>
          <small>${item.note}</small>
        </div>`
    )
    .join("");
}

function renderCharts(model) {
  const points = Array.from({ length: model.years + 1 }, (_, year) => ({
    year,
    base: model.present * Math.pow(1 + model.growth, year),
    bear: model.present * Math.pow(1 + Math.max(0.025, model.growth - 0.03), year),
    bull: model.present * Math.pow(1 + model.growth + 0.025, year)
  }));
  const width = 620;
  const height = 220;
  const pad = 30;
  const max = Math.max(...points.map((point) => point.bull));
  const toX = (index) => pad + (index / Math.max(1, points.length - 1)) * (width - pad * 2);
  const toY = (value) => height - pad - (value / max) * (height - pad * 2);
  const pathFor = (key) =>
    points
      .map((point, index) => `${index === 0 ? "M" : "L"} ${toX(index).toFixed(1)} ${toY(point[key]).toFixed(1)}`)
      .join(" ");

  els.projectionChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Future value projection chart">
      <defs>
        <linearGradient id="futureFill" x1="0" x2="1">
          <stop offset="0%" stop-color="#50f2a7" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#58d8ff" stop-opacity="0.08" />
        </linearGradient>
      </defs>
      <path d="${pathFor("bull")} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z" fill="url(#futureFill)" />
      <path d="${pathFor("bear")}" fill="none" stroke="#ffbf5f" stroke-width="3" />
      <path d="${pathFor("base")}" fill="none" stroke="#50f2a7" stroke-width="4" />
      <path d="${pathFor("bull")}" fill="none" stroke="#58d8ff" stroke-width="3" />
      <line x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}" stroke="rgba(255,255,255,.25)" />
      <text x="${pad}" y="22" fill="#aebfb8" font-size="13">${escapeHtml(money(model.present))} today</text>
      <text x="${width - pad - 135}" y="22" fill="#50f2a7" font-size="13">${escapeHtml(money(model.future))} base</text>
    </svg>`;

  const circumference = 2 * Math.PI * 52;
  const offset = circumference * (1 - model.score / 100);
  els.confidenceChart.innerHTML = `
    <svg viewBox="0 0 180 180" role="img" aria-label="Confidence score chart">
      <circle cx="90" cy="90" r="52" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="16" />
      <circle cx="90" cy="90" r="52" fill="none" stroke="#50f2a7" stroke-width="16" stroke-linecap="round"
        stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 90 90)" />
      <text x="90" y="84" text-anchor="middle" fill="#ffffff" font-size="30" font-weight="800">${model.score}</text>
      <text x="90" y="108" text-anchor="middle" fill="#aebfb8" font-size="13">confidence</text>
    </svg>`;
}

function renderDocumentPack(model) {
  const plan = els.documentPlan.value;
  const plans = {
    starter: {
      title: "Starter checklist",
      note: "Self-check list for first screening.",
      items: ["Owner ID match", "Basic EC check", "Tax receipt status"]
    },
    pro: {
      title: "Pro buyer pack",
      note: "Best for token-money decision.",
      items: ["EC + RTC/pahani", "Khata and tax receipt", "Conversion/layout check", "Comparable listing report"]
    },
    premium: {
      title: "Premium legal desk",
      note: "For higher-ticket or survey-number land.",
      items: ["Survey-number dossier", "Mutation chain", "Litigation red flags", "Registration-ready PDF"]
    }
  };
  const selected = plans[plan] || plans.pro;
  const checkedDocs = [
    els.docEc.checked && "Encumbrance certificate",
    els.docRtc.checked && "RTC / pahani / mutation",
    els.docKhata.checked && "Khata and tax receipt",
    els.docRera.checked && "RERA / project approval"
  ].filter(Boolean);

  els.documentBadge.textContent = selected.title;
  els.documentGrid.innerHTML = [
    ["Plan", selected.title, selected.note],
    ["Included checks", `${checkedDocs.length} selected`, checkedDocs.join(", ") || "No documents selected"],
    ["Survey readiness", surveyReadinessLabel(), "Use survey number, village, hobli and official record status for better precision."],
    ["Report output", "PDF-ready", `${typeLabel(model.type)} report with valuation, charts, source links and document checklist.`]
  ]
    .map(
      ([label, title, note]) => `
        <div class="doc-card">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(title)}</strong>
          <small>${escapeHtml(note)}</small>
        </div>`
    )
    .join("");
}

function buildPrintReport(model) {
  const generated = new Date().toLocaleString("en-IN");
  const type = typeLabel(model.type);
  const surveyRows = [
    ["Survey number", els.surveyNumber.value.trim() || "Not entered"],
    ["Village / ward", els.villageName.value.trim() || "Not entered"],
    ["Hobli / taluk", els.hobliName.value.trim() || "Not entered"],
    ["Record status", els.recordStatus.options[els.recordStatus.selectedIndex].text],
    ["Approval / land use", els.approvalStatus.options[els.approvalStatus.selectedIndex].text]
  ];
  const scenarioRows = scenarioData(model).map((item) => [
    item.label,
    money(item.value),
    `${(item.growth * 100).toFixed(1)}% yearly`,
    item.note
  ]);
  const docRows = selectedDocumentRows();
  const sourceRows = [
    ["Live status", liveState.status === "live" ? "Fetched listing rate applied" : "Built-in band / manual quote mode"],
    ["Live rate", Number.isFinite(liveState.rate) ? rate(liveState.rate) : "Not available"],
    ["Manual quote", Number(els.manualRate.value) > 0 ? rate(Number(els.manualRate.value)) : "Not entered"],
    ["Market band", `${rate(model.band[0])} to ${rate(model.band[1])}`]
  ];

  els.printReport.innerHTML = `
    <article class="print-page print-cover">
      <div>
        <p class="print-kicker">Bengaluru Land Intelligence Report</p>
        <h1>${escapeHtml(model.loc.name)} valuation cockpit</h1>
        <p>
          Premium buyer-ready report for ${escapeHtml(type)} pricing, survey-number screening,
          future growth scenarios, infrastructure signals, document checklist and source-backed valuation.
        </p>
      </div>
      <div class="print-byline">
        <div><span>Prepared area</span><strong>${escapeHtml(model.loc.name)}</strong></div>
        <div><span>Property type</span><strong>${escapeHtml(type)}</strong></div>
        <div><span>Generated</span><strong>${escapeHtml(generated)}</strong></div>
      </div>
    </article>

    <article class="print-page">
      ${printHeader("Executive Valuation", model.loc.name, generated)}
      <section class="print-grid">
        ${printMetric("Present value", money(model.present), model.presentRange || `${money(model.minValue)} to ${money(model.maxValue)}`, true)}
        ${printMetric("Fair offer today", money(model.fairOffer), "Buyer-side negotiation target", false)}
        ${printMetric("Future estimate", money(model.future), `${model.years}-year base case`, false)}
        ${printMetric("Projected upside", money(model.future - model.present), `${(model.growth * 100).toFixed(1)}% annual assumption`, false)}
      </section>
      <section class="print-grid">
        ${printMetric("Base market rate", rate(model.midMarketRate), "Before final location adjustment", false)}
        ${printMetric("Adjusted rate", rate(model.adjustedLandRate), "After road, survey and risk factors", false)}
        ${printMetric("Premium index", `${model.premiumIndex}/100`, liquidityLabel(model), false)}
        ${printMetric("Confidence score", `${model.score}/100`, confidenceLabel(model).label, false)}
      </section>
      <section class="print-grid two print-section">
        <div class="print-chart">
          <h3>Future Value Curve</h3>
          ${projectionSvg(model, 720, 260)}
        </div>
        <div class="print-chart">
          <h3>Value Composition</h3>
          ${compositionSvg(model)}
        </div>
      </section>
      <p class="print-note">
        This is a decision-support estimate. For exact legal value, verify official Kaveri guidance value,
        Bhoomi/RTC records, khata, conversion order, encumbrance certificate and nearby registered sale prices.
      </p>
    </article>

    <article class="print-page">
      ${printHeader("Survey And Legal Intelligence", model.loc.zone, generated)}
      <section class="print-grid two">
        <div>
          <h3>Survey dossier</h3>
          ${printTable(["Field", "Value"], surveyRows)}
        </div>
        <div class="print-chart">
          <h3>Confidence Compass</h3>
          ${confidenceSvg(model)}
        </div>
      </section>
      <section class="print-section">
        <h3>Document Subscription</h3>
        ${printTable(["Document", "Status"], docRows)}
      </section>
      <section class="print-section">
        <h3>Source And Price Basis</h3>
        ${printTable(["Signal", "Value"], sourceRows)}
      </section>
      <section class="print-section">
        <h3>Locality Intelligence</h3>
        <p>${escapeHtml(model.loc.story)}</p>
        ${printTable(["Signal", "Meaning"], model.manualLabels.concat(model.loc.tags).slice(0, 10).map((item) => ["Model signal", item]))}
      </section>
    </article>

    <article class="print-page">
      ${printHeader("Future Scenarios And Infrastructure", `${model.years}-year outlook`, generated)}
      <section class="print-section">
        <h3>Scenario Table</h3>
        ${printTable(["Scenario", "Value", "Growth", "Assumption"], scenarioRows)}
      </section>
      <section class="print-grid two print-section">
        <div class="print-chart">
          <h3>Scenario Spread</h3>
          ${scenarioSvg(model)}
        </div>
        <div class="print-chart">
          <h3>Risk Rings</h3>
          ${riskRingsSvg(model)}
        </div>
      </section>
      <section class="print-section">
        <h3>Infrastructure Radar</h3>
        ${printTable(["Status", "Project / factor", "Impact"], radarRows(model.loc.name))}
      </section>
      <div class="print-footer-name">Adavesh Adavimath</div>
    </article>
  `;
  els.printReport.setAttribute("aria-hidden", "false");
}

function printHeader(title, subtitle, generated) {
  return `
    <header class="print-header">
      <div>
        <span>Real estate intelligence</span>
        <h2>${escapeHtml(title)}</h2>
      </div>
      <div>
        <span>${escapeHtml(subtitle)}</span><br />
        <strong>${escapeHtml(generated)}</strong>
      </div>
    </header>`;
}

function printMetric(label, value, note, feature) {
  return `
    <div class="print-card${feature ? " feature" : ""}">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
      <small>${escapeHtml(note)}</small>
    </div>`;
}

function printTable(headers, rows) {
  return `
    <table class="print-table">
      <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
      <tbody>
        ${rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
          .join("")}
      </tbody>
    </table>`;
}

function scenarioData(model) {
  return [
    {
      label: "Conservative",
      growth: Math.max(0.025, model.growth - 0.03),
      value: model.present * Math.pow(1 + Math.max(0.025, model.growth - 0.03), model.years),
      note: "Delayed infra, weaker resale or higher verification risk."
    },
    {
      label: "Base case",
      growth: model.growth,
      value: model.future,
      note: "Current market, corridor and selected infrastructure assumptions."
    },
    {
      label: "Breakout",
      growth: model.growth + 0.025,
      value: model.present * Math.pow(1 + model.growth + 0.025, model.years),
      note: "Faster project delivery, stronger demand and clean title."
    }
  ];
}

function selectedDocumentRows() {
  const plan = els.documentPlan.options[els.documentPlan.selectedIndex].text;
  return [
    ["Verification plan", plan],
    ["Encumbrance certificate", els.docEc.checked ? "Included" : "Not selected"],
    ["RTC / pahani / mutation", els.docRtc.checked ? "Included" : "Not selected"],
    ["Khata and tax receipt", els.docKhata.checked ? "Included" : "Not selected"],
    ["RERA / project approval", els.docRera.checked ? "Included" : "Not selected"]
  ];
}

function radarRows(localityName) {
  const projects = infrastructureRadar[localityName] || infrastructureRadar["Manual Bengaluru estimate"];
  return projects.map(([title, body, status]) => [status, title, body]);
}

function projectionSvg(model, width = 620, height = 220) {
  const points = Array.from({ length: model.years + 1 }, (_, year) => ({
    year,
    base: model.present * Math.pow(1 + model.growth, year),
    bear: model.present * Math.pow(1 + Math.max(0.025, model.growth - 0.03), year),
    bull: model.present * Math.pow(1 + model.growth + 0.025, year)
  }));
  const pad = 34;
  const max = Math.max(...points.map((point) => point.bull));
  const toX = (index) => pad + (index / Math.max(1, points.length - 1)) * (width - pad * 2);
  const toY = (value) => height - pad - (value / max) * (height - pad * 2);
  const pathFor = (key) =>
    points
      .map((point, index) => `${index === 0 ? "M" : "L"} ${toX(index).toFixed(1)} ${toY(point[key]).toFixed(1)}`)
      .join(" ");
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Future value curve">
      <rect x="0" y="0" width="${width}" height="${height}" rx="18" fill="#f7fbf8" />
      <path d="${pathFor("bull")} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z" fill="#dff8ee" />
      <path d="${pathFor("bear")}" fill="none" stroke="#d9902e" stroke-width="4" />
      <path d="${pathFor("base")}" fill="none" stroke="#0f8a60" stroke-width="5" />
      <path d="${pathFor("bull")}" fill="none" stroke="#1677a3" stroke-width="4" />
      <line x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}" stroke="#abc5b8" />
      <text x="${pad}" y="24" fill="#335247" font-size="14" font-weight="700">${escapeHtml(money(model.present))} today</text>
      <text x="${width - pad - 150}" y="24" fill="#0f6b4d" font-size="14" font-weight="700">${escapeHtml(money(model.future))} base</text>
    </svg>`;
}

function compositionSvg(model) {
  const width = 460;
  const height = 260;
  const bars = [
    ["Land", model.landValue, "#0f8a60"],
    ["Building", model.buildingValue, "#1677a3"],
    ["Future gain", Math.max(0, model.future - model.present), "#6b5cb8"],
    ["Offer buffer", Math.max(0, model.present - model.fairOffer), "#d9902e"]
  ];
  const max = Math.max(...bars.map((bar) => bar[1]), 1);
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Value composition chart">
      <rect x="0" y="0" width="${width}" height="${height}" rx="18" fill="#f7fbf8" />
      ${bars
        .map(([label, value, color], index) => {
          const y = 34 + index * 52;
          const w = Math.max(3, (value / max) * 250);
          return `
            <text x="24" y="${y + 14}" fill="#335247" font-size="14" font-weight="700">${escapeHtml(label)}</text>
            <rect x="128" y="${y}" width="270" height="18" rx="9" fill="#e3eee8" />
            <rect x="128" y="${y}" width="${w.toFixed(1)}" height="18" rx="9" fill="${color}" />
            <text x="128" y="${y + 38}" fill="#52665d" font-size="12">${escapeHtml(money(value))}</text>`;
        })
        .join("")}
    </svg>`;
}

function confidenceSvg(model) {
  const width = 360;
  const height = 230;
  const circumference = 2 * Math.PI * 62;
  const offset = circumference * (1 - model.score / 100);
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Confidence compass">
      <rect width="${width}" height="${height}" rx="18" fill="#f7fbf8" />
      <circle cx="118" cy="116" r="62" fill="none" stroke="#e3eee8" stroke-width="20" />
      <circle cx="118" cy="116" r="62" fill="none" stroke="#0f8a60" stroke-width="20" stroke-linecap="round"
        stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 118 116)" />
      <text x="118" y="112" text-anchor="middle" fill="#0d251c" font-size="34" font-weight="800">${model.score}</text>
      <text x="118" y="136" text-anchor="middle" fill="#52665d" font-size="13">score</text>
      <text x="220" y="80" fill="#0d251c" font-size="16" font-weight="800">${escapeHtml(confidenceLabel(model).label)}</text>
      <text x="220" y="108" fill="#52665d" font-size="13">Premium index: ${model.premiumIndex}/100</text>
      <text x="220" y="130" fill="#52665d" font-size="13">Liquidity: ${escapeHtml(liquidityLabel(model))}</text>
      <text x="220" y="152" fill="#52665d" font-size="13">Survey readiness: ${escapeHtml(surveyReadinessLabel())}</text>
    </svg>`;
}

function scenarioSvg(model) {
  const data = scenarioData(model);
  const width = 620;
  const height = 250;
  const max = Math.max(...data.map((item) => item.value), 1);
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Scenario spread">
      <rect width="${width}" height="${height}" rx="18" fill="#f7fbf8" />
      ${data
        .map((item, index) => {
          const x = 62 + index * 180;
          const barH = Math.max(12, (item.value / max) * 145);
          const y = 188 - barH;
          const colors = ["#d9902e", "#0f8a60", "#1677a3"];
          return `
            <rect x="${x}" y="${y}" width="88" height="${barH}" rx="14" fill="${colors[index]}" />
            <text x="${x + 44}" y="215" text-anchor="middle" fill="#335247" font-size="13" font-weight="800">${escapeHtml(item.label)}</text>
            <text x="${x + 44}" y="${y - 10}" text-anchor="middle" fill="#0d251c" font-size="14" font-weight="800">${escapeHtml(money(item.value))}</text>`;
        })
        .join("")}
    </svg>`;
}

function riskRingsSvg(model) {
  const rings = [
    ["Infrastructure", model.score, "#0f8a60"],
    ["Premium", model.premiumIndex, "#1677a3"],
    ["Title", Math.round(surveySignal().multiplier * 88), "#d9902e"]
  ];
  return `
    <svg viewBox="0 0 460 260" role="img" aria-label="Risk rings">
      <rect width="460" height="260" rx="18" fill="#f7fbf8" />
      ${rings
        .map(([label, value, color], index) => {
          const r = 72 - index * 18;
          const c = 2 * Math.PI * r;
          const offset = c * (1 - value / 100);
          return `
            <circle cx="130" cy="130" r="${r}" fill="none" stroke="#e3eee8" stroke-width="12" />
            <circle cx="130" cy="130" r="${r}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"
              stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 130 130)" />
            <text x="245" y="${88 + index * 42}" fill="${color}" font-size="14" font-weight="800">${escapeHtml(label)} ${value}/100</text>`;
        })
        .join("")}
      <text x="130" y="124" text-anchor="middle" fill="#0d251c" font-size="28" font-weight="800">${model.score}</text>
      <text x="130" y="146" text-anchor="middle" fill="#52665d" font-size="12">overall</text>
    </svg>`;
}

function surveyReadinessLabel() {
  const filled = [els.surveyNumber.value, els.villageName.value, els.hobliName.value].filter((value) => value.trim()).length;
  if (filled === 3 && Number(els.recordStatus.value) >= 1) return "Strong";
  if (filled >= 2) return "Medium";
  if (filled === 1) return "Basic";
  return "Not entered";
}

function renderRadar(localityName) {
  const projects = infrastructureRadar[localityName] || infrastructureRadar["Manual Bengaluru estimate"];
  els.projectCount.textContent = String(projects.length);
  els.radarGrid.innerHTML = projects
    .map(
      ([title, body, status]) => `
        <div class="radar-card">
          <span>${status}</span>
          <strong>${title}</strong>
          <small>${body}</small>
        </div>`
    )
    .join("");
}

function liquidityLabel(model) {
  if (els.legalRisk.checked) return "Title-sensitive";
  if (model.score >= 86 && model.midMarketRate >= 9000) return "Premium liquid";
  if (model.score >= 76) return "Strong resale";
  if (model.score >= 62) return "Selective buyers";
  return "Needs proof";
}

function confidenceLabel(model) {
  if (els.legalRisk.checked) {
    return {
      label: "High verification risk",
      signal: "Verify title first",
      bg: "#f7e4e2",
      color: "#8f312b"
    };
  }
  if (model.score >= 84) {
    return {
      label: "Strong location confidence",
      signal: "Strong demand",
      bg: "#e6f1e9",
      color: "#1f5f3d"
    };
  }
  if (model.score >= 68) {
    return {
      label: "Medium confidence",
      signal: "Balanced",
      bg: "#f3ead9",
      color: "#875915"
    };
  }
  return {
    label: "Needs local verification",
    signal: "Check micro-market",
    bg: "#edf0f3",
    color: "#46515b"
  };
}

function sourceLinks(localityName, type) {
  const slug = localityName.toLowerCase().replace(/\s+/g, "-");
  const query = encodeURIComponent(`${localityName} Bangalore ${typeLabel(type)} price`);
  return [
    {
      name: "Housing.com",
      url: type === "home" ? `https://housing.com/in/buy/bangalore/${slug}` : `https://housing.com/in/buy/bangalore/plot-${slug}`
    },
    {
      name: "Magicbricks",
      url:
        type === "home"
          ? `https://www.magicbricks.com/property-for-sale/residential-real-estate?keyword=${query}`
          : `https://www.magicbricks.com/residential-plots-land-for-sale-in-${slug}-bangalore-pppfs`
    },
    {
      name: "99acres",
      url: `https://www.99acres.com/search/property/buy/bangalore?keyword=${query}`
    },
    {
      name: "News",
      url: `https://news.google.com/search?q=${query}`
    }
  ];
}

function renderSourceDock(localityName, type, sources = []) {
  const liveNames = new Set(sources.filter((source) => source.ok).map((source) => source.name));
  els.sourceDock.innerHTML = sourceLinks(localityName, type)
    .map((source) => {
      const label = liveNames.has(source.name) ? `${source.name} scanned` : source.name;
      return `<a href="${safeUrl(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
    })
    .join("");
}

function renderLivePending(localityName, type) {
  els.liveStatus.textContent = `Fetching ${typeLabel(type).toLowerCase()} signals for ${localityName}...`;
  els.liveRate.textContent = "Scanning";
  els.liveRateNote.textContent = "Checking public listing pages and news feeds";
  els.liveConfidence.textContent = "Pending";
  els.liveStamp.textContent = "Live fetch in progress";
  renderSourceDock(localityName, type);
}

function renderLiveFallback(localityName, type, message) {
  liveState = {
    locality: localityName,
    type,
    rate: null,
    sources: [],
    news: [],
    status: "fallback",
    fetchedAt: null
  };
  els.liveStatus.textContent = "Live fetch is available when you open the app through the local Node server.";
  els.liveRate.textContent = "Built-in band";
  els.liveRateNote.textContent = message || "Run node server.mjs, then open http://127.0.0.1:5173";
  els.liveConfidence.textContent = "Offline";
  els.liveStamp.textContent = "Using calibrated source bands";
  renderSourceDock(localityName, type);
  renderNewsCards([
    {
      source: "Local model",
      title: "Use the current quote override for exact broker or builder rates.",
      url: "#",
      date: "Fallback"
    },
    {
      source: "Verification",
      title: "Compare at least three live listings and one registered-sale reference before paying advance.",
      url: "#",
      date: "Checklist"
    }
  ]);
}

function renderLiveData(data) {
  const sourcesWithRates = data.sources.filter((source) => source.ok && source.rates.length);
  const rateValue = data.rate && Number.isFinite(data.rate.median) ? data.rate.median : null;
  liveState = {
    locality: data.locality,
    type: data.type,
    rate: rateValue,
    sources: data.sources,
    news: data.news,
    status: rateValue ? "live" : "sources-only",
    fetchedAt: data.fetchedAt
  };

  els.liveStatus.textContent = rateValue
    ? `Fetched public company signals for ${data.locality}.`
    : `Fetched sources for ${data.locality}, but no clean per-sq-ft rate was exposed.`;
  els.liveRate.textContent = rateValue ? rate(rateValue) : "No clean rate";
  els.liveRateNote.textContent = rateValue
    ? `${sourcesWithRates.length} source${sourcesWithRates.length === 1 ? "" : "s"} exposed rates`
    : "Use source links or enter a quote override";
  els.liveConfidence.textContent = data.confidence || (rateValue ? "Medium" : "Source only");
  els.liveStamp.textContent = data.fetchedAt ? `Fetched ${new Date(data.fetchedAt).toLocaleString("en-IN")}` : "Fetched now";
  renderSourceDock(data.locality, data.type, data.sources);
  renderNewsCards(data.news);
  estimate();
}

function renderNewsCards(news) {
  els.newsGrid.innerHTML = news
    .slice(0, 4)
    .map(
      (item) => `
        <a class="news-card" href="${safeUrl(item.url)}" target="_blank" rel="noreferrer">
          <span>${escapeHtml(item.source || "Market news")} ${item.date ? `- ${escapeHtml(item.date)}` : ""}</span>
          <strong>${escapeHtml(item.title)}</strong>
          <small>Open source</small>
        </a>`
    )
    .join("");
}

async function refreshLiveData() {
  const loc = selectedLocality();
  const type = propertyType();
  renderLivePending(loc.name, type);

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 8000);
  try {
    const url = new URL("http://127.0.0.1:5173/api/intelligence");
    url.searchParams.set("locality", loc.name);
    url.searchParams.set("type", type);
    const response = await fetch(url, {
      cache: "no-store",
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Live endpoint returned ${response.status}`);
    const data = await response.json();
    renderLiveData(data);
  } catch (error) {
    renderLiveFallback(loc.name, type, "Run node server.mjs for live listing/news fetch. The app is using built-in current bands now.");
    estimate();
  } finally {
    window.clearTimeout(timer);
  }
}

function queueLiveDataRefresh() {
  window.clearTimeout(liveFetchTimer);
  liveFetchTimer = window.setTimeout(refreshLiveData, 350);
}

function toggleHomeFields() {
  els.homeFields.style.display = propertyType() === "home" ? "block" : "none";
}

function populate() {
  els.locality.innerHTML = localities.map((item) => `<option>${item.name}</option>`).join("");
  els.locality.value = "Whitefield";
  els.marketCount.textContent = `${localities.length}+`;
}

function resetForm() {
  document.getElementById("priceForm").reset();
  els.locality.value = "Whitefield";
  toggleHomeFields();
  estimate();
  queueLiveDataRefresh();
}

populate();
toggleHomeFields();
estimate();
renderSourceDock(selectedLocality().name, propertyType());
queueLiveDataRefresh();

document.getElementById("priceForm").addEventListener("input", () => {
  toggleHomeFields();
  estimate();
});
document.getElementById("priceForm").addEventListener("change", (event) => {
  toggleHomeFields();
  estimate();
  if (
    event.target === els.locality ||
    event.target === els.useLiveRate ||
    event.target.name === "propertyType"
  ) {
    queueLiveDataRefresh();
  }
});
els.resetButton.addEventListener("click", resetForm);
els.refreshLive.addEventListener("click", refreshLiveData);
els.downloadPdf.addEventListener("click", () => {
  estimate();
  buildPrintReport(currentModel);
  window.setTimeout(() => window.print(), 80);
});
window.addEventListener("afterprint", () => {
  els.printReport.setAttribute("aria-hidden", "true");
});
