import { useState, useEffect } from "react";
import {
  MapPin, Phone, Mail, MessageCircle, Star, ArrowRight, Menu, X,
  Shield, CheckCircle, Clock, TrendingUp, Users, Award, Home,
  Trees, ChevronRight, Calendar,
  Landmark
} from "lucide-react";

type Page = "home" | "about" | "properties" | "property-detail" | "testimonials" | "blog" | "contact";

const GOLD = "#C9A43E";
const NAVY = "#0B1D35";

const projects = [
  {
    id: 1,
    name: "VT Green Valley",
    location: "Ajmer Road, Jaipur",
    type: "Residential Plots",
    price: "₹18 Lakhs",
    priceNum: 18,
    area: "150–300 sq. yd.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=520&fit=crop&auto=format",
    highlights: ["Gated Community", "30 ft Roads", "Park & Garden", "Bank Loan Available"],
    description: "VT Green Valley offers premium residential plots in a lush gated community on Ajmer Road — one of Jaipur's fastest-growing corridors. Wide tree-lined avenues, a central park, and full utility infrastructure make this the ideal plot to build your dream home.",
    amenities: ["Gated Entry & Security", "30 ft Wide Internal Roads", "Central Park & Garden", "Underground Utilities", "Street Lighting", "Bank Loan Available", "Clear Title Deeds", "Vastu-Compliant Layouts"],
    badge: "Best Seller",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&h=700&fit=crop&auto=format",
    ],
  },
  {
    id: 2,
    name: "VT Royal Residency",
    location: "Jagatpura, Jaipur",
    type: "Premium Villas",
    price: "₹65 Lakhs",
    priceNum: 65,
    area: "250–500 sq. yd.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=520&fit=crop&auto=format",
    highlights: ["Ready to Move Villas", "Clubhouse", "24/7 Security", "Prime Location"],
    description: "VT Royal Residency is a collection of bespoke villas in Jagatpura, offering unmatched luxury and convenience. Each villa is architect-designed with premium finishes, private gardens, and access to a world-class clubhouse.",
    amenities: ["Clubhouse & Lounge", "Swimming Pool", "24/7 Security", "Landscaped Gardens", "Power Backup", "Modular Kitchen", "Branded Fittings", "Smart Home Ready"],
    badge: "Ready to Move",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=700&fit=crop&auto=format",
    ],
  },
  {
    id: 3,
    name: "VT Heights",
    location: "Tonk Road, Jaipur",
    type: "Residential Apartments",
    price: "₹42 Lakhs",
    priceNum: 42,
    area: "850–1400 sq. ft.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=520&fit=crop&auto=format",
    highlights: ["Near Airport", "Modern Amenities", "High ROI Potential"],
    description: "VT Heights rises above Tonk Road with thoughtfully designed 2 & 3 BHK apartments. Strategically located near Jaipur International Airport and key business hubs, it delivers excellent connectivity and long-term investment value.",
    amenities: ["Rooftop Terrace", "Gym & Yoga Studio", "Children's Play Area", "Visitor Parking", "CCTV Surveillance", "Intercom Facility", "Rainwater Harvesting", "Solar Panels"],
    badge: "New Launch",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&h=700&fit=crop&auto=format",
    ],
  },
  {
    id: 4,
    name: "VT Farm Estate",
    location: "Chomu Road, Jaipur",
    type: "Farmhouse Plots",
    price: "₹12 Lakhs",
    priceNum: 12,
    area: "500–2000 sq. yd.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=520&fit=crop&auto=format",
    highlights: ["Weekend Farm Living", "Green Environment", "High Appreciation"],
    description: "VT Farm Estate offers serene farmhouse plots along Chomu Road, perfect for weekend retreats and high-appreciation investments. Surrounded by natural greenery and developed with eco-sensitive planning.",
    amenities: ["Boundary Wall", "Bore Well & Water Supply", "Plantation Zones", "Internal Pathways", "Natural Pond", "Community Farming Area", "Entry Gate", "Investment Appreciation Guarantee"],
    badge: "Best Investment",
    gallery: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?w=1200&h=700&fit=crop&auto=format",
    ],
  },
];

const testimonials = [
  { name: "Rahul Sharma", role: "Plot Owner, VT Green Valley", rating: 5, text: "Purchased a plot through VT Group. The process was completely transparent and smooth from start to finish. Their team handled all documentation professionally and kept me informed at every step. Highly recommend for anyone investing in Jaipur real estate.", location: "Jaipur", avatar: "RS" },
  { name: "Priya Verma", role: "Villa Owner, VT Royal Residency", rating: 5, text: "Professional team with excellent investment guidance. They understood my budget and requirements and suggested the right property. The villa quality exceeds expectations and the neighbourhood is excellent for families.", location: "Delhi", avatar: "PV" },
  { name: "Amit Singh", role: "Apartment Buyer, VT Heights", rating: 5, text: "Found the perfect 3BHK apartment for my family through VT Group. The location near the airport is incredibly convenient and the amenities are world-class. The investment has already appreciated significantly.", location: "Jaipur", avatar: "AS" },
  { name: "Sunita Agarwal", role: "Farm Plot Investor, VT Farm Estate", rating: 5, text: "VT Farm Estate turned out to be a brilliant investment. The team gave me clear projections and the property has appreciated over 30% in two years. Looking forward to building our weekend home there soon.", location: "Jaipur", avatar: "SA" },
  { name: "Deepak Meena", role: "Plot Owner, VT Green Valley", rating: 5, text: "The gated community infrastructure at VT Green Valley is top-notch. Wide roads, beautiful park, and very secure premises. My family feels safe here. VT Group delivered everything they promised on time.", location: "Jaipur", avatar: "DM" },
  { name: "Kavita Joshi", role: "Villa Buyer, VT Royal Residency", rating: 5, text: "Moving into VT Royal Residency was the best decision for our family. The clubhouse and pool are premium quality. The property consultant was always available to answer our questions. 5 stars without hesitation.", location: "Mumbai", avatar: "KJ" },
];

