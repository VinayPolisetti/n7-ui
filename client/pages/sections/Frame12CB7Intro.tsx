import dashboardPng from "@/assets/dashboard.png";

// Frame 12 — CB7 cloud-based core banking intro
export default function Frame12CB7Intro() {
  return (
    <section className="relative bg-[#000D12] overflow-hidden min-h-[500px] lg:min-h-[619px]">
      {/* Huge watermark text with gradient stroke matching Figma spec */}
      <svg
        aria-hidden
        className="absolute select-none pointer-events-none w-[140%] h-full opacity-40"
        style={{
          left: "-10%",
          top: "7%",
        }}
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMinYMin meet"
      >
        <defs>
          <linearGradient id="cb7TextStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00B4FD" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#001C26" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <text
          x="0"
          y="480"
          className="font-archivo font-semibold"
          style={{
            fontSize: "580px",
            fill: "transparent",
            stroke: "url(#cb7TextStroke)",
            strokeWidth: "1.59px",
          }}
        >
          CB7
        </text>
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-center justify-between px-6 sm:px-10 lg:px-20 py-16 lg:py-0 lg:min-h-[619px] gap-12 lg:gap-8">
        {/* Left: text */}
        <div className="flex flex-col gap-6 max-w-[608px] w-full lg:pt-0">
          <div className="flex flex-col gap-4">
            <h2 className="font-archivo font-normal text-[#E9F4F9] text-[clamp(28px,3.5vw,46px)] leading-[120%] tracking-[-0.53px]">
              A complete cloud-based core banking.
            </h2>
            <p className="font-archivo text-[#E9F4F9] opacity-80 text-[16px] leading-[130%] max-w-[327px]">
              Faster time to market with our cloud-based core banking services
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              className="self-start font-['Chivo_Mono'] text-white uppercase text-[15px] leading-[130%] rounded-[10px] px-12 py-[15px] transition-opacity hover:opacity-90"
              style={{ background: "#00B4FD" }}
            >
              REQUEST DEMO
            </button>
            <div className="flex flex-col gap-0.5 self-start">
              <span className="flex items-center gap-1 font-['Chivo_Mono'] text-[#00B4FD] text-[14px] uppercase">
                learn more
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M0 5.79H10.92" stroke="#00B4FD" strokeWidth="0.94" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5.46 0.33L10.92 5.79L5.46 11.25" stroke="#00B4FD" strokeWidth="0.94" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <div className="w-[32px] h-[1px] bg-[#00B4FD]" />
            </div>
          </div>
        </div>

        {/* Right: dashboard screenshot */}
        <div className="w-full max-w-[780px] shrink-0 lg:translate-x-[260px]">
          <img
            src={dashboardPng}
            alt="CB7 Dashboard"
            className="w-full h-auto rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
