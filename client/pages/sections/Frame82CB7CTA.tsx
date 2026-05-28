// Frame 82 — CB7 CTA banner "Take the full advantage of going paper-less now."
export default function Frame82CB7CTA() {
  return (
    <section className="bg-[#000D12] px-6 sm:px-10 lg:px-20 py-16 lg:py-[127px]">
      <div
        className="relative rounded-[27px] overflow-hidden px-6 sm:px-16 py-16 lg:py-[112px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10"
        style={{ background: "linear-gradient(99deg, #031E2A -12.22%, #000D12 30.26%)" }}
      >
        {/* Watermark with gradient stroke */}
        <svg
          aria-hidden
          className="absolute select-none pointer-events-none opacity-50"
          style={{
            right: "-5%",
            top: "-30px",
            width: "100%",
            height: "100%",
            overflow: "visible",
          }}
        >
          <defs>
            <linearGradient id="cb7TextStroke82" x1="40%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#006efdff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#001C26" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <text
            x="100%"
            y="0"
            textAnchor="end"
            dominantBaseline="hanging"
            className="font-archivo font-medium"
            style={{
              fontSize: "clamp(200px, 40vw, 573px)",
              fill: "transparent",
              stroke: "url(#cb7TextStroke82)",
              strokeWidth: "1.59px",
            }}
          >
            CB7
          </text>
        </svg>

        {/* Left text */}
        <div className="relative z-10 flex flex-col gap-8 max-w-[608px]">
          <h2 className="font-archivo font-normal text-[#E9F4F9] text-[clamp(32px,4vw,53px)] leading-[120%] tracking-[-0.53px]">
            Take the full advantage of going paper-less now.
          </h2>
          <p className="font-archivo text-[#E9F4F9] opacity-80 text-[16px] leading-[130%] max-w-[463px]">
            CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
          </p>
        </div>

        {/* Right buttons */}
        <div className="relative z-10 flex flex-wrap gap-5">
          <button className="font-['Chivo_Mono'] text-[#E9F4F9] uppercase text-[15px] leading-[130%] rounded-[10px] px-[59px] py-[15px] border border-[#E9F4F9] hover:bg-white/5 transition-colors">
            Contact Us
          </button>
          <button
            className="font-['Chivo_Mono'] text-white uppercase text-[15px] leading-[130%] rounded-[10px] px-[51px] py-[15px] hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(107deg, #00B4FD -5.68%, #003ACE 86.98%)" }}
          >
            REQUEST DEMO
          </button>
        </div>
      </div>
    </section>
  );
}
