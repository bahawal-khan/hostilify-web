// All data in this file is SAMPLE data for the prototype.

export type City = "Lahore" | "Islamabad" | "Karachi";
export const CITIES: City[] = ["Lahore", "Islamabad", "Karachi"];

export type RoomType = "Single" | "Double" | "Triple" | "Dorm (4+)";

export interface Room {
  type: RoomType;
  rent: number; // PKR per seat per month, as the owner lists it
  security: number; // PKR refundable deposit
  seatsLeft: number;
}

export interface Review {
  name: string;
  uni: string;
  rating: number;
  text: string;
  when: string;
}

export interface Hostel {
  slug: string;
  name: string;
  city: City;
  area: string;
  address: string;
  uni: string;
  uniKm: number;
  gender: "Boys" | "Girls";
  rating: number;
  reviewCount: number;
  discount: number; // Hostilify student discount, 5-15 %
  rooms: Room[];
  mess: { included: boolean; price: number };
  facilities: string[];
  rules: string[];
  verifiedOn: string;
  photos: number;
  palette: number;
  map: { x: number; y: number };
  featured?: boolean;
  blurb: string;
  reviews: Review[];
}

export const UNIVERSITIES: Record<City, string[]> = {
  Lahore: [
    "University of Lahore",
    "UET Lahore",
    "FAST-NUCES Lahore",
    "UCP",
    "LUMS",
    "Punjab University",
    "COMSATS Lahore",
  ],
  Islamabad: ["NUST", "COMSATS Islamabad", "Bahria University", "IIUI", "Quaid-i-Azam University", "Air University", "FAST-NUCES Islamabad"],
  Karachi: ["NED University", "University of Karachi", "IBA Karachi", "FAST-NUCES Karachi", "Bahria University Karachi", "Dow University", "Habib University"],
};

export const FACILITY_LIST = [
  "Wi-Fi",
  "Mess",
  "Laundry",
  "AC rooms",
  "Generator / UPS",
  "CCTV",
  "Hot water",
  "Study hall",
  "Geyser",
  "Parking",
  "Gym",
  "Water filter",
] as const;

const reviewPool: Review[] = [
  { name: "Hamza R.", uni: "UET", rating: 5, text: "Room looked exactly like the photos. Moved in the same evening and nobody asked me for extra money.", when: "2 weeks ago" },
  { name: "Ahsan M.", uni: "NUST", rating: 4, text: "Wi-Fi is solid and the mess is decent. Hot water in winter was slow but they fixed it fast.", when: "1 month ago" },
  { name: "Saad K.", uni: "FAST", rating: 5, text: "Security deposit was exactly what the app said. The refund process is clear.", when: "1 month ago" },
  { name: "Bilal A.", uni: "UOL", rating: 4, text: "Quiet at night, good for exams. Walking distance to campus saves me daily rickshaw money.", when: "2 months ago" },
  { name: "Maryam S.", uni: "LUMS", rating: 5, text: "Felt safe from day one. Guard at the gate, CCTV, and warden is polite and professional.", when: "3 weeks ago" },
  { name: "Fatima Z.", uni: "COMSATS", rating: 4, text: "Clean rooms and the laundry service is reliable. Mess menu changes every week.", when: "1 month ago" },
];

const pick = (i: number, n = 3): Review[] => Array.from({ length: n }, (_, k) => reviewPool[(i + k * 2) % reviewPool.length]);

