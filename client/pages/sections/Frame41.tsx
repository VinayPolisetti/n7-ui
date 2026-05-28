import { useState } from "react";

const LogoPattern = () => (
  <svg width="368" height="302" viewBox="0 0 368 302" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-[368px]">
    <path d="M101.749 0L117.919 16.1766L96.2003 37.8952C88.8176 45.2843 79.0424 49.0238 69.3634 49.011C59.6907 49.0238 49.909 45.2843 42.5262 37.8952L20.8077 16.1766L36.978 0L58.6964 21.7185C61.6726 24.6819 65.4635 26.1251 69.3569 26.1379C73.2504 26.1251 77.0411 24.6883 80.0173 21.7185L101.736 0H101.749ZM138.733 101.742L117.015 80.0237C114.051 77.0475 112.614 73.2567 112.602 69.3633C112.614 65.4634 114.051 61.6727 117.015 58.7029L138.733 36.9843L122.563 20.8077L100.844 42.5262C93.455 49.909 89.7157 59.6907 89.7285 69.3633C89.7157 79.0359 93.455 88.8176 100.844 96.1939L122.563 117.912L138.739 101.742H138.733ZM36.9844 138.727L58.7029 117.008C61.6791 114.038 65.4635 112.602 69.3634 112.589C73.2568 112.602 77.0475 114.038 80.0237 117.008L101.742 138.727L117.919 122.55L96.2003 100.831C88.8176 93.4422 79.0424 89.7027 69.3634 89.7156C59.6907 89.7027 49.909 93.4422 42.5262 100.831L20.8077 122.55L36.9844 138.727ZM0 36.9843L21.7186 58.7029C24.682 61.6791 26.1187 65.4699 26.1315 69.3633C26.1187 73.2567 24.682 77.0475 21.7186 80.0237L0 101.742L16.1766 117.919L37.8952 96.2004C45.2844 88.8176 49.0239 79.0423 49.0111 69.3697C49.0239 59.6971 45.2844 49.9154 37.8952 42.5326L16.1766 20.8141L0 36.9908V36.9843Z" fill="#00B4FD"/>
    <path d="M330.505 -0.000244141L346.675 16.1764L324.957 37.8949C317.574 45.2841 307.799 49.0236 298.12 49.0107C288.447 49.0236 278.665 45.2841 271.283 37.8949L249.564 16.1764L265.735 -0.000244141L287.453 21.7183C290.429 24.6817 294.22 26.1248 298.113 26.1377C302.007 26.1248 305.798 24.6881 308.774 21.7183L330.492 -0.000244141H330.505ZM367.489 101.742L345.771 80.0235C342.808 77.0473 341.371 73.2565 341.358 69.363C341.371 65.4632 342.808 61.6724 345.771 58.7026L367.489 36.9841L351.319 20.8075L329.601 42.526C322.212 49.9087 318.472 59.6904 318.485 69.363C318.472 79.0357 322.212 88.8174 329.601 96.1937L351.319 117.912L367.496 101.742H367.489ZM265.741 138.726L287.459 117.008C290.436 114.038 294.22 112.601 298.12 112.588C302.013 112.601 305.804 114.038 308.78 117.008L330.499 138.726L346.675 122.55L324.957 100.831C317.574 93.442 307.799 89.7025 298.12 89.7153C288.447 89.7025 278.665 93.442 271.283 100.831L249.564 122.55L265.741 138.726ZM228.756 36.9841L250.475 58.7026C253.438 61.6788 254.875 65.4696 254.888 69.363C254.875 73.2565 253.438 77.0473 250.475 80.0235L228.756 101.742L244.933 117.919L266.652 96.2001C274.041 88.8174 277.78 79.0421 277.768 69.3695C277.78 59.6968 274.041 49.9151 266.652 42.5324L244.933 20.8139L228.756 36.9905V36.9841Z" fill="#00B4FD"/>
    <path d="M101.749 162.727L117.919 178.903L96.2003 200.622C88.8176 208.011 79.0424 211.75 69.3634 211.738C59.6907 211.75 49.909 208.011 42.5262 200.622L20.8077 178.903L36.978 162.727L58.6964 184.445C61.6726 187.408 65.4635 188.852 69.3569 188.864C73.2504 188.852 77.0411 187.415 80.0173 184.445L101.736 162.727H101.749ZM138.733 264.469L117.015 242.75C114.051 239.774 112.614 235.983 112.602 232.09C112.614 228.19 114.051 224.399 117.015 221.429L138.733 199.711L122.563 183.534L100.844 205.253C93.455 212.636 89.7157 222.417 89.7285 232.09C89.7157 241.762 93.455 251.544 100.844 258.921L122.563 280.639L138.739 264.469H138.733ZM36.9844 301.453L58.7029 279.735C61.6791 276.765 65.4635 275.328 69.3634 275.315C73.2568 275.328 77.0475 276.765 80.0237 279.735L101.742 301.453L117.919 285.276L96.2003 263.558C88.8176 256.169 79.0424 252.429 69.3634 252.442C59.6907 252.429 49.909 256.169 42.5262 263.558L20.8077 285.276L36.9844 301.453ZM0 199.711L21.7186 221.429C24.682 224.406 26.1187 228.196 26.1315 232.09C26.1187 235.983 24.682 239.774 21.7186 242.75L0 264.469L16.1766 280.645L37.8952 258.927C45.2844 251.544 49.0239 241.769 49.0111 232.096C49.0239 222.424 45.2844 212.642 37.8952 205.259L16.1766 183.541L0 199.717V199.711Z" fill="#00B4FD"/>
    <path d="M330.505 162.727L346.675 178.903L324.957 200.622C317.574 208.011 307.799 211.75 298.12 211.738C288.447 211.75 278.666 208.011 271.283 200.622L249.564 178.903L265.735 162.727L287.453 184.445C290.429 187.408 294.22 188.852 298.113 188.864C302.007 188.852 305.798 187.415 308.774 184.445L330.492 162.727H330.505ZM367.49 264.469L345.771 242.75C342.808 239.774 341.371 235.983 341.358 232.09C341.371 228.19 342.808 224.399 345.771 221.429L367.49 199.711L351.319 183.534L329.601 205.253C322.212 212.636 318.472 222.417 318.485 232.09C318.472 241.762 322.212 251.544 329.601 258.921L351.319 280.639L367.496 264.469H367.49ZM265.741 301.453L287.459 279.735C290.436 276.765 294.22 275.328 298.12 275.315C302.013 275.328 305.804 276.765 308.78 279.735L330.499 301.453L346.675 285.276L324.957 263.558C317.574 256.169 307.799 252.429 298.12 252.442C288.447 252.429 278.666 256.169 271.283 263.558L249.564 285.276L265.741 301.453ZM228.757 199.711L250.475 221.429C253.438 224.406 254.875 228.196 254.888 232.09C254.875 235.983 253.438 239.774 250.475 242.75L228.757 264.469L244.933 280.645L266.652 258.927C274.041 251.544 277.78 241.769 277.768 232.096C277.78 222.424 274.041 212.642 266.652 205.259L244.933 183.541L228.757 199.717V199.711Z" fill="#00B4FD"/>
  </svg>
);

