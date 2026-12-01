// Shared content used across pages. Wording comes from the InnoHealth
// Organisational and Governance Framework and the Website Contents document.

export const VISION =
  "A technologically connected Africa where every mother and child can access quality healthcare.";

export const MISSION =
  "To use digital innovation, data, research and capacity building to reduce maternal and child mortality across Africa.";

export const VALUES = [
  { title: "Integrity", text: "Accountability and transparency in all we do." },
  { title: "Equity", text: "Inclusive access to health and technology." },
  { title: "Innovation", text: "Modern tools that improve health outcomes." },
  { title: "Capacity building", text: "Digital skills for public health workers." },
  { title: "Collaboration", text: "Working with communities, NGOs and government." },
  { title: "Sustainability", text: "Systems built to outlive any single project." },
];

export const SERVICES = [
  {
    slug: "telemedicine",
    title: "Digital health & telemedicine",
    short: "Telemedicine",
    text: "Remote consultation platforms integrated with national health insurance, so distance stops being a barrier to qualified care.",
  },
  {
    slug: "maternal-child-health",
    title: "Maternal & child health",
    short: "Maternal & child",
    text: "Antenatal care, nutrition, early childhood health and emergency referrals in communities with limited facilities.",
  },
  {
    slug: "workforce-training",
    title: "Health workforce training",
    short: "Training",
    text: "Digital skills for health workers: data analytics, smart documentation and tech-based service delivery.",
  },
  {
    slug: "research",
    title: "Research & innovation",
    short: "Research",
    text: "Insights for policy and pilots of new tools for challenges facing women and children.",
  },
  {
    slug: "grants",
    title: "Grants & resource mobilisation",
    short: "Grants",
    text: "Funding and partnerships that keep community health solutions running long term.",
  },
];

export const GOALS = [
  "Fewer maternal deaths",
  "Better child survival and nutrition",
  "Health workers skilled at scale",
  "Fair access to telemedicine",
  "Public health planning built on evidence",
  "Stronger community health systems",
];

export const TEAM = [
  { name: "Nasir Yusuf", role: "Co-Founder & CEO", img: "nasir-yusuf-ahmad" },
  { name: "Yusuf Hamisu", role: "Co-Founder & Senior Programme Officer", img: "yusuf-hamisu" },
  { name: "Mudi Murtala", role: "Chief Technology Officer", img: "mudi-murtala-two" },
  { name: "David Elibe", role: "Communications Manager", img: "david-elibe" },
  { name: "Maryam Muhammad", role: "Project Manager", img: "maryam-muhammad" },
  { name: "Alamin Ahmad", role: "Backend Engineer", img: "alamin-ahmad" },
  { name: "Ayuba Amadi", role: "Grants & Resource Mobilisation", img: "ayuba-amadi" },
  { name: "Winnie Mark", role: "Monitoring & Evaluation", img: "winnie-mark" },
].map((m) => ({ ...m, img: `/images/team-web/${m.img}.webp` }));

export const PARTNERS = [
  { name: "CcHub", logo: "/images/partners-web/cchub.webp", h: "h-7 lg:h-[30px]" },
  { name: "3MTT", logo: "/images/partners-web/3mtt.webp", h: "h-9 lg:h-[42px]" },
  { name: "Lumilab", logo: "/images/partners-web/lumilab.webp", h: "h-7 lg:h-8" },
  { name: "Solina", logo: "/images/partners-web/solina.webp", h: "h-11 lg:h-[50px]" },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string; // ISO
  readTime: string;
  author: string;
  image: string;
  file: string; // markdown in public/blog
  tags: string[];
  caption: string; // shown under the photo on the article page
  featured?: boolean;
};