export const HOSTELS: Hostel[] = [
  {
    slug: "green-nest-boys-raiwind-road",
    name: "Green Nest Boys Hostel",
    city: "Lahore",
    area: "Raiwind Road",
    address: "Street 4, near Raiwind Road, Lahore",
    uni: "University of Lahore",
    uniKm: 0.9,
    gender: "Boys",
    rating: 4.7,
    reviewCount: 86,
    discount: 12,
    rooms: [
      { type: "Single", rent: 24000, security: 24000, seatsLeft: 2 },
      { type: "Double", rent: 17500, security: 17500, seatsLeft: 5 },
      { type: "Triple", rent: 14500, security: 14500, seatsLeft: 7 },
    ],
    mess: { included: false, price: 8500 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "Generator / UPS", "CCTV", "Hot water", "Study hall", "Water filter"],
    rules: ["Gate closes at 11:30 pm", "No visitors in rooms", "One-month notice before leaving", "No smoking inside the building"],
    verifiedOn: "12 Nov 2026",
    photos: 14,
    palette: 0,
    map: { x: 38, y: 70 },
    featured: true,
    blurb: "A calm, well-run hostel a short walk from the university gate, with a quiet study hall and backup power.",
    reviews: pick(0),
  },
  {
    slug: "scholars-inn-girls-johar-town",
    name: "Scholars Inn Girls Hostel",
    city: "Lahore",
    area: "Johar Town",
    address: "Block F, Johar Town, Lahore",
    uni: "UCP",
    uniKm: 1.2,
    gender: "Girls",
    rating: 4.8,
    reviewCount: 112,
    discount: 10,
    rooms: [
      { type: "Single", rent: 28000, security: 28000, seatsLeft: 1 },
      { type: "Double", rent: 20000, security: 20000, seatsLeft: 4 },
      { type: "Dorm (4+)", rent: 15000, security: 15000, seatsLeft: 9 },
    ],
    mess: { included: true, price: 0 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "AC rooms", "Generator / UPS", "CCTV", "Hot water", "Study hall", "Geyser"],
    rules: ["Gate closes at 10:00 pm", "Female warden on site 24/7", "Guardian-approved visitors only", "One-month notice before leaving"],
    verifiedOn: "08 Nov 2026",
    photos: 18,
    palette: 1,
    map: { x: 62, y: 38 },
    featured: true,
    blurb: "Meals included, 24/7 female warden and CCTV on every floor. A favourite with out-of-city girls.",
    reviews: pick(1),
  },
  {
    slug: "metro-stay-boys-gulberg",
    name: "Metro Stay Boys Hostel",
    city: "Lahore",
    area: "Gulberg III",
    address: "Main Boulevard side street, Gulberg III, Lahore",
    uni: "FAST-NUCES Lahore",
    uniKm: 3.4,
    gender: "Boys",
    rating: 4.4,
    reviewCount: 61,
    discount: 8,
    rooms: [
      { type: "Double", rent: 22000, security: 22000, seatsLeft: 3 },
      { type: "Triple", rent: 17000, security: 17000, seatsLeft: 6 },
    ],
    mess: { included: false, price: 9500 },
    facilities: ["Wi-Fi", "Laundry", "AC rooms", "Generator / UPS", "CCTV", "Hot water", "Parking", "Gym"],
    rules: ["Gate closes at 12:00 am", "No loud music after 10 pm", "One-month notice before leaving"],
    verifiedOn: "03 Nov 2026",
    photos: 11,
    palette: 2,
    map: { x: 74, y: 62 },
    blurb: "Central location with a small gym and AC rooms. Best for students who commute across the city.",
    reviews: pick(2),
  },
  {
    slug: "crescent-house-girls-dha",
    name: "Crescent House Girls Hostel",
    city: "Lahore",
    area: "DHA Phase 5",
    address: "Phase 5, DHA, Lahore",
    uni: "LUMS",
    uniKm: 3.9,
    gender: "Girls",
    rating: 4.6,
    reviewCount: 48,
    discount: 7,
    rooms: [
      { type: "Single", rent: 35000, security: 35000, seatsLeft: 2 },
      { type: "Double", rent: 26000, security: 26000, seatsLeft: 3 },
    ],
    mess: { included: true, price: 0 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "AC rooms", "Generator / UPS", "CCTV", "Hot water", "Study hall", "Parking"],
    rules: ["Gate closes at 10:30 pm", "Female warden on site 24/7", "Guardian-approved visitors only"],
    verifiedOn: "29 Oct 2026",
    photos: 16,
    palette: 3,
    map: { x: 24, y: 28 },
    blurb: "Premium rooms in a secure neighbourhood with meals and AC included in the rent.",
    reviews: pick(3),
  },
  {
    slug: "margalla-stay-boys-h12",
    name: "Margalla Stay Boys Hostel",
    city: "Islamabad",
    area: "H-12",
    address: "Street 9, Sector H-12, Islamabad",
    uni: "NUST",
    uniKm: 1.1,
    gender: "Boys",
    rating: 4.7,
    reviewCount: 94,
    discount: 11,
    rooms: [
      { type: "Single", rent: 30000, security: 30000, seatsLeft: 2 },
      { type: "Double", rent: 22000, security: 22000, seatsLeft: 6 },
      { type: "Triple", rent: 18500, security: 18500, seatsLeft: 8 },
    ],
    mess: { included: false, price: 11000 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "Generator / UPS", "CCTV", "Hot water", "Study hall", "Gym", "Water filter"],
    rules: ["Gate closes at 11:00 pm", "No visitors in rooms", "Two-month minimum stay", "No smoking inside the building"],
    verifiedOn: "14 Nov 2026",
    photos: 15,
    palette: 4,
    map: { x: 30, y: 36 },
    featured: true,
    blurb: "Minutes from the university gate with a gym, a study hall and fast fibre internet.",
    reviews: pick(4),
  },
  {
    slug: "blue-pine-girls-g11",
    name: "Blue Pine Girls Hostel",
    city: "Islamabad",
    area: "G-11",
    address: "Markaz side, Sector G-11, Islamabad",
    uni: "Bahria University",
    uniKm: 4.2,
    gender: "Girls",
    rating: 4.5,
    reviewCount: 57,
    discount: 9,
    rooms: [
      { type: "Double", rent: 24000, security: 24000, seatsLeft: 4 },
      { type: "Triple", rent: 19500, security: 19500, seatsLeft: 5 },
      { type: "Dorm (4+)", rent: 16000, security: 16000, seatsLeft: 10 },
    ],
    mess: { included: true, price: 0 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "Generator / UPS", "CCTV", "Hot water", "Geyser", "Water filter"],
    rules: ["Gate closes at 10:00 pm", "Female warden on site 24/7", "Guardian-approved visitors only"],
    verifiedOn: "06 Nov 2026",
    photos: 12,
    palette: 5,
    map: { x: 55, y: 55 },
    blurb: "Quiet residential street, meals included, and a pick-and-drop van arranged with the hostel.",
    reviews: pick(5),
  },
  {
    slug: "capital-co-living-h10",
    name: "Capital Co-Living Hostel",
    city: "Islamabad",
    area: "H-10",
    address: "Street 22, Sector H-10, Islamabad",
    uni: "IIUI",
    uniKm: 0.8,
    gender: "Boys",
    rating: 4.3,
    reviewCount: 39,
    discount: 14,
    rooms: [
      { type: "Double", rent: 19000, security: 19000, seatsLeft: 7 },
      { type: "Triple", rent: 16000, security: 16000, seatsLeft: 9 },
      { type: "Dorm (4+)", rent: 12500, security: 12500, seatsLeft: 14 },
    ],
    mess: { included: false, price: 9000 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "Generator / UPS", "CCTV", "Hot water", "Water filter"],
    rules: ["Gate closes at 11:30 pm", "No visitors in rooms", "One-month notice before leaving"],
    verifiedOn: "01 Nov 2026",
    photos: 10,
    palette: 6,
    map: { x: 70, y: 24 },
    blurb: "The budget-friendly pick next to the campus with our biggest discount this month.",
    reviews: pick(6),
  },
  {
    slug: "f-sector-scholars-house-f10",
    name: "Scholars House Girls Hostel",
    city: "Islamabad",
    area: "F-10",
    address: "Markaz lane, Sector F-10, Islamabad",
    uni: "COMSATS Islamabad",
    uniKm: 5.3,
    gender: "Girls",
    rating: 4.8,
    reviewCount: 73,
    discount: 6,
    rooms: [
      { type: "Single", rent: 38000, security: 38000, seatsLeft: 1 },
      { type: "Double", rent: 28000, security: 28000, seatsLeft: 3 },
    ],
    mess: { included: true, price: 0 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "AC rooms", "Generator / UPS", "CCTV", "Hot water", "Study hall", "Parking"],
    rules: ["Gate closes at 10:00 pm", "Female warden on site 24/7", "Guardian-approved visitors only"],
    verifiedOn: "25 Oct 2026",
    photos: 17,
    palette: 7,
    map: { x: 46, y: 72 },
    blurb: "Premium, safe and central. Fully furnished rooms with meals and AC included.",
    reviews: pick(7),
  },
  {
    slug: "sea-breeze-boys-gulshan",
    name: "Sea Breeze Boys Hostel",
    city: "Karachi",
    area: "Gulshan-e-Iqbal",
    address: "Block 13-D, Gulshan-e-Iqbal, Karachi",
    uni: "NED University",
    uniKm: 2.0,
    gender: "Boys",
    rating: 4.6,
    reviewCount: 101,
    discount: 13,
    rooms: [
      { type: "Double", rent: 17000, security: 17000, seatsLeft: 6 },
      { type: "Triple", rent: 14000, security: 14000, seatsLeft: 8 },
      { type: "Dorm (4+)", rent: 11500, security: 11500, seatsLeft: 12 },
    ],
    mess: { included: false, price: 8000 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "Generator / UPS", "CCTV", "Hot water", "Study hall", "Water filter"],
    rules: ["Gate closes at 11:30 pm", "No visitors in rooms", "One-month notice before leaving"],
    verifiedOn: "10 Nov 2026",
    photos: 13,
    palette: 8,
    map: { x: 52, y: 30 },
    featured: true,
    blurb: "Backup power for load-shedding and a roof-top study area. Great value near the engineering campuses.",
    reviews: pick(8),
  },
  {
    slug: "clifton-heights-girls",
    name: "Clifton Heights Girls Hostel",
    city: "Karachi",
    area: "Clifton",
    address: "Block 5, Clifton, Karachi",
    uni: "Bahria University Karachi",
    uniKm: 5.6,
    gender: "Girls",
    rating: 4.7,
    reviewCount: 66,
    discount: 8,
    rooms: [
      { type: "Single", rent: 30000, security: 30000, seatsLeft: 2 },
      { type: "Double", rent: 22000, security: 22000, seatsLeft: 4 },
    ],
    mess: { included: true, price: 0 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "AC rooms", "Generator / UPS", "CCTV", "Hot water", "Geyser"],
    rules: ["Gate closes at 10:00 pm", "Female warden on site 24/7", "Guardian-approved visitors only"],
    verifiedOn: "04 Nov 2026",
    photos: 15,
    palette: 9,
    map: { x: 22, y: 62 },
    blurb: "Sea-breeze neighbourhood, round-the-clock warden and meals included in the monthly rent.",
    reviews: pick(9),
  },
  {
    slug: "scholars-residency-jauhar",
    name: "Scholars Residency Boys Hostel",
    city: "Karachi",
    area: "Gulistan-e-Jauhar",
    address: "Block 15, Gulistan-e-Jauhar, Karachi",
    uni: "University of Karachi",
    uniKm: 1.6,
    gender: "Boys",
    rating: 4.4,
    reviewCount: 52,
    discount: 15,
    rooms: [
      { type: "Double", rent: 15500, security: 15500, seatsLeft: 8 },
      { type: "Triple", rent: 13000, security: 13000, seatsLeft: 10 },
      { type: "Dorm (4+)", rent: 10500, security: 10500, seatsLeft: 16 },
    ],
    mess: { included: false, price: 7500 },
    facilities: ["Wi-Fi", "Mess", "Laundry", "Generator / UPS", "CCTV", "Hot water", "Water filter"],
    rules: ["Gate closes at 11:30 pm", "No visitors in rooms", "One-month notice before leaving"],
    verifiedOn: "31 Oct 2026",
    photos: 9,
    palette: 10,
    map: { x: 68, y: 50 },
    blurb: "Our biggest launch discount. Affordable rooms close to the university with solid power backup.",
    reviews: pick(10),
  },
  {
    slug: "campus-lane-boys-university-road",
    name: "Campus Lane Boys Hostel",
    city: "Karachi",
    area: "University Road",
    address: "Near University Road, Karachi",
    uni: "IBA Karachi",
    uniKm: 2.4,
    gender: "Boys",
    rating: 4.5,
    reviewCount: 44,
    discount: 10,
    rooms: [
      { type: "Single", rent: 22000, security: 22000, seatsLeft: 3 },
      { type: "Double", rent: 16500, security: 16500, seatsLeft: 5 },
    ],
    mess: { included: false, price: 8500 },
    facilities: ["Wi-Fi", "Laundry", "AC rooms", "Generator / UPS", "CCTV", "Hot water", "Study hall", "Parking"],
    rules: ["Gate closes at 12:00 am", "No loud music after 10 pm", "One-month notice before leaving"],
    verifiedOn: "27 Oct 2026",
    photos: 12,
    palette: 11,
    map: { x: 34, y: 46 },
    blurb: "Study-friendly rooms with AC and a dedicated reading hall for exam season.",
    reviews: pick(11),
  },
];

