import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import aviraBillingImage from "../../assets/images/Portfolio/avira-billing.png";
import aviraEcommerceImage from "../../assets/images/Portfolio/avira-ecommerce.png";
import indiaPlAppImage from "../../assets/images/Portfolio/indiapl-app.png";
import protalentishImage from "../../assets/images/Portfolio/protalentish.png";
import ratanJewellersImage from "../../assets/images/Portfolio/RatanJewellery.png";
import weInternImage from "../../assets/images/Portfolio/weintern.png";

const categories = ["All", "Web", "Mobile", "SaaS", "AI", "Custom"];

const projects = [
  {
    id: "weintern",
    category: "Web",
    image: weInternImage,
    imageAspectRatio: 1600 / 692,
    imageAlt: "WeIntern EdTech platform website.",
    caption: "Learning · Internships · Projects",
    title: "WeIntern – EdTech Platform",
    desc: "Students build practical skills through learning, internships, and live projects, gaining hands-on experience to prepare for their future careers and build confidence for opportunities in tech.",
    href: "https://we-intern.in/",
    external: true,
    linkLabel: "Visit live site",
  },
  {
    id: "ratan-jewellers",
    category: "Web",
    image: ratanJewellersImage,
    imageAspectRatio: 1897 / 926,
    imageAlt:
      "Ratan Jewellers – Premium jewellery collections showcased on an elegant e-commerce website.",
    caption: "Jewellery · Online Store",
    title: "Ratan Jewellers – Jewellery E-Commerce Website",
    desc: "An elegant jewellery e-commerce website showcasing exclusive collections with a premium design, intuitive navigation, and a seamless shopping experience.",
    href: "https://ratanjeweller.in/",
    external: true,
    linkLabel: "Visit live site",
  },
  {
    id: "mobile",
    category: "Mobile",
    image: indiaPlAppImage,
    imageAspectRatio: 1672 / 941,
    imageAlt: "IndiaPL mobile application displayed on a smartphone",
    caption: "Home services | jobs | bookings",
    title: "IndiaPL - Home Service & Jobs",
    desc: "A smarter way to manage everyday needs. Discover trusted home services, book skilled professionals, and explore job opportunities—all in one convenient platform.",
    href: "https://play.google.com/store/apps/details?id=com.protalentishindia.customer",
    external: true,
    linkLabel: "Get it on Google Play",
  },
  {
    id: "saas",
    category: "SaaS",
    image: aviraBillingImage,
    imageAspectRatio: 1892 / 912,
    imageAlt: "Avira jewellery billing and inventory software",
    caption: "Avira | GST billing & payments",
    title: "Avira – Smart Scanning, Faster Billing.",
    desc: "Create GST invoices, manage payments, and track your business finances—all in one place.",
    href: "https://jwellery-dashboard-pos.vercel.app/login",
    external: true,
    linkLabel: "Open Avira Billing",
  },
  {
    id: "avira-ecommerce",
    category: "Web",
    image: aviraEcommerceImage,
    imageAspectRatio: 1880 / 927,
    imageAlt: "Avira jewellery e-commerce storefront",
    caption: "Avira | Jewellery e-commerce",
    title: "Avira - Online Jewellery Store",
    desc: "A premium online storefront for exploring Avira's jewellery collections and shopping its latest designs.",
    href: "https://avira-jewellers-store.vercel.app/",
    external: true,
    linkLabel: "Visit live site",
  },
  {
    id: "custom",
    category: "Custom",
    image: protalentishImage,
    imageAspectRatio: 1900 / 916,
    imageAlt: "IndiaPL admin panel for managing customers, bookings, and service professionals",
    caption: "IndiaPL | Custom admin panel",
    title: "IndiaPL - Service Management Admin Panel",
    desc: "Manage customers, bookings, and service professionals from one centralized admin dashboard.",
    href: "https://protalentishindia.com/",
    external: true,
    linkLabel: "Visit live site",
  },
];