const ZoomerrLogo = () => (
  <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M15.0057 30.0114C23.2931 30.0114 30.0114 23.2931 30.0114 15.0057C30.0114 6.71828 23.2931 0 15.0057 0C6.71826 0 0 6.71828 0 15.0057C0 23.2931 6.71826 30.0114 15.0057 30.0114ZM19.687 6.99028C19.9148 6.18088 19.1293 5.70226 18.412 6.21333L8.39802 13.3472C7.62005 13.9015 7.74242 15.0057 8.58184 15.0057H11.2188V14.9853H16.3581L12.1705 16.4628L10.3245 23.0211C10.0966 23.8305 10.882 24.3091 11.5994 23.798L21.6134 16.6642C22.3914 16.1099 22.2689 15.0057 21.4296 15.0057H17.4307L19.687 6.99028Z" fill="#586E84"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.000247543 5.78968H10.9177" stroke="#00B4FD" strokeWidth="0.935782" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.45901 0.331201L10.9177 5.78993L5.45901 11.2487" stroke="#00B4FD" strokeWidth="0.935782" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

interface CaseStudy {
  category: string;
  title: string;
  company: string;
  description: string;
}

const caseStudies: CaseStudy[] = [
  {
    category: "Getting Started",
    title: "How we help brand reach out to more people",
    company: "Zoomerr",
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
  },
  {
    category: "Growth Strategy",
    title: "Scaling fintech solutions for enterprise clients",
    company: "Zoomerr",
    description:
      "Leveraging cutting-edge payment infrastructure to empower businesses with seamless transaction flows, real-time analytics dashboards, and automated reconciliation for global financial operations.",
  },
  {
    category: "Integration",
    title: "Seamless API integrations that drive conversion",
    company: "Zoomerr",
    description:
      "Building robust, scalable API layers that connect fragmented financial ecosystems, enabling instant settlement, multi-currency support, and compliance automation across 50+ global markets.",
  },
  {
    category: "Case Study",
    title: "Transforming customer experiences with smart data",
    company: "Zoomerr",
    description:
      "Delivering actionable intelligence through machine learning models that predict user behavior, personalize financial journeys, and reduce churn rates by up to 40% for leading fintech brands.",
  },
];

export default function Frame41CaseStudies() {
  const [current, setCurrent] = useState(1);
  const total = caseStudies.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const slide = caseStudies[current];
  const prevSlide = caseStudies[(current - 1 + total) % total];

  return (
    <div className="w-full bg-brand-dark flex flex-col items-center font-archivo">
      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-16 xl:px-[123px] pt-10 md:pt-14 pb-24 md:pb-32 flex flex-col items-center gap-16 md:gap-[72px] overflow-hidden">

        {/* Section Title */}
        <h1 className="font-archivo font-normal text-brand-white text-center text-4xl md:text-5xl lg:text-[53px] tracking-[-0.53px] leading-[120%]">
          Our Case Studies
        </h1>

        {/* Carousel Area */}
        <div className="w-full relative flex flex-col items-center gap-10 md:gap-14">

          {/* Background ghost cards (prev) */}
          <div className="w-full relative flex items-center justify-center">
            {/* Ghost card left */}
            <div
              className="hidden lg:block absolute left-0 top-4 w-[72px] h-[calc(100%-16px)] rounded-2xl bg-brand-navy opacity-30 pointer-events-none"
              aria-hidden
            />
            {/* Ghost card right */}
            <div
              className="hidden lg:block absolute right-0 top-4 w-[72px] h-[calc(100%-16px)] rounded-2xl bg-brand-navy opacity-30 pointer-events-none"
              aria-hidden
            />

            {/* Main card */}
            <div className="w-full lg:max-w-[1015px] bg-brand-navy rounded-[18px] overflow-hidden flex flex-col lg:flex-row min-h-[340px] lg:min-h-[438px]">

              {/* Image / Pattern Side */}
              <div className="flex-shrink-0 w-full lg:w-[422px] bg-brand-card flex items-center justify-center p-8 lg:p-[40px_27px] min-h-[220px] lg:min-h-auto rounded-t-[18px] lg:rounded-t-none lg:rounded-l-[18px] overflow-hidden">
                <LogoPattern />
              </div>

              {/* Content Side */}
              <div className="flex flex-col justify-between gap-8 lg:gap-[46px] p-8 lg:p-[55px_40px_55px_40px] flex-1">
                <div className="flex flex-col gap-3 lg:gap-[11px]">
                  {/* Category */}
                  <p className="font-chivo-mono text-[11px] lg:text-[12px] uppercase tracking-wider text-brand-accent opacity-80">
                    {slide.category}
                  </p>

                  {/* Title */}
                  <h2 className="font-archivo font-normal text-brand-white text-3xl md:text-[38px] lg:text-[43px] leading-[120%]">
                    {slide.title}
                  </h2>

                  {/* Company Logo */}
                  <div className="flex items-center gap-2 mt-1">
                    <ZoomerrLogo />
                    <span className="font-roboto font-bold text-brand-gray text-[22px] leading-[110%]">
                      {slide.company}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gradient-fade font-archivo font-normal text-[14px] leading-[130%] opacity-70 max-w-[360px] hidden md:block">
                  {slide.description}
                </p>

                {/* Read More Button */}
                <div className="flex items-stretch">
                  <button className="flex items-center justify-center gap-2 px-6 py-[10px] rounded-[10px] border border-brand-white/50 font-chivo-mono text-[11px] lg:text-[12px] uppercase text-brand-white/50 tracking-wider w-full lg:w-auto hover:border-brand-white/80 hover:text-brand-white/80 transition-colors">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Row */}
          <div className="w-full flex items-center justify-between lg:justify-center lg:gap-0 relative">

            {/* Arrows + Dots — centered group */}
            <div className="flex items-center gap-6 lg:gap-8 mx-auto">
              {/* Prev arrow */}
              <button
                onClick={prev}
                aria-label="Previous case study"
                className="w-[42px] h-[42px] flex-shrink-0 relative group"
              >
                <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
                  <circle cx="21" cy="21" r="20.3196" transform="matrix(-1 0 0 1 42 0)" stroke="#00B4FD" strokeWidth="1.36074"/>
                </svg>
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-[11px] top-[11px]">
                  <path d="M21.0475 10.4707L1.88066 10.4707M10.4706 21.0477L3.13555 13.7126C1.3451 11.9222 1.3451 9.0193 3.13555 7.22885L10.4706 -0.106201" stroke="#00B4FD" strokeWidth="0.951876" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Dots */}
              <div className="flex items-center gap-[7px]">
                {caseStudies.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={
                      i === current
                        ? "h-[12px] w-[38px] rounded-full bg-brand-indicator transition-all duration-300"
                        : "w-[12px] h-[12px] rounded-full border border-brand-indicator transition-all duration-300"
                    }
                  />
                ))}
              </div>

              {/* Next arrow */}
              <button
                onClick={next}
                aria-label="Next case study"
                className="w-[42px] h-[42px] flex-shrink-0 relative group"
              >
                <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
                  <circle cx="21" cy="21" r="20.3196" stroke="#00B4FD" strokeWidth="1.36074"/>
                </svg>
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-[11px] top-[11px]">
                  <path d="M-0.106264 10.4707L19.0606 10.4707M10.4707 21.0477L17.8057 13.7126C19.5962 11.9222 19.5962 9.0193 17.8057 7.22885L10.4707 -0.106201" stroke="#00B4FD" strokeWidth="0.951876" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* View All — right side on desktop */}
            <div className="hidden lg:flex flex-col items-start gap-[3px] absolute right-0">
              <div className="flex items-center gap-[5px]">
                <span className="font-chivo-mono text-[14px] uppercase text-brand-blue tracking-wider">
                  View All
                </span>
                <ArrowIcon />
              </div>
              <div className="w-[32px] h-[1px] bg-brand-blue" />
            </div>
          </div>

          {/* View All mobile */}
          <div className="flex lg:hidden flex-col items-center gap-[3px]">
            <div className="flex items-center gap-[5px]">
              <span className="font-chivo-mono text-[14px] uppercase text-brand-blue tracking-wider">
                View All
              </span>
              <ArrowIcon />
            </div>
            <div className="w-[32px] h-[1px] bg-brand-blue" />
          </div>
        </div>
      </section>
    </div>
  );
}
