import { ArrowRight, Target, Zap, Heart, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

import founderImage1 from "../../assets/images/Founder_WeIntern.jpg";
import CoFounder from "../../assets/images/Co-founder & Hr Wenexa.jpg";
import Ayush from "../../assets/images/Ayush.png";
import Priyanka from "../../assets/images/Priyanka_Wenexa.jpeg";
import Uttam from "../../assets/images/Uttam_Wenexa.jpeg";
import Atasi from "../../assets/images/Atasi_Wenexa.jpeg";
import Amiya from "../../assets/images/Amiya_Wenexa.jpeg";
import Gaurav from "../../assets/images/Gaurav_Wenexa.png"

const values = [
  {
    icon: Target,
    title: "Quality Without Compromise",
    desc: "Every deliverable meets enterprise-grade standards with precision and reliability.",
  },
  {
    icon: Zap,
    title: "Client-First Delivery",
    desc: "Transparent execution, fast iterations, and proactive communication.",
  },
  {
    icon: Heart,
    title: "Innovation by Default",
    desc: "AI-first thinking integrated into every modern digital solution.",
  },
  {
    icon: Globe,
    title: "Built in India, Ready for the World",
    desc: "Global quality systems engineered with startup agility.",
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Global Clients" },
  { value: "5+", label: "Products Built" },
  { value: "3+", label: "Countries Served" },
];
const mobileTeam = [
  {
    name: "Ayush Patel",
    role: "Lead Developer",
    image: Ayush,
  },
  {
    name: "Priyanka Sahu",
    role: "Data Scientist",
    image: Priyanka,
  },
  {
    name: "Uttam Kumar",
    role: "Technology Head",
    image: Uttam,
  },
  {
    name: "Amiya Samal",
    role: "Backend Developer",
    image:
      Amiya
  },
  {
    name: "Atasi Pradhan",
    role: "AI Developer",
    image:
      Atasi
  },
  {
    name: "Gaurav Kumar",
    role: "Backend Developer",
    image:
      Gaurav
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 18,
    },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function AboutPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

const nextSlide = () => {
  setCurrentSlide((prev) => (prev + 1) % mobileTeam.length);
};

const prevSlide = () => {
  setCurrentSlide((prev) =>
    prev === 0 ? mobileTeam.length - 1 : prev - 1
  );
};

useEffect(() => {
  const timer = setInterval(() => {
    nextSlide();
  }, 3500);

  return () => clearInterval(timer);
}, []);
  return (
    <div className="relative overflow-hidden bg-white pt-20 md:pt-28 pb-16 md:pb-24">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,143,111,0.08),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.04),transparent_40%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10"
        style={{ marginTop: "10px" }}
      >

{/* ========================= ABOUT SECTION ========================= */}
<div className="space-y-10 md:space-y-10 lg:space-y-10 mb-20 md:mb-24 lg:mb-16 px-4">

  {/* ================= SECTION 1 ================= */}
  <motion.section
    variants={fadeUp}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
  >
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center max-w-6xl mx-auto">

      {/* Content */}
    {/* Content */}
<div className="w-full max-w-xl mx-auto lg:mx-0 text-left">

  <span className="inline-block mb-2 text-[10px] uppercase tracking-[0.22em] font-semibold text-[#0E8F6F]">
    Our Journey
  </span>

  <h2
    className="
      text-[1.45rem]
      sm:text-[1.7rem]
      md:text-[1.95rem]
      lg:text-[2.15rem]
      xl:text-[2.3rem]
      font-bold
      leading-tight
      tracking-[-0.03em]
      text-[#0f172a]
      lg:whitespace-nowrap
    "
  >
    Discover our journey and what drives us
  </h2>
<p
  className="
    mt-4
    w-full
    max-w-[560px]
    text-left
    text-[13px]
    sm:text-[14px]
    leading-6
    text-[#475569]
  "
>
 Wenexa Tech was founded with a vision to redefine how businesses embrace technology. By combining human creativity with the power of AI and automation, we build solutions that don't just meet today's needs—they prepare organizations for tomorrow's opportunities.
</p>
 <Link
  to="/contact"
  className="
    hidden
    md:inline-flex
    group
    relative
    items-center
    justify-center
    gap-2
    mt-7
    overflow-hidden
    rounded-full
    bg-[#0f172a]
    px-8
    py-3.5
    text-[14px]
    font-semibold
    text-white
    shadow-[0_12px_30px_rgba(15,23,42,0.22)]
    transition-all
    duration-300
    hover:-translate-y-1
    hover:shadow-[0_18px_40px_rgba(15,23,42,0.28)]
  "
>
  {/* Shine Effect */}
  <span
    className="
      absolute
      inset-0
      -translate-x-[150%]
      skew-x-[-25deg]
      bg-gradient-to-r
      from-transparent
      via-white/40
      to-transparent
      transition-transform
      duration-1000
      group-hover:translate-x-[180%]
    "
  />

  <span className="relative z-10">Get Started</span>

  <ArrowRight
    size={18}
    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
  />
</Link>

</div>

      {/* Image */}
      <div className="flex justify-center lg:justify-end">
        <div className="relative group w-full max-w-[240px] sm:max-w-[270px] md:max-w-[300px] lg:max-w-[330px]">

          <img
            src={founderImage1}
            alt="Ashwin Gurao"
            className="
              w-full
              h-[280px]
              sm:h-[320px]
              md:h-[350px]
              lg:h-[390px]
              rounded-[22px]
              object-cover
              shadow-[0_18px_40px_rgba(15,23,42,0.12)]
            "
          />

          <div
            className="
              absolute
              inset-0
              rounded-[22px]
              bg-gradient-to-t
              from-black/80
              via-black/30
              to-transparent
              flex
              items-end
              p-4
              opacity-100
              lg:opacity-0
              lg:group-hover:opacity-100
              transition-all
              duration-500
            "
          >
            <div className="translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-all duration-500">
              <h3 className="text-white text-base font-semibold">
                Ashwin Gurao
              </h3>

              <p className="text-white/80 text-xs mt-1">
                Founder & CEO
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  </motion.section>

  {/* ================= SECTION 2 ================= */}
<motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>
  <div className="grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-8 lg:gap-8 items-center max-w-6xl mx-auto">

    {/* Image */}
    <div className="order-2 lg:order-1 flex justify-center lg:justify-start">

      <div className="relative group w-full max-w-[240px] sm:max-w-[270px] md:max-w-[300px] lg:max-w-[330px]">

        <img
          src={CoFounder}
          alt="Namita Gope"
          className="
            w-full
            h-[280px]
            sm:h-[320px]
            md:h-[350px]
            lg:h-[390px]
            rounded-[22px]
            object-cover
            shadow-[0_18px_40px_rgba(15,23,42,0.12)]
          "
        />

        <div
          className="
            absolute
            inset-0
            rounded-[22px]
            bg-gradient-to-t
            from-black/80
            via-black/30
            to-transparent
            flex
            items-end
            p-4
            opacity-100
            lg:opacity-0
            lg:group-hover:opacity-100
            transition-all
            duration-500
          "
        >
          <div className="translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-all duration-500">
            <h3 className="text-white text-base font-semibold">
              Namita Gope
            </h3>

            <p className="text-white/80 text-xs mt-1">
              Co-Founder & HR
            </p>
          </div>
        </div>

      </div>

    </div>

    {/* Content */}
    <div className="order-1 lg:order-2 w-full max-w-xl text-left">

      <span className="inline-block mb-2 text-[10px] uppercase tracking-[0.22em] font-semibold text-[#0E8F6F]">
        Our Expertise
      </span>

      <h2
        className="
          text-[1.45rem]
          sm:text-[1.7rem]
          md:text-[1.95rem]
          lg:text-[2.15rem]
          xl:text-[2.3rem]
          font-bold
          leading-tight
          tracking-[-0.03em]
          text-[#0f172a]
          lg:whitespace-nowrap
        "
      >
        Explore the purpose behind our journey
      </h2>

      <p
        className="
          mt-4
          max-w-[560px]
          text-left
          text-[13px]
          sm:text-[14px]
          leading-6
          text-[#475569]
        "
      >
        We started Wenexa Tech with one belief: technology should empower people, simplify complexity, and help businesses unlock opportunities that create lasting impact.
      </p>

    </div>

  </div>
</motion.section>

{/* Mobile Only CTA */}
<div className="flex justify-center lg:hidden mt-8">
  <Link
    to="/contact"
    className="
      group
      relative
      inline-flex
      items-center
      justify-center
      gap-2
      overflow-hidden
      rounded-full
      bg-[#0f172a]
      px-12
      py-4
      min-w-[240px]
      text-[15px]
      font-semibold
      text-white
      shadow-[0_12px_30px_rgba(15,23,42,0.22)]
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_18px_40px_rgba(15,23,42,0.28)]
    "
  >
    {/* Shine Effect */}
    <span
      className="
        absolute
        inset-0
        -translate-x-[150%]
        skew-x-[-25deg]
        bg-gradient-to-r
        from-transparent
        via-white/40
        to-transparent
        transition-transform
        duration-1000
        group-hover:translate-x-[180%]
      "
    />

    <span className="relative z-10">Get Started</span>

    <ArrowRight
      size={18}
      className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
    />
  </Link>
</div>


</div>
        {/* ORIGIN SECTION */}
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="
    relative overflow-hidden
    rounded-[32px] md:rounded-[40px]
    bg-[#0f172a]

    p-6 sm:p-8 lg:p-12 xl:p-16
    mb-16 md:mb-28
    shadow-[0_30px_120px_rgba(15,23,42,0.16)]
  "
>
  {/* Background Glow */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-[#0E8F6F]/10 blur-3xl rounded-full" />
    <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-white/5 blur-3xl rounded-full" />
  </div>

  <div className="relative z-10 grid lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-16 items-center">
    {/* Left Content */}
    <div>
      <div
        className="
          inline-flex items-center
          rounded-full
          border border-[#34d399]/20
          bg-[#34d399]/10
          px-3 py-1
          text-[11px]
          font-semibold
          uppercase
          tracking-[0.03em]
          text-[#34d399]
          mb-6
        "
      >
        Our Origin
      </div>

      <h2
  className="
    text-[1.2rem]
    sm:text-[1.5rem]
    md:text-[2rem]
    lg:text-[2.2rem]
    xl:text-[2.5rem]
    font-bold
    text-white
    leading-[1.1]
    tracking-[-0.03em]
    mb-5
  "
>
  Built by WeIntern.
  <br />
  <span className="text-white/55">
    Engineered for Growth.
  </span>
</h2>

      <p className="text-white/75 text-[15px] sm:text-base leading-relaxed mb-4 max-w-2xl">
        Wenexa Tech emerged from the WeIntern ecosystem with one
        clear mission — helping businesses scale through powerful
        digital products, automation systems, and modern technology
        solutions.
      </p>

      <p className="text-white/55 text-[15px] sm:text-base leading-relaxed max-w-2xl">
        We combine startup agility with enterprise-grade execution,
        creating platforms that perform today while remaining ready
        for tomorrow's growth opportunities.
      </p>
    </div>

    {/* Right Metrics */}
    <div className="grid grid-cols-2 gap-6 lg:gap-8">
      <div>
        <h3 className="text-2xl font-bold text-white">50+</h3>
        <p className="text-sm text-white/55 mt-1">
          Projects Delivered
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-white">100%</h3>
        <p className="text-sm text-white/55 mt-1">
          Client Focused
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-white">AI</h3>
        <p className="text-sm text-white/55 mt-1">
          Automation Ready
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-white">24/7</h3>
        <p className="text-sm text-white/55 mt-1">
          Support & Growth
        </p>
      </div>
    </div>
  </div>
</motion.div>

        {/* VALUES */}
        <div className="mb-10 ">
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="
    text-left 
    px-2
    max-w-3xl
  
    mb-10 md:mb-14
  "
>
  <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs tracking-[0.22em] text-[#0E8F6F] uppercase mb-5 md:mb-6 font-semibold">
    Core Values
  </div>

  <h2
    className="
      text-[1.75rem]
      sm:text-[2rem]
      md:text-[2rem]
      lg:text-[2.5rem]
      xl:text-[3rem]
      font-bold
      text-[#0f172a]
      leading-[1.1]
      tracking-[-0.03em]
      mb-5
      px-0
    "
  >
    Principles That
    <br className="block sm:hidden" />
    <span className="text-[#0f172a]/45">
      {" "}Drive Everything
    </span>
  </h2>

  <p
    className="
      text-[#0f172a]/60
      text-[15px]
      sm:text-lg
      leading-relaxed
      px-0
    "
  >
    The systems, standards, and mindset that shape every solution we
    build.
  </p>
</motion.div>

<motion.div
  variants={stagger}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="grid md:grid-cols-2 gap-4"
>
  {values.map(({ icon: Icon, title, desc }) => (
    <motion.div
      key={title}
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="
        relative overflow-hidden
        rounded-[22px]
        border border-[#e5e7eb]
        bg-white
        p-4 sm:p-5
        shadow-[0_10px_30px_rgba(15,23,42,0.04)]
        transition-all duration-500
        hover:shadow-[0_18px_50px_rgba(15,23,42,0.08)]
        hover:border-[#0E8F6F]/15
        group
      "
    >
    

      {/* Hover Glow */}
      <div className="absolute inset-0 bg-[#0E8F6F]/[0.015] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {/* Icon + Title */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className="
              w-10 h-10
              rounded-xl
              bg-[#0E8F6F]/10
              flex items-center justify-center
              shrink-0
            "
          >
            <Icon className="w-5 h-5 text-[#0E8F6F]" />
          </div>

          <h3
            className="
              text-[#0f172a]
              text-[17px]
              sm:text-[18px]
              font-semibold
              leading-tight
            "
          >
            {title}
          </h3>
        </div>

        {/* Description */}
        <p
          className="
            text-[#0f172a]/60
            text-[13px]
            sm:text-[14px]
            leading-relaxed
          "
        >
          {desc}
        </p>
      </div>
    </motion.div>
  ))}
</motion.div>
        </div>

<section className="py-10 sm:py-10 lg:py-10">
  <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

    <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 xl:gap-24 items-center">

      
     {/* Left Content */}
<div className="max-w-lg">

  {/* Badge */}
  <span className="inline-flex items-center rounded-full bg-[#0E8F6F]/10 px-3 py-1 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0E8F6F]">
    Our Team
  </span>

  {/* Heading */}
  <h2 className="
    mt-5
    text-left
    text-[1.7rem]
    sm:text-[2rem]
    md:text-[2.6rem]
    lg:text-[2.5rem]
    font-bold
    text-[#0f172a]
    leading-[1.08]
    tracking-[-0.03em]
  ">
    Meet the
 
    People Behind
    <span className="text-[#0E8F6F]"> Wenexa</span>
  </h2>

  {/* Description */}
  <p className="
    mt-5
    max-w-md
    text-left
    text-[13px]
    sm:text-[14px]
    lg:text-[15px]
    leading-7
    text-slate-600
  ">
    Behind every successful product is a passionate team focused on
    innovation, collaboration, and building digital solutions that help
    businesses scale with confidence.
  </p>

  {/* Stats */}
  <div className="mt-8 grid grid-cols-3 gap-5">

    <div>
      <h3 className="text-[1.5rem] lg:text-[2rem] font-bold text-[#0f172a]">
        15+
      </h3>
      <p className="mt-1 text-[11px] lg:text-xs text-slate-500">
        Team Members
      </p>
    </div>

    <div>
      <h3 className="text-[1.5rem] lg:text-[2rem] font-bold text-[#0f172a]">
        50+
      </h3>
      <p className="mt-1 text-[11px] lg:text-xs text-slate-500">
        Projects Delivered
      </p>
    </div>

    <div>
      <h3 className="text-[1.5rem] lg:text-[2rem] font-bold text-[#0f172a]">
        98%
      </h3>
      <p className="mt-1 text-[11px] lg:text-xs text-slate-500">
        Client Satisfaction
      </p>
    </div>

  </div>

</div>


{/* Premium Mobile Team Card */}
<div className="lg:hidden mt-0 flex justify-center">

  <div
    className="
      relative
      w-full
      max-w-[320px]
      h-[430px]
      overflow-hidden
      rounded-[34px]
      shadow-[0_30px_70px_rgba(15,23,42,0.18)]
      bg-[#0f172a]
      group
    "
  >

    {/* Image */}
    <img
      src={mobileTeam[currentSlide].image}
      alt={mobileTeam[currentSlide].name}
      className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        transition-all
        duration-700
        group-hover:scale-[1.04]
      "
    />

    {/* Gradient */}
    <div
      className="
        absolute
        inset-0
        bg-gradient-to-t
        from-[#020617]
        via-[#020617]/25
        to-transparent
      "
    />

    {/* Decorative Glow */}
    <div
      className="
        absolute
        -bottom-20
        left-1/2
        -translate-x-1/2
        w-60
        h-60
        rounded-full
        bg-[#0E8F6F]/20
        blur-[80px]
      "
    />

    {/* Left Arrow */}
    <button
      onClick={prevSlide}
      className="
        absolute
        left-4
        top-1/2
        -translate-y-1/2
        w-10
        h-10
        rounded-full
        border
        border-white/15
        bg-white/10
        backdrop-blur-xl
        flex
        items-center
        justify-center
        text-white
        active:scale-95
        transition
      "
    >
      <ChevronLeft size={18} />
    </button>

    {/* Right Arrow */}
    <button
      onClick={nextSlide}
      className="
        absolute
        right-4
        top-1/2
        -translate-y-1/2
        w-10
        h-10
        rounded-full
        border
        border-white/15
        bg-white/10
        backdrop-blur-xl
        flex
        items-center
        justify-center
        text-white
        active:scale-95
        transition
      "
    >
      <ChevronRight size={18} />
    </button>

    {/* Bottom Content */}
    <div className="absolute bottom-8 left-6 right-6">

      

      <h3
        className="
          mt-4
          text-[22px]
          font-bold
          text-white
          leading-none
        "
      >
        {mobileTeam[currentSlide].name}
      </h3>

      <p
        className="
          mt-1
          text-[12px]
          text-white/70
        "
      >
        {mobileTeam[currentSlide].role}
      </p>

    </div>

    {/* Floating Indicators */}
    <div
      className="
        absolute
        bottom-5
        left-1/2
        -translate-x-1/2
        flex
        gap-2
      "
    >
      {mobileTeam.map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentSlide(index)}
          className={`
            transition-all
            duration-500
            rounded-full

            ${
              currentSlide === index
                ? "w-8 h-2 bg-[#0E8F6F]"
                : "w-2 h-2 bg-white/40"
            }
          `}
        />
      ))}
    </div>

  </div>

</div>

      {/* Right Image Collage */}
      <div className="hidden lg:flex justify-center lg:justify-end">

  <div className="grid grid-cols-3 gap-6 max-w-[720px]">

    {/* Left Top */}
    <div className="flex justify-end items-end">
      <div className="group relative w-40 h-56 rounded-[60px] overflow-hidden shadow-xl cursor-pointer">
        <img
          src={Ayush}
          alt="Ayush Patel"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 translate-y-full group-hover:translate-y-0 transition-all duration-500">
          <h4 className="text-white text-sm font-semibold">Ayush Patel</h4>
          <p className="text-white/80 text-xs">Lead Developer</p>
        </div>
      </div>
    </div>

    {/* Top Center */}
    <div className="flex justify-center">
      <div className="group relative w-40 h-40 rounded-full overflow-hidden shadow-xl cursor-pointer">
        <img
          src={Atasi}
          alt="Atasi Pradhan"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-all duration-500">
          <h4 className="text-white text-sm bottom-2 font-semibold">Atasi Pradhan</h4>
          <p className="text-white/80 bottom-2 text-xs">AI Developer</p>
        </div>
      </div>
    </div>

    {/* Right Top */}
    <div className="flex justify-start items-end">
      <div className="group relative w-40 h-56 rounded-[60px] overflow-hidden shadow-xl cursor-pointer">
        <img
          src={Priyanka}
          alt="Priyanka Sahu"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 translate-y-full group-hover:translate-y-0 transition-all duration-500">
          <h4 className="text-white text-sm font-semibold">Priyanka Sahu</h4>
          <p className="text-white/80 text-xs">Data Scientist</p>
        </div>
      </div>
    </div>

    {/* Bottom Left */}
     <div className="flex justify-end">
      <div className="group relative w-40 h-32 rounded-[50px] overflow-hidden shadow-xl cursor-pointer">
        <img
          src={Amiya}
          alt="Amiya Samal"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-all duration-500">
          <h4 className="text-white text-sm font-semibold">Amiya Samal</h4>
          <p className="text-white/80 text-xs">Backend Developer</p>
        </div>
      </div>
    </div>
    

    {/* Center */}
    <div className="-mt-16 flex justify-center z-10">
      <div className="group relative w-48 h-72 rounded-[70px] overflow-hidden border-[6px] border-white shadow-2xl cursor-pointer">
        <img
          src={Uttam}
          alt="Uttam Kumar"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-all duration-500">
          <h4 className="text-white text-base font-semibold">Uttam Kumar</h4>
          <p className="text-white/80 text-sm">Tech Head</p>
        </div>
      </div>
    </div>

    {/* Bottom Right */}
    <div className="flex justify-start">
      <div className="group relative w-40 h-32 rounded-[50px] overflow-hidden shadow-xl cursor-pointer">
        <img
          src={Gaurav}
          alt="Gaurav Kumar"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-all duration-500">
          <h4 className="text-white text-sm font-semibold">Gaurav Kumar</h4>
          <p className="text-white/80 text-xs">Backend Developer</p>
        </div>
      </div>
    </div>

  </div>

</div>
    </div>

  </div>
</section>
       
      </div>
    </div>
  );
}