export default function PortfolioSection() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (p) => p.category.toLowerCase() === filter.toLowerCase(),
        );

  return (
    <section className="relative py-10 md:py-20 lg:py-5 overflow-hidden bg-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:52px_52px]" />
        <div className="absolute top-[-120px] left-[-100px] w-[320px] h-[320px] rounded-full bg-[#0E8F6F]/10 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-100px] w-[320px] h-[320px] rounded-full bg-[#0f172a]/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-12 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 backdrop-blur-xl border border-[#e7eaee] shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-3 h-3 rounded-full bg-[#0E8F6F]/30 animate-ping" />
                  <div className="relative w-2.5 h-2.5 rounded-full bg-[#0E8F6F]" />
                </div>
                <span className="text-[8px] sm:text-[11px]  tracking-[0.22em] uppercase font-semibold text-[#0E8F6F]">
                  OUR PORTFOLIO
                </span>
              </div>
            </div>
            <h2 className="px-2 text-[17px] sm:text-[28px] md:text-[32px] lg:text-[38px] xl:text-[45px] font-bold leading-[1.1] tracking-tight text-[#0f172a] max-w-[700px]">
              Real Projects &nbsp;
              <span className="text-[#0f172a]/45">Measurable Impact.</span>
            </h2>

            <p className="mt-4 px-2 text-[14px] sm:text-[15px] md:text-[16px] text-[#0f172a]/60 max-w-xl leading-relaxed">
              Enterprise-grade products, SaaS platforms and AI systems crafted
              for performance, scalability and real business growth.
            </p>
          </div>

          <div className="relative overflow-hidden w-full sm:max-w-[380px] lg:w-[330px] rounded-[26px] bg-[#041b17] border border-white/5 shadow-[0_20px_60px_rgba(15,23,42,0.15)] p-5 md:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,143,111,0.20),transparent_45%)]" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0E8F6F]/15 border border-[#0E8F6F]/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#4ade80]" />
                </div>
                <div>
                  <div className="text-[#4ade80] text-xs uppercase tracking-[0.2em] font-semibold mb-1">
                    Enterprise Delivery
                  </div>
                  <div className="text-white font-semibold text-sm sm:text-base">
                    Production Ready Systems
                  </div>
                </div>
              </div>

              <p className="text-white/65 text-sm leading-relaxed">
                We build modern digital experiences engineered for growth,
                performance and long-term scalability.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8 md:mb-10">
          {/* Desktop & Tablet */}
          <div className="hidden md:flex justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`
          px-5 py-2.5
          rounded-xl
          text-sm font-medium
          border
          transition-all duration-300
          ${
            filter === cat
              ? "bg-[#041b17] text-white border-[#041b17] shadow-[0_8px_25px_rgba(4,27,23,0.15)]"
              : "bg-white border-[#e7eaee] text-[#0f172a]/65 hover:border-[#0E8F6F]/20 hover:text-[#0f172a]"
          }
        `}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col items-center gap-3">
            <div className="flex gap-3">
              {categories.slice(0, 3).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`
            min-w-[90px]
            px-4 py-2.5
            rounded-xl
            text-sm font-medium
            border
            transition-all duration-300
            ${
              filter === cat
                ? "bg-[#041b17] text-white border-[#041b17]"
                : "bg-white border-[#e7eaee] text-[#0f172a]/65"
            }
          `}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              {categories.slice(3).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`
            min-w-[90px]
            px-4 py-2.5
            rounded-xl
            text-sm font-medium
            border
            transition-all duration-300
            ${
              filter === cat
                ? "bg-[#041b17] text-white border-[#041b17]"
                : "bg-white border-[#e7eaee] text-[#0f172a]/65"
            }
          `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative grid h-full grid-cols-1 overflow-hidden rounded-[24px] border border-[#d8e2e8] bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.035),0_10px_28px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-1 hover:border-[#c6d7dc] hover:shadow-[0_0_0_1px_rgba(15,23,42,0.04),0_18px_38px_rgba(15,23,42,0.12)]"
            >
              <div
                className="relative w-full overflow-hidden bg-[#e8f2ef] xl:max-h-[185px]"
                style={{ aspectRatio: project.imageAspectRatio }}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`block h-full w-full ${project.id === "mobile" ? "object-cover" : "object-contain"} transition duration-500 group-hover:brightness-105`}
                />
              </div>

              <div className="flex min-w-0 flex-col bg-[linear-gradient(145deg,#ffffff_0%,#fbfefc_55%,#f1faf6_100%)] p-3 sm:p-4 xl:p-3">
                <p className="line-clamp-3 text-[8px] font-semibold uppercase leading-relaxed tracking-[0.1em] text-[#0E8F6F] sm:text-[9px]">
                  {project.caption}
                </p>
                <h3 className="mt-2 text-[13px] font-bold leading-snug tracking-tight text-[#0f172a] sm:text-sm line-clamp-3">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-[10px] leading-relaxed text-[#0f172a]/65 line-clamp-4 sm:text-[11px]">
                  {project.desc}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#0f172a]/[0.07] pt-2">
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#0E8F6F]/15 bg-[#0E8F6F]/[0.05] px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-[#0E8F6F] sm:text-[9px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E8F6F]" />
                    {project.category}
                  </span>
                  {project.external ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.linkLabel}: ${project.title}`}
                      className="group/link inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#041b17] px-3 py-2 text-[10px] font-semibold text-white transition-all duration-300 hover:bg-[#0E8F6F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8F6F] sm:text-[11px]"
                    >
                      {project.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link
                      to={project.href}
                      aria-label={`${project.linkLabel}: ${project.title}`}
                      className="group/link inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#041b17] px-3 py-2 text-[10px] font-semibold text-white transition-all duration-300 hover:bg-[#0E8F6F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8F6F] sm:text-[11px]"
                    >
                      {project.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