export const getHostel = (slug: string) => HOSTELS.find((h) => h.slug === slug);

// ---------- helpers ----------
export const pkr = (n: number) => "Rs " + Math.round(n).toLocaleString("en-PK");
export const roundTo50 = (n: number) => Math.round(n / 50) * 50;
export const discounted = (n: number, pct: number) => roundTo50(n * (1 - pct / 100));
export const minRent = (h: Hostel) => Math.min(...h.rooms.map((r) => r.rent));
export const minDiscountedRent = (h: Hostel) => discounted(minRent(h), h.discount);
export const totalSeats = (h: Hostel) => h.rooms.reduce((a, r) => a + r.seatsLeft, 0);

// ---------- payments ----------
export interface PayMethod {
  id: string;
  name: string;
  note: string;
  colorFrom: string;
  colorTo: string;
  tag?: string;
}
export const PAY_METHODS: PayMethod[] = [
  { id: "nayapay", name: "NayaPay", note: "Pay from your NayaPay wallet or scan the NayaPay QR", colorFrom: "#FF6B35", colorTo: "#F7931E", tag: "Instant" },
  { id: "jazzcash", name: "JazzCash", note: "Pay with your JazzCash mobile account or card", colorFrom: "#D4001A", colorTo: "#8C0013", tag: "Instant" },
  { id: "easypaisa", name: "Easypaisa", note: "Pay with Easypaisa account or over-the-counter", colorFrom: "#00A651", colorTo: "#007A3B", tag: "Instant" },
  { id: "card", name: "Debit / Credit card", note: "Visa, Mastercard or PayPak card", colorFrom: "#1E3A8A", colorTo: "#3B82F6" },
  { id: "bank", name: "Bank transfer (Raast / IBFT)", note: "Transfer to the Hostilify account using Raast ID", colorFrom: "#334155", colorTo: "#0F172A" },
  { id: "cash", name: "Pay at check-in (cash)", note: "Pay a small refundable token now, the rest in cash at check-in", colorFrom: "#B45309", colorTo: "#F59E0B", tag: "Token Rs 1,000" },
];