export const POSTS: Post[] = [
  {
    slug: "importance-of-breastfeeding",
    title: "The importance of breastfeeding: nourishing the future",
    category: "Maternal health",
    excerpt: "Why WHO and UNICEF recommend exclusive breastfeeding for six months, and what it does for both baby and mother.",
    date: "2026-01-23",
    readTime: "2 min read",
    author: "Mudi Murtala",
    image: "/images/blog/breastfeeding.webp",
    file: "/blog/importance-of-breastfeeding.md",
    tags: ["Breastfeeding", "Newborn care", "Child nutrition", "Mothers"],
    caption: "Exclusive breastfeeding is recommended for the first six months of life.",
    featured: true,
  },
  {
    slug: "nutrition-african-children",
    title: "The importance of nutrition in African children",
    category: "Nutrition",
    excerpt: "How good food fuels growth, learning and immunity, and what families can do.",
    date: "2026-01-23",
    readTime: "2 min read",
    author: "Mudi Murtala",
    image: "/images/blog/nutrition-african-children.webp",
    file: "/blog/nutrition-african-children.md",
    tags: ["Child nutrition", "Local foods", "Families"],
    caption: "Good food in the early years shapes growth, learning and immunity.",
  },
  {
    slug: "value-of-healthcare-workers",
    title: "The value of healthcare workers: transforming societies",
    category: "Health workers",
    excerpt: "Why the people who deliver care are the backbone of every health system.",
    date: "2026-01-24",
    readTime: "2 min read",
    author: "Mudi Murtala",
    image: "/images/blog/value-of-healthcare-workers.webp",
    file: "/blog/value-of-healthcare-workers.md",
    tags: ["Health workers", "Health systems"],
    caption: "Health workers are the backbone of every health system.",
  },
  {
    slug: "mental-health-awareness",
    title: "Mental health awareness: understanding and global perspectives",
    category: "Mental health",
    excerpt: "What mental health really means, and why it matters in African communities.",
    date: "2026-01-24",
    readTime: "2 min read",
    author: "Mudi Murtala",
    image: "/images/blog/mental-health-awareness.webp",
    file: "/blog/mental-health-awareness.md",
    tags: ["Mental health", "Wellbeing"],
    caption: "Mental health is part of everyday health.",
  },
  {
    slug: "importance-of-exercise",
    title: "The importance of exercise: health benefits and risks of inactivity",
    category: "Wellness",
    excerpt: "Simple ways to stay active and the real risks of sitting still too long.",
    date: "2026-01-24",
    readTime: "2 min read",
    author: "Mudi Murtala",
    image: "/images/blog/importance-of-exercise.webp",
    file: "/blog/importance-of-exercise.md",
    tags: ["Exercise", "Wellness"],
    caption: "A little movement every day goes a long way.",
  },
  {
    slug: "welcome",
    title: "Welcome to the InnoHealth Africa blog",
    category: "InnoHealth news",
    excerpt: "Who we are, what we do, and what you can expect to read here.",
    date: "2026-01-22",
    readTime: "2 min read",
    author: "Mudi Murtala",
    image: "/images/blog/welcome.webp",
    file: "/blog/hello-world.md",
    tags: ["InnoHealth", "Telemedicine"],
    caption: "Making quality healthcare reachable for everyone.",
  },
];

// Blog topics: the filter tabs, the topic tiles, and the category on each post all use these names
export const BLOG_CATEGORIES = [
  "Maternal health",
  "Nutrition",
  "Mental health",
  "Wellness",
  "Health workers",
  "InnoHealth news",
] as const;

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export const JOURNEY = [
  {
    when: "Early 2025",
    title: "We became official",
    text: "Incorporated with the Corporate Affairs Commission as a social enterprise (RC 8321942), based on Makarfi Road, Kaduna.",
    dot: "bg-pulse",
  },
  {
    when: "Our second base",
    title: "Katsina expansion hub",
    text: "A second office in Katsina keeps us close to the communities we serve.",
    dot: "bg-pulse",
  },
  {
    when: "Today",
    title: "Building partnerships",
    text: "Working alongside CcHub, 3MTT, Lumilab and Solina, and learning from industry leaders and advisors.",
    dot: "bg-mint",
  },
  {
    when: "What comes next",
    title: "Care at national scale",
    text: "Telemedicine covered by national health insurance, and a training platform for digital public health skills.",
    dot: "bg-frost",
  },
];

export const FOCUS = [
  "Reducing maternal deaths",
  "Improving child nutrition and survival",
  "Training public health workers in technology and data",
  "Telemedicine covered by national health insurance",
  "Partnerships for sustainable, tech-led healthcare",
];

export const GOVERNANCE = [
  { title: "Board of Directors (in formation)", text: "Will provide policy oversight, approve budgets and review our strategy." },
  { title: "Independent annual audits", text: "An external auditor reviews our finances every year." },
  { title: "Quarterly reviews", text: "Internal reviews and impact briefs every quarter." },
  { title: "Public annual report", text: "Achievements, training, audited accounts and research, published online." },
  {
    title: "Code of conduct & safeguarding",
    text: "Confidentiality, zero tolerance for corruption, and dignity for women, children and communities.",
  },
  { title: "Data protection", text: "Every digital platform follows Nigeria's data protection and ICT rules." },
];
