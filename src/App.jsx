import React, { useState ,useEffect, useRef} from "react";
import logo from "./assets/logo.png";
import socialMediaBanner from "./assets/socialmediabanner.png";
import curveLine from "./assets/curveline.png";
import googleAdsBanner from "./assets/googleads.png";
import brainLove from "./assets/brainlove.png";
import handLove  from "./assets/handlove.png";
import lightIcon from "./assets/light.png";
import precision from "./assets/precision.png";
import dataIcon from "./assets/data.png";
import targettingBanner from "./assets/targettingbanner.png"; 
import buttonShape from "./assets/buttonshape.png";
import gamepad from "./assets/gamepad.png";
import laptop from "./assets/laptop.png";
import circuit from "./assets/circuit.png";





// ========= Navbar Section =========
function Nav() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: "#" },
    { label: "About us", href: "#about" },
    { label: "Our services", href: "#services" },
    { label: "Our works", href: "#works" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mt-3">
          {/* auto | 1fr | auto so center gets plenty of space */}
          <div className="grid grid-cols-[auto_1fr_auto] items-center py-3">
            {/* LEFT — logo */}
            <a href="#" className="flex items-center select-none">
              <img
                src={logo}
                alt="Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
              />
            </a>

            {/* CENTER — single-line links (no wrap) */}
            <nav className="hidden md:block min-w-0">
              <ul className="flex items-center justify-center gap-10 xl:gap-16 whitespace-nowrap flex-nowrap">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm font-medium text-[#330B51] hover:opacity-80"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* RIGHT — square-ish Contact button */}
            <div className="hidden md:flex justify-end">
              <a
                href="#contact"
                className="inline-flex items-center justify-center
                           rounded-md border border-[#D28C9C] bg-white
                           px-4 py-2 text-xs font-semibold text-[#330B51]
                           hover:bg-[#F7CFD8]/30 transition-colors
                           focus:outline-none focus-visible:ring-2
                           focus-visible:ring-[#330B51] focus-visible:ring-offset-2"
              >
                Contact us
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(v => !v)}
              className="md:hidden justify-self-end inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#eadff4] bg-white/60 hover:bg-white"
              aria-label="Toggle menu"
            >
              <svg className="h-5 w-5 text-[#330B51]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? <path d="M6 18L18 6M6 6l12 12" /> : (<><path d="M3 6h18" /><path d="M3 12h18" /><path d="M3 18h18" /></>)}
              </svg>
            </button>
          </div>

          {/* Mobile menu (unchanged) */}
          <div className={`md:hidden ${open ? "block" : "hidden"} px-2 pb-3`}>
            <ul className="rounded-lg border border-[#eadff4] bg-white/70 p-2 space-y-1">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-[#330B51] hover:bg-[#F7CFD8]/30"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href="#contact"
                  className="block text-center rounded-md border border-[#D28C9C] bg-white
                             px-4 py-2 text-xs font-semibold text-[#330B51] hover:bg-[#F7CFD8]/30"
                  onClick={() => setOpen(false)}
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

// ========= HeroSection =========
function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbf7fb]">
      {/* BACKGROUND: curve line */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={curveLine}
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] max-w-none select-none"
        />
      </div>

      {/* CONTENT */}
      <div
        className="
          relative z-10 mx-auto grid max-w-7xl grid-cols-1
          items-start gap-8 px-4 pt-10 pb-12
          sm:px-6 sm:pt-12 sm:pb-16
          lg:grid-cols-2 lg:gap-10 lg:pt-20 lg:pb-20
        "
      >
        {/* LEFT — TEXT (top-aligned) */}
        <div className="flex flex-col justify-start self-start">
          <h1
            className="
              text-3xl sm:text-4xl lg:text-5xl tracking-tight
              text-[#330B51] font-semibold
              font-['Poppins',_sans-serif]
            "
          >
            Google Ads
          </h1>

          <p className="mt-4 sm:mt-6 max-w-2xl leading-7 text-[#330B51]">
            Maximize your online visibility and connect with the right audience at the right time.
            Our expert Google Ads management services ensure every dollar of your budget delivers
            measurable results.
          </p>
        </div>

        {/* RIGHT — IMAGE (no border) */}
        <div className="w-full lg:max-w-[540px] justify-self-center">
          <img
            src={googleAdsBanner}
            alt="Google Ads"
            className="block w-full h-auto rounded-3xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}

// ========= ServicesSection =========
function ServicesSection() {
  // ----- content -----
  const steps = [
    {
      icon: brainLove,
      title: "Step 1: Understanding Your Business Needs",
      desc:
        "We start by conducting a thorough analysis of your business and target audience.",
    },
    {
      icon: handLove,
      title: "Step 2: Crafting Targeted Ad Campaigns",
      desc:
        "Our team creates tailored ad campaigns that resonate with your audience.",
    },
    {
      icon: lightIcon,
      title: "Step 3: Monitoring and Optimising Performance",
      desc:
        "We continuously track performance metrics to optimise your campaigns for better results.",
    },
  ];

  // small helper for the purple bar behind the first part of the heading
  const Bar = ({ children }) => (
    <span
      style={{
        display: "inline",
        background:
          "linear-gradient(0deg, rgba(95,29,145,0) 0%, rgba(95,29,145,0) 52%, rgba(95,29,145,0.30) 52%, rgba(95,29,145,0.30) 100%)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 100%",
        padding: "0 .04em",
      }}
    >
      {children}
    </span>
  );

  return (
    <section id="services" className="w-full" style={{ fontFamily: "Poppins, sans-serif" }}>
      {/* ===== Top headings OUTSIDE the colored panel ===== */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 pt-12 pb-6 text-center">
        <h2
          style={{
            margin: 0,
            color: "#330B51",
            fontWeight: 500,
            fontSize: "clamp(24px, 4vw, 44px)",
            lineHeight: 1.2,
            whiteSpace: "nowrap",
          }}
        >
          <Bar>Our Proven Process For</Bar> Google Ads Success
        </h2>

        <p
          style={{
            marginTop: 12,
            color: "#330B51",
            fontWeight: 700,
            fontSize: "clamp(20px, 3.2vw, 36px)",
            lineHeight: 1.2,
          }}
        >
          Why Choose Us for Google Ads?
        </p>
      </div>

      {/* ===== Main colored panel ===== */}
      <div
        style={{
          background: "linear-gradient(274.13deg, #330B51 0.48%, #7319B7 185.62%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-start">
                {/* Icon */}
                <img
                  src={s.icon}
                  alt=""
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
                  style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.25))" }}
                />

                {/* Title */}
                <h3
                  className="mt-6"
                  style={{
                    color: "#F7CFD8",
                    fontWeight: 700,
                    fontSize: "clamp(16px, 2vw, 18px)",
                    lineHeight: 1.4,
                    textAlign: "left",
                  }}
                >
                  {s.title}
                </h3>

                {/* Description */}
                <p
                  className="mt-3 max-w-sm"
                  style={{
                    color: "#F7CFD8",
                    opacity: 0.95,
                    fontWeight: 400,
                    fontSize: "clamp(13px, 1.7vw, 14px)",
                    lineHeight: 1.6,
                    textAlign: "left",
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}




// ========= TargetingSection  =========


function TargetingSection() {
  return (
    <section
      className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:py-20"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-[#330B51] font-semibold text-[clamp(22px,3.2vw,34px)] leading-[1.25]">
          Unlock Your Business Potential with Our Advanced
          <br />
          Google Ads Targeting
        </h2>
        <p className="mt-3 text-[#330B51] text-[clamp(13px,1.5vw,15px)] leading-7">
          Our Google Ads services leverage cutting-edge targeting capabilities to reach your ideal audience.
          Experience increased engagement and conversions with tailored ad strategies.
        </p>
      </div>

      {/* Body */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* LEFT: two items in a single horizontal row */}
        <div className="w-full">
          <div className="flex flex-row items-start gap-12 md:gap-16">
            {/* Item 1 */}
            <div className="w-[230px] max-w-[46%]">
              <img
                src={precision}
                alt="Precision Targeting icon"
                className="h-[56px] w-[56px] object-contain mb-3 select-none"
                draggable="false"
              />
              <h3 className="text-[#330B51] font-semibold text-[16px] leading-[22px]">
                Precision Targeting
              </h3>
              <p className="mt-2 text-[#330B51] text-[12px] leading-[18px]">
                Reach the right customers at the right time with our expert targeting solutions
              </p>
            </div>

            {/* Item 2 */}
            <div className="w-[230px] max-w-[46%]">
              <img
                src={dataIcon}
                alt="Data-Driven icon"
                className="h-[56px] w-[56px] object-contain mb-3 select-none"
                draggable="false"
              />
              <h3 className="text-[#330B51] font-semibold text-[16px] leading-[22px]">
                Data-Driven
              </h3>
              <p className="mt-2 text-[#330B51] text-[12px] leading-[18px]">
                Utilise analytics to refine your campaigns and maximise your advertising ROI
              </p>
            </div>
          </div>

          {/* CTA button */}
          <button
            type="button"
            className="mt-6 inline-flex items-center justify-center h-[42px] px-6 text-sm font-semibold text-[#2b0a49] relative"
            style={{
              backgroundImage: `url(${buttonShape})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "100% 100%",
              minWidth: 132,
            }}
          >
            Learn More
          </button>
        </div>

        {/* RIGHT: banner image */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={targettingBanner}
            alt="Targeting banner"
            className="w-[520px] max-w-full h-auto object-contain select-none"
            draggable="false"
          />
        </div>
      </div>
    </section>
  );
}

// ========= FeaturesSection  =========
function FeaturesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
      {/* Heading + subheading (match TargetingSection typography) */}
      <div className="text-center">
        <h2
          className="text-[#330B51]"
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600, // SemiBold
            lineHeight: 1.2,
            fontSize: "clamp(28px, 4.2vw, 44px)",
          }}
        >
          Unlock the Power of Google Ads with Our Expert Features
        </h2>

        <p
          className="mt-4 text-[#330B51] mx-auto"
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 400, // Regular
            lineHeight: 1.6,
            fontSize: "clamp(13px, 1.5vw, 16px)",
            maxWidth: 980,
          }}
        >
          Our Google Ads service offers comprehensive campaign optimisation to ensure your ads reach the right audience
          at the right time. With detailed reporting, you can track performance metrics that matter most to your
          business. Plus, our budget management feature helps you maximise ROI while keeping costs under control.
        </p>
      </div>

      {/* Three feature blocks (no card chrome—just image + text, like the sample) */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 place-items-center md:place-items-stretch">
        {/* #1 */}
        <div className="flex flex-col items-start">
          <img
            src={gamepad}
            alt="Optimisation feature"
            className="rounded-[10px] object-cover"
            style={{ width: 360, height: 240 }}
          />
          <h3
            className="mt-5 text-[#330B51]"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: 16,
              lineHeight: "24px",
              maxWidth: 360,
            }}
          >
            Maximise Your Campaign&apos;s Performance with Our Expert Optimisation Techniques
          </h3>
          <p
            className="mt-2 text-[#330B51]/80"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              fontSize: 12.5,
              lineHeight: "20px",
              maxWidth: 360,
            }}
          >
            We continuously refine your campaigns for optimal results
          </p>
        </div>

        {/* #2 */}
        <div className="flex flex-col items-start">
          <img
            src={laptop}
            alt="Reporting feature"
            className="rounded-[10px] object-cover"
            style={{ width: 360, height: 240 }}
          />
          <h3
            className="mt-5 text-[#330B51]"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: 16,
              lineHeight: "24px",
              maxWidth: 360,
            }}
          >
            Gain Insights with Comprehensive Reporting on Your Campaigns
          </h3>
          <p
            className="mt-2 text-[#330B51]/80"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              fontSize: 12.5,
              lineHeight: "20px",
              maxWidth: 360,
            }}
          >
            Stay informed with actionable insights and performance analytics
          </p>
        </div>

        
        <div className="flex flex-col items-start">
          <img
            src={circuit}
            alt="Budget management feature"
            className="rounded-[10px] object-cover"
            style={{ width: 360, height: 240 }}
          />
          <h3
            className="mt-5 text-[#330B51]"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: 16,
              lineHeight: "24px",
              maxWidth: 360,
            }}
          >
            Effortlessly Manage Your Budget for Maximum Advertising Impact
          </h3>
          <p
            className="mt-2 text-[#330B51]/80"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              fontSize: 12.5,
              lineHeight: "20px",
              maxWidth: 360,
            }}
          >
            Our tools ensure you get the best value for your investment
          </p>
        </div>
      </div>
    </section>
  );
}






// ========= FreeAuditSection =========
function FreeAuditSection() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[780px]">
        {/* Card with specified dual shadows */}
        <div
          className="rounded-[28px] overflow-hidden"
          style={{
            fontFamily: "Poppins, sans-serif",
            background: "#FFFFFF",
            boxShadow:
              "4px 4px 10.6px 0px #00000040, -4px -4px 13.8px 0px #00000040",
          }}
        >
          {/* Header bar */}
          <div className="w-full px-6 py-6 sm:py-7 text-center" style={{ backgroundColor: "#330B51" }}>
            <h2
              className="m-0 text-[32px] sm:text-[40px] leading-[1.1] font-extrabold tracking-tight"
              style={{ color: "#F7CFD8" }}
            >
              Get Free Website Audit
            </h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-10">
            <div className="space-y-6">
              <label className="block">
                <input
                  type="text"
                  placeholder="Full Name*"
                  required
                  className="w-full h-[78px] rounded-[12px] border-[3px] px-5 text-[16px] font-medium outline-none placeholder:font-medium"
                  style={{ borderColor: "#330B51", color: "#330B51", textAlign: "center" }}
                />
              </label>

              <label className="block">
                <input
                  type="tel"
                  placeholder="Phone*"
                  required
                  className="w-full h-[78px] rounded-[12px] border-[3px] px-5 text-[16px] font-medium outline-none placeholder:font-medium"
                  style={{ borderColor: "#330B51", color: "#330B51", textAlign: "center" }}
                />
              </label>

              <label className="block">
                <input
                  type="email"
                  placeholder="Your Email*"
                  required
                  className="w-full h-[78px] rounded-[12px] border-[3px] px-5 text-[16px] font-medium outline-none placeholder:font-medium"
                  style={{ borderColor: "#330B51", color: "#330B51", textAlign: "center" }}
                />
              </label>

              <label className="block">
                <input
                  type="url"
                  placeholder="Your Website*"
                  required
                  className="w-full h-[78px] rounded-[12px] border-[3px] px-5 text-[16px] font-medium outline-none placeholder:font-medium"
                  style={{ borderColor: "#330B51", color: "#330B51", textAlign: "center" }}
                />
              </label>
            </div>

            {/* CTA */}
            <div className="mt-8 flex justify-center">
              <button
                type="submit"
                className="h-[64px] min-w-[220px] rounded-[12px] px-8 text-[22px] font-extrabold capitalize transition-transform active:translate-y-[1px]"
                style={{ backgroundColor: "#330B51", color: "#F7CFD8" }}
              >
                submit now
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ========= Footer Section =========
function FooterSection() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    // TODO: wire up to your email service
  };

  return (
    <footer className="mt-20 bg-[#2b0a49] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Left: updates + big headline */}
          <div>
            <p className="text-sm font-semibold text-white/85">Get Updates</p>
            <form
              onSubmit={handleSubscribe}
              className="mt-3 flex items-center gap-2"
            >
              <label htmlFor="footer-email" className="sr-only">
                Your email
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email"
                className="h-9 w-56 rounded-full bg-white px-4 text-[13px] text-[#2b0a49] placeholder-[#8c78a6] focus:outline-none focus:ring-2 focus:ring-fuchsia-300"
                required
              />
              <button
                type="submit"
                className="h-9 rounded-full bg-black px-4 text-xs font-semibold text-white hover:opacity-90"
              >
                Subscribe
              </button>
            </form>

            <h3 className="mt-8 text-[28px] sm:text-4xl font-extrabold uppercase leading-tight tracking-wide text-[#F3CFE0]">
              Let your brand
              <br />
              shine online
            </h3>
          </div>

          {/* Middle: nav links (vertically centered) */}
<nav className="justify-self-center self-center flex">
  <ul className="flex flex-col md:flex-row gap-4 md:gap-14 text-sm font-semibold items-center">
    <li><a href="#" className="hover:opacity-90">Home</a></li>
    <li><a href="#team" className="hover:opacity-90">Team</a></li>
    <li><a href="#projects" className="hover:opacity-90">Projects</a></li>
    <li><a href="#contact" className="hover:opacity-90">Contact</a></li>
  </ul>
</nav>


          {/* Right: social (stick to the bottom/right) */}
<div className="justify-self-start md:justify-self-end self-end md:self-auto h-full flex flex-col justify-end items-start md:items-end">
  <p className="text-sm text-white/80 mb-3">Get in touch</p>

  <div className="flex items-center gap-3">
    {/* Facebook */}
    <a
      aria-label="Facebook"
      href="https://facebook.com"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-white hover:bg-white/10"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.3V12h2.3V9.8c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.4.7-1.4 1.4V12h2.5l-.4 2.9h-2.1v7A10 10 0 0 0 22 12Z"/>
      </svg>
    </a>

    {/* LinkedIn */}
    <a
      aria-label="LinkedIn"
      href="https://linkedin.com"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-white hover:bg-white/10"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M6.94 6.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0Zm.06 3.5H3.5V20h3.5V10Zm4.5 0H11V20h3.5v-5.2c0-2.74 3-2.96 3 0V20H21v-5.92c0-4.77-5.4-4.59-6.5-2.24V10Z"/>
      </svg>
    </a>

    {/* Instagram */}
<a
  aria-label="Instagram"
  href="https://instagram.com"
  className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-white hover:bg-white/10 text-white"
>
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* Outer rounded square */}
    <rect x="3" y="3" width="18" height="18" rx="5" />
    {/* Lens */}
    <circle cx="12" cy="12" r="4" />
    {/* Flash dot */}
    <circle cx="17.5" cy="6.5" r="1.2" />
  </svg>
</a>

  </div>
</div>

        </div>

        
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#fbf7fb] text-[#1d0b27]">
      <Nav />
      <Hero />
      <ServicesSection />
      <TargetingSection />
      <FeaturesSection />
      <FreeAuditSection />
      <FooterSection />
    </div>
  );
}