export const CASH_TOKEN = 1000;

// ---------- marketing content ----------
export const PROBLEMS = [
  { old: "Photos from 2019 that look nothing like the room", fix: "Our team visits and photographs every room. The photos are dated." },
  { old: "Owner says Rs 15,000 on call, Rs 19,000 at the door", fix: "One honest price breakdown, locked before you pay." },
  { old: "Brokers who take a month's rent as commission", fix: "Zero broker fee. Students never pay to search or book." },
  { old: "Security deposit disputes when you leave", fix: "Digital agreement with clear refund terms for both sides." },
  { old: "Travelling to a new city to 'see' 10 hostels", fix: "Compare verified hostels from your phone, then book in minutes." },
];

export const STEPS = [
  { title: "Search", text: "Pick your city and university. Filter by budget, room type, and facilities." },
  { title: "Compare", text: "See verified photos, the full price breakdown and your Hostilify discount." },
  { title: "Register & book", text: "Create your account, fill one short form and choose a seat." },
  { title: "Pay securely", text: "Pay with NayaPay, JazzCash, Easypaisa, card, bank transfer, or a small token and cash at check-in." },
  { title: "We handle the owner", text: "We confirm with the owner, send your agreement and move-in pass. You never chase anyone." },
  { title: "Move in & relax", text: "Show your pass at the gate. Payment reaches the owner only after you confirm check-in." },
];

