import Frame12 from "./sections/Frame12";
import Frame80 from "./sections/Frame80";
import Frame82 from "./sections/Frame82";
import Frame79 from "./sections/Frame79";
import Frame40 from "./sections/Frame40";
import Frame41 from "./sections/Frame41";
import Frame43 from "./sections/Frame43";
import Frame42 from "./sections/Frame42";
import Navbar from "../components/Navbar";
import partner1Png from "@/assets/partners/partner_1.png";
import partner2Png from "@/assets/partners/partner_2.png";
import partner3Png from "@/assets/partners/partner_3.png";
import partner4Png from "@/assets/partners/partner_4.png";
import partner5Png from "@/assets/partners/partner_5.png";
import partner6Png from "@/assets/partners/partner_6.png";
import screen1Png from "@/assets/screen_1.png";

export default function Index() {
  return (
    <main className="bg-[#000D12] font-archivo text-[#E9F4F9] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SolutionsSection />
      <Frame12 />
      <Frame80 />
      <Frame82 />
      <Frame79 />
      <Frame40 />
      <Frame41 />
      <Frame43 />
      <Frame42 />
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Blue glow orb */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "clamp(200px, 28vw, 399px)",
          height: "clamp(200px, 28vw, 399px)",
          right: "clamp(50px, 10vw, 160px)",
          top: "clamp(80px, 15vw, 205px)",
          background: "linear-gradient(103deg, #00B4FD -1.02%, #003ACE 83.53%)",
          opacity: 0.5,
          filter: "blur(50px)",
        }}
      />

      {/* Main content area */}
      <div className="relative flex-1 flex flex-col lg:flex-row items-center lg:items-start px-6 sm:px-10 lg:px-20 pt-32 lg:pt-0 lg:justify-between">
        {/* Left: Hero text + CTAs */}
        <div className="flex flex-col gap-12 lg:gap-[52px] max-w-[640px] w-full lg:pt-[212px] z-10">
          <div className="flex flex-col gap-4">
            <h1
              className="font-archivo font-medium text-[#E9F4F9] leading-[120%] tracking-[-0.67px]"
              style={{ fontSize: "clamp(38px, 5vw, 67px)" }}
            >
              The new foundation of modern banking
            </h1>
            <p
              className="font-archivo font-normal text-[#E9F4F9] opacity-80 leading-[130%]"
              style={{
                fontSize: "clamp(14px, 1.2vw, 16px)",
                maxWidth: "clamp(260px, 28vw, 356px)",
              }}
            >
              We drive innovation and growth, provide seamless customer experience and operational excellence
            </p>
          </div>

          <div className="flex flex-wrap gap-4 lg:gap-5">
            <button
              className="font-['Chivo_Mono'] font-normal text-white uppercase tracking-wide rounded-[10px] px-8 sm:px-[51px] py-[15px] text-[15px] leading-[130%] transition-opacity hover:opacity-90 active:opacity-80"
              style={{
                background: "linear-gradient(107deg, #00B4FD -5.68%, #003ACE 86.98%)",
              }}
            >
              Request Demo
            </button>
            <button
              className="font-['Chivo_Mono'] font-normal text-[#E9F4F9] uppercase tracking-wide rounded-[10px] px-8 sm:px-[59px] py-[15px] text-[15px] leading-[130%] border border-[#E9F4F9] transition-colors hover:bg-white/5 active:bg-white/10"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Right: Hero images */}
        <div className="relative w-full max-w-[562px] lg:max-w-none lg:w-[562px] mt-12 lg:mt-0 lg:absolute lg:right-20 lg:top-[255px] shrink-0 z-10">
          <HeroImages />
        </div>
      </div>

      {/* Trusted by logos */}
      <div className="relative z-10 px-6 sm:px-10 lg:px-20 pb-12 lg:pb-0 lg:absolute lg:bottom-[80px] lg:left-0 w-full">
        <TrustedBy />
      </div>
    </section>
  );
}

function HeroImages() {
  return (
    <div className="relative w-full flex justify-center">
      <img
        src={screen1Png}
        alt="Banking App Dashboard"
        className="w-full h-auto object-contain drop-shadow-2xl scale-[1.10] lg:origin-right"
      />
    </div>
  );
}