const blogs = [
  { id: 1, title: "Best Areas to Invest in Jaipur in 2026", category: "Investment Guide", date: "12 Jun 2026", readTime: "6 min read", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=500&fit=crop&auto=format", excerpt: "Jaipur's real estate market is booming. Discover the top micro-markets offering the highest returns for plot and villa buyers in 2026." },
  { id: 2, title: "Residential Plots vs Apartments: What Should You Buy?", category: "Buyer's Guide", date: "5 Jun 2026", readTime: "5 min read", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop&auto=format", excerpt: "Weighing plots against apartments? We break down the financial and lifestyle considerations to help you make the right call." },
  { id: 3, title: "Real Estate Investment Guide 2026", category: "Market Trends", date: "28 May 2026", readTime: "8 min read", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop&auto=format", excerpt: "A comprehensive guide to building long-term wealth through strategic real estate investment in Rajasthan's growing economy." },
  { id: 4, title: "Future Growth Corridors in Jaipur", category: "Market Analysis", date: "20 May 2026", readTime: "5 min read", image: "https://images.unsplash.com/photo-1477959858728-b45d680e21fe?w=800&h=500&fit=crop&auto=format", excerpt: "From Mahindra SEZ to Kalwar Road — a deep dive into the infrastructure projects driving property values across Jaipur." },
  { id: 5, title: "10 Things to Check Before Buying a Plot", category: "Buyer's Checklist", date: "14 May 2026", readTime: "4 min read", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop&auto=format", excerpt: "Protect your investment. Here is the definitive checklist every plot buyer in Rajasthan must verify before signing any agreement." },
];

const locations = [
  { name: "Jagatpura", growth: "+28% YoY", type: "Residential" },
  { name: "Tonk Road", growth: "+22% YoY", type: "Mixed Use" },
  { name: "Ajmer Road", growth: "+19% YoY", type: "Residential" },
  { name: "Mahindra SEZ", growth: "+35% YoY", type: "Commercial" },
  { name: "Chaksu Road", growth: "+16% YoY", type: "Farmhouses" },
  { name: "Kalwar Road", growth: "+24% YoY", type: "Residential" },
];

// ─── Navbar ────────────────────────────────────────────────────────────────
function Navbar({ currentPage, setPage }: { currentPage: Page; setPage: (p: Page) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "About", page: "about" },
    { label: "Properties", page: "properties" },
    { label: "Testimonials", page: "testimonials" },
    { label: "Blog", page: "blog" },
    { label: "Contact", page: "contact" },
  ];

  const navigate = (p: Page) => { setPage(p); setMobileOpen(false); window.scrollTo(0, 0); };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? NAVY : "transparent",
        boxShadow: scrolled ? "0 2px 24px rgba(11,29,53,0.18)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button onClick={() => navigate("home")} className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded flex items-center justify-center text-sm font-bold"
              style={{ background: GOLD, color: NAVY, fontFamily: "'Playfair Display', serif" }}
            >
              VT
            </div>
            <div className="text-left">
              <div className="text-white font-semibold text-sm leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                VT Group
              </div>
              <div className="text-xs leading-tight" style={{ color: GOLD }}>
                Real Estate
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.page}
                onClick={() => navigate(l.page)}
                className="text-sm font-medium transition-colors"
                style={{
                  color: currentPage === l.page ? GOLD : "rgba(255,255,255,0.85)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80"
              style={{ color: GOLD }}
            >
              <Phone size={15} />
              +91 98765 43210
            </a>
            <button
              onClick={() => navigate("contact")}
              className="px-5 py-2.5 text-sm font-semibold rounded transition-all hover:opacity-90"
              style={{ background: GOLD, color: NAVY, fontFamily: "'Inter', sans-serif" }}
            >
              Book Site Visit
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ background: NAVY }} className="md:hidden border-t border-white/10 pb-6">
          {navLinks.map((l) => (
            <button
              key={l.page}
              onClick={() => navigate(l.page)}
              className="w-full text-left px-6 py-3.5 text-sm font-medium border-b border-white/5"
              style={{ color: currentPage === l.page ? GOLD : "rgba(255,255,255,0.8)", fontFamily: "'Inter', sans-serif" }}
            >
              {l.label}
            </button>
          ))}
          <div className="px-6 pt-4 flex flex-col gap-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-sm"
              style={{ color: GOLD }}
            >
              <Phone size={15} /> +91 98765 43210
            </a>
            <button
              onClick={() => navigate("contact")}
              className="w-full py-3 text-sm font-semibold rounded"
              style={{ background: GOLD, color: NAVY }}
            >
              Book Site Visit
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Sticky Buttons ─────────────────────────────────────────────────────────
function StickyButtons({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/919876543210?text=Hello%2C%20I%20am%20interested%20in%20VT%20Group%20properties."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-3 rounded-full shadow-xl text-white text-sm font-semibold transition-transform hover:scale-105"
        style={{ background: "#25D366" }}
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <a
        href="tel:+919876543210"
        className="flex items-center gap-2 px-4 py-3 rounded-full shadow-xl text-white text-sm font-semibold transition-transform hover:scale-105"
        style={{ background: NAVY }}
      >
        <Phone size={18} />
        <span className="hidden sm:inline">Call Now</span>
      </a>
      <button
        onClick={() => { setPage("contact"); window.scrollTo(0, 0); }}
        className="flex items-center gap-2 px-4 py-3 rounded-full shadow-xl text-sm font-semibold transition-transform hover:scale-105"
        style={{ background: GOLD, color: NAVY }}
      >
        <Calendar size={18} />
        <span className="hidden sm:inline">Site Visit</span>
      </button>
    </div>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────
function Footer({ setPage }: { setPage: (p: Page) => void }) {
  const navigate = (p: Page) => { setPage(p); window.scrollTo(0, 0); };

  return (
    <footer style={{ background: NAVY }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-11 h-11 rounded flex items-center justify-center font-bold text-base"
                style={{ background: GOLD, color: NAVY, fontFamily: "'Playfair Display', serif" }}
              >
                VT
              </div>
              <div>
                <div className="font-semibold text-base" style={{ fontFamily: "'Playfair Display', serif" }}>VT Group Real Estate</div>
                <div className="text-xs" style={{ color: GOLD }}>Jaipur, Rajasthan</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Trusted real estate partners for over a decade. Premium plots, villas, and investment properties across Jaipur.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-white/70">
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={14} style={{ color: GOLD }} /> +91 98765 43210
              </a>
              <a href="mailto:info@vtgrouprealestate.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={14} style={{ color: GOLD }} /> info@vtgrouprealestate.com
              </a>
              <span className="flex items-start gap-2">
                <MapPin size={14} style={{ color: GOLD, marginTop: 2 }} /> Jaipur, Rajasthan, India
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-5 tracking-widest uppercase" style={{ color: GOLD }}>Quick Links</h4>
            <ul className="space-y-3">
              {(["home", "about", "properties", "testimonials", "blog", "contact"] as Page[]).map((p) => (
                <li key={p}>
                  <button
                    onClick={() => navigate(p)}
                    className="text-sm text-white/60 hover:text-white transition-colors capitalize"
                  >
                    {p === "property-detail" ? "Properties" : p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="text-sm font-semibold mb-5 tracking-widest uppercase" style={{ color: GOLD }}>Our Projects</h4>
            <ul className="space-y-3">
              {projects.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => navigate("properties")}
                    className="text-sm text-white/60 hover:text-white transition-colors text-left"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Investment Locations */}
          <div>
            <h4 className="text-sm font-semibold mb-5 tracking-widest uppercase" style={{ color: GOLD }}>Locations</h4>
            <ul className="space-y-3">
              {locations.map((l) => (
                <li key={l.name} className="text-sm text-white/60">{l.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © 2026 VT Group Real Estate. All rights reserved.
          </p>
          <p className="text-xs text-white/40 text-center">
            Demo Concept Designed by{" "}
            <span style={{ color: GOLD }}>Swastik Digital Agency</span>
            {" "}— Helping Real Estate Businesses Generate More Leads Through Websites & SEO
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Section Header ──────────────────────────────────────────────────────────
function SectionHeader({ label, title, subtitle, light = false }: { label: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <div className="text-center mb-14">
      <div
        className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
        style={{ color: GOLD, background: light ? "rgba(201,164,62,0.1)" : "rgba(201,164,62,0.12)", border: `1px solid rgba(201,164,62,0.3)` }}
      >
        {label}
      </div>
      <h2
        className="text-3xl md:text-4xl font-bold mb-4"
        style={{ fontFamily: "'Playfair Display', serif", color: light ? "#fff" : NAVY }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="max-w-2xl mx-auto text-base leading-relaxed"
          style={{ color: light ? "rgba(255,255,255,0.65)" : "#6B5E4C" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── Property Card ───────────────────────────────────────────────────────────
function PropertyCard({ project, setPage, setDetailId }: { project: typeof projects[0]; setPage: (p: Page) => void; setDetailId: (id: number) => void }) {
  const [hovered, setHovered] = useState(false);
  const navigate = () => { setDetailId(project.id); setPage("property-detail"); window.scrollTo(0, 0); };

  return (
    <div
      className="rounded overflow-hidden cursor-pointer transition-all duration-300"
      style={{
        background: "#fff",
        boxShadow: hovered ? "0 16px 48px rgba(11,29,53,0.16)" : "0 2px 16px rgba(11,29,53,0.07)",
        transform: hovered ? "translateY(-4px)" : "none",
        border: `1px solid rgba(11,29,53,0.06)`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={navigate}
    >
      <div className="relative overflow-hidden" style={{ height: 220 }}>
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(11,29,53,0.5) 0%, transparent 60%)" }} />
        <div
          className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full"
          style={{ background: GOLD, color: NAVY }}
        >
          {project.badge}
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white text-xs font-medium flex items-center gap-1">
            <MapPin size={11} /> {project.location}
          </p>
        </div>
      </div>
      <div className="p-5">
        <div className="text-xs font-medium mb-1.5" style={{ color: GOLD }}>{project.type}</div>
        <h3 className="text-lg font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}>{project.name}</h3>
        <p className="text-xs mb-4" style={{ color: "#6B5E4C" }}>{project.area}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.highlights.slice(0, 3).map((h) => (
            <span
              key={h}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{ background: "rgba(201,164,62,0.08)", color: "#7A6230", border: "1px solid rgba(201,164,62,0.2)" }}
            >
              {h}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "rgba(11,29,53,0.08)" }}>
          <div>
            <div className="text-xs text-gray-400 mb-0.5">Starting from</div>
            <div className="text-xl font-bold" style={{ color: NAVY, fontFamily: "'Playfair Display', serif" }}>{project.price}</div>
          </div>
          <button
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded transition-all hover:opacity-90"
            style={{ background: NAVY, color: "#fff" }}
          >
            View Details <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE: HOME
// ═══════════════════════════════════════════════════════════════════════════
function HomePage({ setPage, setDetailId }: { setPage: (p: Page) => void; setDetailId: (id: number) => void }) {
  const navigate = (p: Page) => { setPage(p); window.scrollTo(0, 0); };

  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          background: `linear-gradient(to right, rgba(11,29,53,0.85) 0%, rgba(11,29,53,0.55) 60%, transparent 100%), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop&auto=format') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-20">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-8"
              style={{ background: "rgba(201,164,62,0.15)", color: GOLD, border: `1px solid rgba(201,164,62,0.35)` }}
            >
              <Landmark size={12} /> Jaipur's Most Trusted Developer
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Find Your Dream
              <span style={{ color: GOLD }}> Property</span>
              <br />in Jaipur
            </h1>
            <p className="text-lg text-white/75 mb-10 leading-relaxed">
              Premium plots, villas, and investment opportunities in Jaipur's fastest-growing locations. Backed by 10+ years of trust and 500+ happy families.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("properties")}
                className="flex items-center gap-2.5 px-8 py-4 rounded font-semibold text-sm transition-all hover:opacity-90"
                style={{ background: GOLD, color: NAVY }}
              >
                Explore Properties <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate("contact")}
                className="flex items-center gap-2.5 px-8 py-4 rounded font-semibold text-sm border transition-all hover:bg-white/10"
                style={{ borderColor: "rgba(255,255,255,0.4)", color: "white" }}
              >
                <Calendar size={16} /> Schedule Site Visit
              </button>
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="grid grid-cols-2 md:grid-cols-4 rounded-t-xl overflow-hidden"
              style={{ background: "rgba(11,29,53,0.92)", backdropFilter: "blur(12px)", borderTop: `2px solid ${GOLD}` }}
            >
              {[
                { num: "500+", label: "Properties Sold" },
                { num: "100+", label: "Acres Developed" },
                { num: "10+", label: "Years Experience" },
                { num: "95%", label: "Client Satisfaction" },
              ].map((s) => (
                <div key={s.label} className="text-center py-5 px-4 border-r border-white/10 last:border-r-0">
                  <div className="text-2xl font-bold mb-0.5" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>{s.num}</div>
                  <div className="text-xs text-white/60">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Featured Projects"
            title="Premium Properties in Prime Locations"
            subtitle="Carefully curated properties across Jaipur's most sought-after corridors — designed for living, investing, and growing."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((p) => (
              <PropertyCard key={p.id} project={p} setPage={setPage} setDetailId={setDetailId} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => navigate("properties")}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded font-semibold text-sm border-2 transition-all hover:opacity-80"
              style={{ borderColor: NAVY, color: NAVY }}
            >
              View All Properties <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose VT Group */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
                style={{ color: GOLD, background: "rgba(201,164,62,0.1)", border: "1px solid rgba(201,164,62,0.3)" }}
              >
                Why Choose Us
              </div>
              <h2
                className="text-3xl md:text-4xl font-bold mb-5 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}
              >
                Building Trust,<br />One Property at a Time
              </h2>
              <p className="text-base leading-relaxed mb-10" style={{ color: "#6B5E4C" }}>
                VT Group has been Jaipur's most reliable real estate partner for over a decade. We combine deep local market knowledge with a commitment to transparent, hassle-free transactions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Award, title: "10+ Years Experience", desc: "Decade of trusted real estate services in Jaipur" },
                  { icon: Users, title: "500+ Happy Customers", desc: "Families and investors who trust our guidance" },
                  { icon: Shield, title: "Verified Properties", desc: "Every listing legally vetted and RERA compliant" },
                  { icon: CheckCircle, title: "Transparent Docs", desc: "Clear documentation — no hidden clauses" },
                  { icon: MapPin, title: "Prime Locations", desc: "Strategically selected high-growth corridors" },
                  { icon: TrendingUp, title: "Expert Consultants", desc: "Dedicated advisors for every client journey" },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3 p-4 rounded" style={{ background: "#F8F5EF" }}>
                    <div
                      className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(201,164,62,0.15)" }}
                    >
                      <Icon size={16} style={{ color: GOLD }} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-0.5" style={{ color: NAVY }}>{title}</div>
                      <div className="text-xs leading-relaxed" style={{ color: "#6B5E4C" }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=900&fit=crop&auto=format"
                alt="VT Group real estate team"
                className="w-full rounded object-cover"
                style={{ height: 520 }}
              />
              <div
                className="absolute -bottom-6 -left-6 p-6 rounded shadow-2xl"
                style={{ background: NAVY, maxWidth: 220 }}
              >
                <div className="text-3xl font-bold mb-1" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>₹500Cr+</div>
                <div className="text-xs text-white/70">Total property value delivered across Jaipur</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Locations */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: NAVY }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Investment Corridors"
            title="Invest in Jaipur's Fastest Growing Locations"
            subtitle="Strategic micro-markets handpicked for high appreciation, infrastructure growth, and long-term value."
            light
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {locations.map((l) => (
              <div
                key={l.name}
                className="p-6 rounded group cursor-pointer transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(201,164,62,0.2)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,164,62,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
              >
                <MapPin size={20} style={{ color: GOLD }} className="mb-3" />
                <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{l.name}</h3>
                <div className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{l.type}</div>
                <div className="text-sm font-semibold" style={{ color: GOLD }}>{l.growth}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => navigate("contact")}
              className="inline-flex items-center gap-2 px-8 py-4 rounded font-semibold text-sm transition-all hover:opacity-90"
              style={{ background: GOLD, color: NAVY }}
            >
              Get Investment Advice <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Client Stories"
            title="What Our Clients Say"
            subtitle="Real experiences from real families and investors who found their perfect property through VT Group."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <div
                key={t.name}
                className="p-7 rounded bg-white"
                style={{ boxShadow: "0 2px 16px rgba(11,29,53,0.07)", border: "1px solid rgba(11,29,53,0.06)" }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill={GOLD} style={{ color: GOLD }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5 italic" style={{ color: "#6B5E4C" }}>"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(11,29,53,0.07)" }}>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: NAVY, color: GOLD }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: NAVY }}>{t.name}</div>
                    <div className="text-xs" style={{ color: "#6B5E4C" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => navigate("testimonials")}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-colors hover:opacity-80"
              style={{ color: NAVY }}
            >
              Read More Reviews <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 text-center"
        style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #1a3a6b 100%)` }}
      >
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready to Find Your Perfect Property?
          </h2>
          <p className="text-white/65 mb-10 leading-relaxed">
            Speak to our expert property consultants today. Free site visits, transparent documentation, and personalised investment guidance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("contact")}
              className="px-8 py-4 rounded font-semibold text-sm transition-all hover:opacity-90"
              style={{ background: GOLD, color: NAVY }}
            >
              Book a Free Consultation
            </button>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 px-8 py-4 rounded font-semibold text-sm border transition-all hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.35)", color: "white" }}
            >
              <Phone size={16} /> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE: ABOUT
// ═══════════════════════════════════════════════════════════════════════════
function AboutPage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 px-4 sm:px-6 lg:px-8"
        style={{
          background: `linear-gradient(to right, rgba(11,29,53,0.92) 0%, rgba(11,29,53,0.7) 100%), url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&h=600&fit=crop&auto=format') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
            style={{ color: GOLD, background: "rgba(201,164,62,0.15)", border: "1px solid rgba(201,164,62,0.35)" }}
          >
            Our Story
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            About VT Group Real Estate
          </h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            A decade of trust, transparency, and transformative real estate experiences across Jaipur.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
                style={{ color: GOLD, background: "rgba(201,164,62,0.1)", border: "1px solid rgba(201,164,62,0.3)" }}
              >
                Who We Are
              </div>
              <h2
                className="text-3xl md:text-4xl font-bold mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}
              >
                Helping Families & Investors Discover Premium Properties
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#6B5E4C" }}>
                VT Group Real Estate helps families and investors discover premium residential and commercial opportunities across Jaipur. Founded with a vision to bring integrity to property transactions, we have grown into one of Jaipur's most respected names in real estate.
              </p>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#6B5E4C" }}>
                From affordable plots to luxury villas, the company focuses on transparency, trust, and long-term value creation. Our dedicated team of property consultants understand that buying a home or investing in land is one of life's most significant decisions — and we treat it with the seriousness it deserves.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: "#6B5E4C" }}>
                Every project we develop is strategically located across Jaipur's fastest-growing corridors — Ajmer Road, Tonk Road, Jagatpura, and beyond — ensuring that our clients' investments grow in value year over year.
              </p>
              <button
                onClick={() => { setPage("contact"); window.scrollTo(0, 0); }}
                className="flex items-center gap-2 px-8 py-4 rounded font-semibold text-sm transition-all hover:opacity-90"
                style={{ background: NAVY, color: "#fff" }}
              >
                Talk to Our Experts <ArrowRight size={15} />
              </button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=700&fit=crop&auto=format"
                alt="VT Group premium properties"
                className="w-full rounded object-cover"
                style={{ height: 500 }}
              />
              <div
                className="absolute -bottom-8 -right-8 p-7 rounded shadow-xl"
                style={{ background: GOLD, maxWidth: 200 }}
              >
                <div className="text-3xl font-bold mb-1" style={{ color: NAVY, fontFamily: "'Playfair Display', serif" }}>10+</div>
                <div className="text-xs font-semibold" style={{ color: NAVY }}>Years Building Dreams in Jaipur</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: NAVY }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: "500+", label: "Properties Sold", icon: Home },
              { num: "100+", label: "Acres Developed", icon: Trees },
              { num: "10+", label: "Years Experience", icon: Clock },
              { num: "95%", label: "Client Satisfaction", icon: Star },
            ].map(({ num, label, icon: Icon }) => (
              <div
                key={label}
                className="text-center p-8 rounded"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,164,62,0.2)" }}
              >
                <Icon size={28} style={{ color: GOLD }} className="mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>{num}</div>
                <div className="text-sm text-white/65">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Our Values" title="What We Stand For" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Trust & Transparency", desc: "Every transaction is conducted with complete openness. No hidden fees, no undisclosed conditions. We believe informed clients make the best decisions." },
              { icon: Award, title: "Quality Assurance", desc: "Each project undergoes rigorous quality checks. We partner with reputed contractors and use premium materials to ensure your investment holds its value." },
              { icon: TrendingUp, title: "Long-term Value", desc: "We select locations based on deep infrastructure research, ensuring your property appreciates over the long run. Growth is built into every project we develop." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white p-8 rounded" style={{ boxShadow: "0 2px 16px rgba(11,29,53,0.07)" }}>
                <div
                  className="w-14 h-14 rounded flex items-center justify-center mb-6"
                  style={{ background: "rgba(201,164,62,0.12)" }}
                >
                  <Icon size={26} style={{ color: GOLD }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B5E4C" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE: PROPERTIES
// ═══════════════════════════════════════════════════════════════════════════
function PropertiesPage({ setPage, setDetailId }: { setPage: (p: Page) => void; setDetailId: (id: number) => void }) {
  const [filter, setFilter] = useState("All");
  const types = ["All", "Residential Plots", "Premium Villas", "Residential Apartments", "Farmhouse Plots"];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <div>
      <section
        className="relative pt-40 pb-24 px-4 sm:px-6 lg:px-8"
        style={{
          background: `linear-gradient(to right, rgba(11,29,53,0.9) 0%, rgba(11,29,53,0.65) 100%), url('https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=1920&h=600&fit=crop&auto=format') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
            style={{ color: GOLD, background: "rgba(201,164,62,0.15)", border: "1px solid rgba(201,164,62,0.35)" }}
          >
            Our Portfolio
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Explore All Properties
          </h1>
          <p className="text-white/65 text-base max-w-xl mx-auto">
            Premium plots, villas, apartments, and farmhouses across Jaipur's prime growth corridors.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          {/* Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className="px-5 py-2.5 text-sm font-semibold rounded-full transition-all"
                style={{
                  background: filter === t ? NAVY : "#fff",
                  color: filter === t ? "#fff" : NAVY,
                  border: `1.5px solid ${filter === t ? NAVY : "rgba(11,29,53,0.15)"}`,
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <PropertyCard key={p.id} project={p} setPage={setPage} setDetailId={setDetailId} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">No properties found for this filter.</div>
          )}
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE: PROPERTY DETAIL
// ═══════════════════════════════════════════════════════════════════════════
function PropertyDetailPage({ project, setPage }: { project: typeof projects[0]; setPage: (p: Page) => void }) {
  const [activeImg, setActiveImg] = useState(0);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Our team will contact you shortly.");
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="pt-24 pb-4 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm" style={{ color: "#6B5E4C" }}>
            <button onClick={() => { setPage("home"); window.scrollTo(0, 0); }} className="hover:underline">Home</button>
            <ChevronRight size={14} />
            <button onClick={() => { setPage("properties"); window.scrollTo(0, 0); }} className="hover:underline">Properties</button>
            <ChevronRight size={14} />
            <span style={{ color: NAVY }} className="font-medium">{project.name}</span>
          </div>
        </div>
      </div>

      <section className="py-10 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left: Gallery + Details */}
            <div className="lg:col-span-2">
              {/* Gallery */}
              <div className="rounded overflow-hidden mb-3" style={{ height: 420 }}>
                <img
                  src={project.gallery[activeImg]}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-3 mb-8">
                {project.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className="rounded overflow-hidden flex-1 transition-all"
                    style={{ height: 80, border: activeImg === i ? `2px solid ${GOLD}` : "2px solid transparent" }}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Overview */}
              <div className="bg-white rounded p-8 mb-6" style={{ boxShadow: "0 2px 16px rgba(11,29,53,0.07)" }}>
                <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                  <div>
                    <div className="text-xs font-semibold mb-2" style={{ color: GOLD }}>{project.type}</div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}>{project.name}</h1>
                    <div className="flex items-center gap-1.5 text-sm" style={{ color: "#6B5E4C" }}>
                      <MapPin size={13} /> {project.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400 mb-1">Starting from</div>
                    <div className="text-3xl font-bold" style={{ color: NAVY, fontFamily: "'Playfair Display', serif" }}>{project.price}</div>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#6B5E4C" }}>{project.description}</p>
              </div>

              {/* Amenities */}
              <div className="bg-white rounded p-8 mb-6" style={{ boxShadow: "0 2px 16px rgba(11,29,53,0.07)" }}>
                <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}>Amenities & Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {project.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2.5 p-3 rounded" style={{ background: "#F8F5EF" }}>
                      <CheckCircle size={14} style={{ color: GOLD }} />
                      <span className="text-xs font-medium" style={{ color: NAVY }}>{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location Map Placeholder */}
              <div className="bg-white rounded p-8" style={{ boxShadow: "0 2px 16px rgba(11,29,53,0.07)" }}>
                <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}>Location</h2>
                <div
                  className="w-full rounded flex items-center justify-center"
                  style={{ height: 220, background: "#EDE8DF" }}
                >
                  <div className="text-center">
                    <MapPin size={32} style={{ color: GOLD }} className="mx-auto mb-2" />
                    <p className="text-sm font-medium" style={{ color: NAVY }}>{project.location}</p>
                    <p className="text-xs mt-1" style={{ color: "#6B5E4C" }}>Interactive map available on request</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-white rounded p-7" style={{ boxShadow: "0 4px 24px rgba(11,29,53,0.12)", border: `1px solid rgba(201,164,62,0.2)` }}>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}>Book a Site Visit</h3>
                <p className="text-xs mb-6" style={{ color: "#6B5E4C" }}>Our consultant will call you within 24 hours.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { key: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                    { key: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
                    { key: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: NAVY }}>{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={formData[key as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                        className="w-full text-sm px-4 py-3 rounded outline-none transition-all"
                        style={{
                          background: "#F8F5EF",
                          border: "1.5px solid rgba(11,29,53,0.1)",
                          color: NAVY,
                        }}
                        required
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: NAVY }}>Message</label>
                    <textarea
                      rows={3}
                      placeholder="Any specific requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-sm px-4 py-3 rounded outline-none resize-none"
                      style={{ background: "#F8F5EF", border: "1.5px solid rgba(11,29,53,0.1)", color: NAVY }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded font-semibold text-sm transition-all hover:opacity-90"
                    style={{ background: NAVY, color: "#fff" }}
                  >
                    Request Site Visit
                  </button>
                  <a
                    href={`https://wa.me/919876543210?text=Hello%2C%20I%20am%20interested%20in%20${encodeURIComponent(project.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90"
                    style={{ background: "#25D366", color: "#fff" }}
                  >
                    <MessageCircle size={17} /> WhatsApp Inquiry
                  </a>
                </form>
                <div className="mt-6 pt-5 border-t" style={{ borderColor: "rgba(11,29,53,0.08)" }}>
                  <p className="text-xs text-center mb-3" style={{ color: "#6B5E4C" }}>Or call us directly</p>
                  <a
                    href="tel:+919876543210"
                    className="flex items-center justify-center gap-2 font-bold text-sm"
                    style={{ color: NAVY }}
                  >
                    <Phone size={16} style={{ color: GOLD }} /> +91 98765 43210
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE: TESTIMONIALS
// ═══════════════════════════════════════════════════════════════════════════
function TestimonialsPage() {
  return (
    <div>
      <section
        className="relative pt-40 pb-24 px-4 sm:px-6 lg:px-8"
        style={{
          background: `linear-gradient(to right, rgba(11,29,53,0.92) 0%, rgba(11,29,53,0.7) 100%), url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&h=600&fit=crop&auto=format') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
            style={{ color: GOLD, background: "rgba(201,164,62,0.15)", border: "1px solid rgba(201,164,62,0.35)" }}
          >
            Client Stories
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our Clients Say
          </h1>
          <p className="text-white/65 text-base max-w-xl mx-auto">
            Genuine experiences from 500+ families and investors who chose VT Group.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white p-8 rounded flex flex-col"
                style={{ boxShadow: "0 2px 16px rgba(11,29,53,0.07)", border: "1px solid rgba(11,29,53,0.06)" }}
              >
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={15} fill={GOLD} style={{ color: GOLD }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed italic flex-1 mb-6" style={{ color: "#6B5E4C" }}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4 pt-5" style={{ borderTop: "1px solid rgba(11,29,53,0.07)" }}>
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: NAVY, color: GOLD }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: NAVY }}>{t.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: "#6B5E4C" }}>{t.role}</div>
                    <div className="flex items-center gap-1 text-xs mt-1" style={{ color: "#9E8F7E" }}>
                      <MapPin size={10} /> {t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: NAVY }}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-7xl font-bold mb-2" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>4.9</div>
          <div className="flex items-center justify-center gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={22} fill={GOLD} style={{ color: GOLD }} />
            ))}
          </div>
          <p className="text-white/60 text-sm">Based on 500+ verified client reviews</p>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE: BLOG
// ═══════════════════════════════════════════════════════════════════════════
function BlogPage() {
  return (
    <div>
      <section
        className="relative pt-40 pb-24 px-4 sm:px-6 lg:px-8"
        style={{
          background: `linear-gradient(to right, rgba(11,29,53,0.9) 0%, rgba(11,29,53,0.65) 100%), url('https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1920&h=600&fit=crop&auto=format') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
            style={{ color: GOLD, background: "rgba(201,164,62,0.15)", border: "1px solid rgba(201,164,62,0.35)" }}
          >
            Knowledge Hub
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Real Estate Insights & Guides
          </h1>
          <p className="text-white/65 text-base max-w-xl mx-auto">
            Expert articles to help you make smarter property decisions in Jaipur.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          {/* Featured Article */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 bg-white rounded overflow-hidden mb-12"
            style={{ boxShadow: "0 4px 24px rgba(11,29,53,0.1)" }}
          >
            <div className="relative overflow-hidden" style={{ minHeight: 320 }}>
              <img
                src={blogs[0].image}
                alt={blogs[0].title}
                className="w-full h-full object-cover absolute inset-0"
              />
            </div>
            <div className="p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: "rgba(201,164,62,0.12)", color: "#7A6230" }}
                >
                  {blogs[0].category}
                </span>
                <span className="text-xs text-gray-400">{blogs[0].readTime}</span>
              </div>
              <h2
                className="text-2xl md:text-3xl font-bold mb-4 leading-snug"
                style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}
              >
                {blogs[0].title}
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "#6B5E4C" }}>{blogs[0].excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "#9E8F7E" }}>{blogs[0].date}</span>
                <button
                  className="flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70"
                  style={{ color: NAVY }}
                >
                  Read More <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogs.slice(1).map((b) => (
              <div
                key={b.id}
                className="bg-white rounded overflow-hidden cursor-pointer group transition-all hover:-translate-y-1"
                style={{ boxShadow: "0 2px 12px rgba(11,29,53,0.07)", border: "1px solid rgba(11,29,53,0.06)" }}
              >
                <div className="overflow-hidden" style={{ height: 180 }}>
                  <img
                    src={b.image}
                    alt={b.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ background: "rgba(201,164,62,0.1)", color: "#7A6230" }}
                    >
                      {b.category}
                    </span>
                  </div>
                  <h3
                    className="text-base font-bold mb-2 leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}
                  >
                    {b.title}
                  </h3>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: "#6B5E4C" }}>{b.excerpt}</p>
                  <div className="flex items-center justify-between text-xs" style={{ color: "#9E8F7E" }}>
                    <span>{b.date}</span>
                    <span>{b.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE: CONTACT
// ═══════════════════════════════════════════════════════════════════════════
function ContactPage() {
  const [formData, setFormData] = useState({
    name: "", phone: "", interest: "", budget: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", phone: "", interest: "", budget: "", message: "" });
  };

  return (
    <div>
      <section
        className="relative pt-40 pb-24 px-4 sm:px-6 lg:px-8"
        style={{
          background: `linear-gradient(to right, rgba(11,29,53,0.9) 0%, rgba(11,29,53,0.65) 100%), url('https://images.unsplash.com/photo-1529408686214-b48b8532f72c?w=1920&h=600&fit=crop&auto=format') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
            style={{ color: GOLD, background: "rgba(201,164,62,0.15)", border: "1px solid rgba(201,164,62,0.35)" }}
          >
            Get In Touch
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Contact VT Group
          </h1>
          <p className="text-white/65 text-base max-w-xl mx-auto">
            Speak with our expert property consultants. We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "#F8F5EF" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2
                className="text-2xl font-bold mb-8"
                style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}
              >
                We're Here to Help
              </h2>
              <div className="space-y-6 mb-10">
                {[
                  { icon: MapPin, label: "Office Address", value: "VT Group Real Estate\nJaipur, Rajasthan, India" },
                  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                  { icon: Mail, label: "Email", value: "info@vtgrouprealestate.com" },
                  { icon: Clock, label: "Working Hours", value: "Mon–Sat: 9:00 AM – 7:00 PM\nSun: 10:00 AM – 4:00 PM" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(201,164,62,0.12)" }}
                    >
                      <Icon size={18} style={{ color: GOLD }} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold mb-1 uppercase tracking-wider" style={{ color: GOLD }}>{label}</div>
                      <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: NAVY }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center gap-3 px-5 py-3.5 rounded font-semibold text-sm text-white transition-all hover:opacity-90"
                  style={{ background: "#25D366" }}
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
                <a
                  href="tel:+919876543210"
                  className="w-full flex items-center gap-3 px-5 py-3.5 rounded font-semibold text-sm text-white transition-all hover:opacity-90"
                  style={{ background: NAVY }}
                >
                  <Phone size={18} /> Call Now
                </a>
              </div>
            </div>

            {/* Lead Form */}
            <div
              className="lg:col-span-2 bg-white rounded p-10"
              style={{ boxShadow: "0 4px 24px rgba(11,29,53,0.1)" }}
            >
              <h2
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: "'Playfair Display', serif", color: NAVY }}
              >
                Send Us a Message
              </h2>
              <p className="text-sm mb-8" style={{ color: "#6B5E4C" }}>
                Fill in your details and we'll get back to you within 24 hours with personalised property recommendations.
              </p>

              {submitted && (
                <div
                  className="flex items-center gap-3 px-5 py-4 rounded mb-6"
                  style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}
                >
                  <CheckCircle size={18} style={{ color: "#16a34a" }} />
                  <p className="text-sm font-semibold" style={{ color: "#15803d" }}>
                    Thank you! We'll contact you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { key: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
                    { key: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: NAVY }}>{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={formData[key as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                        required
                        className="w-full text-sm px-4 py-3.5 rounded outline-none"
                        style={{ background: "#F8F5EF", border: "1.5px solid rgba(11,29,53,0.1)", color: NAVY }}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: NAVY }}>Property Interest</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      required
                      className="w-full text-sm px-4 py-3.5 rounded outline-none"
                      style={{ background: "#F8F5EF", border: "1.5px solid rgba(11,29,53,0.1)", color: formData.interest ? NAVY : "#9E8F7E" }}
                    >
                      <option value="">Select property type</option>
                      <option>Residential Plots</option>
                      <option>Premium Villas</option>
                      <option>Residential Apartments</option>
                      <option>Farmhouse Plots</option>
                      <option>Commercial Property</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: NAVY }}>Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      required
                      className="w-full text-sm px-4 py-3.5 rounded outline-none"
                      style={{ background: "#F8F5EF", border: "1.5px solid rgba(11,29,53,0.1)", color: formData.budget ? NAVY : "#9E8F7E" }}
                    >
                      <option value="">Select your budget</option>
                      <option>Under ₹15 Lakhs</option>
                      <option>₹15 – 30 Lakhs</option>
                      <option>₹30 – 50 Lakhs</option>
                      <option>₹50 – 80 Lakhs</option>
                      <option>₹80 Lakhs – 1 Crore</option>
                      <option>Above ₹1 Crore</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: NAVY }}>Message</label>
                  <textarea
                    rows={4}
                    placeholder="Share any specific requirements, preferred locations, or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full text-sm px-4 py-3.5 rounded outline-none resize-none"
                    style={{ background: "#F8F5EF", border: "1.5px solid rgba(11,29,53,0.1)", color: NAVY }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded font-bold text-sm tracking-wide transition-all hover:opacity-90"
                  style={{ background: NAVY, color: "#fff" }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [detailId, setDetailId] = useState<number>(1);

  const setPage = (p: Page) => setCurrentPage(p);
  const project = projects.find((pr) => pr.id === detailId) ?? projects[0];

  return (
    <div
      style={{ fontFamily: "'Inter', sans-serif", background: "#fff", minHeight: "100vh" }}
    >
      <Navbar currentPage={currentPage} setPage={setPage} />

      {currentPage === "home" && <HomePage setPage={setPage} setDetailId={setDetailId} />}
      {currentPage === "about" && <AboutPage setPage={setPage} />}
      {currentPage === "properties" && <PropertiesPage setPage={setPage} setDetailId={setDetailId} />}
      {currentPage === "property-detail" && <PropertyDetailPage project={project} setPage={setPage} />}
      {currentPage === "testimonials" && <TestimonialsPage />}
      {currentPage === "blog" && <BlogPage />}
      {currentPage === "contact" && <ContactPage />}

      <Footer setPage={setPage} />
      <StickyButtons setPage={setPage} />
    </div>
  );
}