export const TESTIMONIALS = [
  { name: "Hamza R.", role: "BS Software Engineering · from Multan", text: "I booked from my bus seat. The room matched the photos and nobody asked for extra money at the gate.", city: "Lahore" },
  { name: "Maryam S.", role: "BBA · from Gilgit", text: "My parents were relaxed because the warden details and CCTV were all verified and written in the app.", city: "Islamabad" },
  { name: "Ahsan M.", role: "BS Computer Science · from Quetta", text: "The price I saw was the price I paid. The discount on security helped my budget a lot.", city: "Karachi" },
  { name: "Fatima Z.", role: "MBBS · from Peshawar", text: "No broker, no bargaining. I paid with JazzCash and received my move-in pass instantly.", city: "Lahore" },
];

export const FAQS = [
  { q: "Do students pay anything to use Hostilify?", a: "No. Searching and booking are free for students. You pay only the hostel price, which is already discounted by 5-15%." },
  { q: "Where does the discount come from?", a: "Hostel owners offer a 'Hostilify rate' in return for guaranteed, pre-paid tenants, no broker fees and no advertising cost. It does not come out of your pocket or ours." },
  { q: "Do I have to talk to the hostel owner?", a: "No. We confirm the seat, share your details securely and send your agreement. If something goes wrong, you talk to our support team." },
  { q: "Is my payment safe?", a: "Your payment is held by Hostilify and released to the owner only after you confirm check-in. If the room does not match the verified listing, you can request a refund." },
  { q: "What if the room doesn't match the photos?", a: "Our Real-Photo Guarantee covers that. Report it within 48 hours of check-in and we will move you or refund you." },
  { q: "Can I pay cash?", a: "Yes. Pay a refundable Rs 1,000 token online to lock the seat and pay the rest in cash at check-in." },
];

export const COMPETITORS = [
  { feature: "Photos verified by a team visit", us: true, olx: false, fb: false, broker: false },
  { feature: "Full price breakdown before you pay", us: true, olx: false, fb: false, broker: false },
  { feature: "No broker commission for students", us: true, olx: true, fb: true, broker: false },
  { feature: "Student discount on rent and security", us: true, olx: false, fb: false, broker: false },
  { feature: "Payment held until check-in", us: true, olx: false, fb: false, broker: false },
  { feature: "Digital agreement", us: true, olx: false, fb: false, broker: false },
  { feature: "Reviews only from real residents", us: true, olx: false, fb: false, broker: false },
  { feature: "No need to talk to the owner", us: true, olx: false, fb: false, broker: false },
];