function TrustedBy() {
  return (
    <div className="flex flex-col gap-4 mt-8 lg:mt-0">
      <p className="font-archivo font-medium text-[#E9F4F9] opacity-70 text-[16px] leading-[130%] capitalize">
        trusted by:
      </p>
      <div className="flex flex-wrap items-center gap-6 sm:gap-8 opacity-90">
        <img src={partner1Png} alt="Partner 1" className="h-5 sm:h-6 object-contain" />
        <img src={partner2Png} alt="Partner 2" className="h-5 sm:h-6 object-contain" />
        <img src={partner3Png} alt="Partner 3" className="h-5 sm:h-6 object-contain" />
        <img src={partner4Png} alt="Partner 4" className="h-5 sm:h-6 object-contain" />
        <img src={partner5Png} alt="Partner 5" className="h-5 sm:h-6 object-contain" />
        <img src={partner6Png} alt="Partner 6" className="h-5 sm:h-6 object-contain" />
      </div>
    </div>
  );
}

// ─── Solutions Section ───────────────────────────────────────────────────────

const solutions = [
  {
    id: 1,
    title: "Core Banking CB7",
    tag: null,
    description:
      "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <path d="M22 4C22 4 28 10 28 22C28 34 22 40 22 40" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M22 4C22 4 16 10 16 22C16 34 22 40 22 40" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M4 22C4 22 10 28 22 28C34 28 40 22 40 22" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M4 22C4 22 10 16 22 16C34 16 40 22 40 22" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7.51 7.51C7.51 7.51 13 16 22 16C31 16 36.49 7.51 36.49 7.51" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7.51 36.49C7.51 36.49 13 28 22 28C31 28 36.49 36.49 36.49 36.49" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Digital Banking N7",
    tag: null,
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="6" r="3" stroke="#E9F4F9" strokeWidth="1.5"/>
        <circle cx="22" cy="38" r="3" stroke="#E9F4F9" strokeWidth="1.5"/>
        <circle cx="6" cy="22" r="3" stroke="#E9F4F9" strokeWidth="1.5"/>
        <circle cx="38" cy="22" r="3" stroke="#E9F4F9" strokeWidth="1.5"/>
        <path d="M22 9V19M22 25V35M9 22H19M25 22H35" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="22" cy="22" r="4" stroke="#E9F4F9" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Open Banking",
    tag: null,
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="17" stroke="#E9F4F9" strokeWidth="1.5"/>
        <path d="M13 13L31 31M31 13L13 31" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 4,
    title: "Loan Origination System",
    tag: "NBFC",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <path d="M22 4L24.5 18.5L38 16L26.5 23L38 30L24.5 27.5L22 42L19.5 27.5L6 30L17.5 23L6 16L19.5 18.5L22 4Z" stroke="#E9F4F9" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 5,
    title: "Loan Management System",
    tag: "NBFC",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <path d="M22 4V40M4 22H40M8.69 8.69L35.31 35.31M35.31 8.69L8.69 35.31" stroke="#E9F4F9" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function SolutionsSection() {
  return (
    <section className="bg-[#040D12] px-6 sm:px-10 lg:px-20 py-20 lg:py-28">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-12">
        {/* Left column */}
        <div className="flex flex-col gap-10 lg:gap-16 lg:w-[38%] shrink-0">
          <h2 className="font-archivo font-medium text-brand-light text-[32px] sm:text-[40px] lg:text-[48px] leading-[115%] tracking-[-0.5px]">
            All of our solutions are tailor-made to your needs
          </h2>
          <button className="cta-button cta-secondary self-start">
            Request Demo
          </button>
        </div>

        {/* Right column — card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-12 lg:gap-y-16 flex-1">
          {solutions.map((s) => (
            <div key={s.id} className="flex flex-col gap-4">
              {/* Icon row + optional tag */}
              <div className="flex items-start justify-between">
                <div className="opacity-90">{s.icon}</div>
                {s.tag && (
                  <span className="font-chivo-mono text-[#E9F4F9] text-xs tracking-widest opacity-60 pt-1">
                    {s.tag}
                  </span>
                )}
              </div>
              <h3 className="font-archivo font-medium text-brand-light text-xl lg:text-2xl leading-[130%] mt-2">
                {s.title}
              </h3>
              <p className="font-archivo font-normal text-brand-light opacity-70 text-sm lg:text-[15px] leading-[160%]">
                {s.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-chivo-mono text-[#00B4FD] text-xs tracking-widest uppercase underline underline-offset-4 mt-1 hover:opacity-80 transition-opacity"
              >
                Learn More
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#00B4FD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
