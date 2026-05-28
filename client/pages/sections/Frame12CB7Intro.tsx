// Frame 12 — CB7 cloud-based core banking intro
export default function Frame12CB7Intro() {
  return (
    <section className="relative bg-[#000D12] overflow-hidden min-h-[500px] lg:min-h-[619px]">
      {/* Huge watermark text */}
      <div
        aria-hidden
        className="absolute select-none pointer-events-none font-archivo font-medium leading-[120%] opacity-50"
        style={{
          fontSize: "clamp(200px, 40vw, 573px)",
          left: "-11%",
          top: "-2px",
          WebkitTextStrokeWidth: "1.59px",
          WebkitTextStrokeColor: "#000",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          WebkitBackgroundClip: "text",
        }}
      >
        CB7
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-center justify-between px-6 sm:px-10 lg:px-20 py-16 lg:py-0 lg:min-h-[619px] gap-12 lg:gap-8">
        {/* Left: text */}
        <div className="flex flex-col gap-6 max-w-[608px] w-full lg:pt-0">
          <div className="flex flex-col gap-4">
            <h2 className="font-archivo font-normal text-[#E9F4F9] text-[clamp(32px,4vw,53px)] leading-[120%] tracking-[-0.53px]">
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

        {/* Right: dashboard screenshot in monitor frame */}
        <div className="relative w-full max-w-[652px] shrink-0">
          <div className="relative rounded-tl-[16px] rounded-tr-[16px] border border-[#00B4FD] overflow-hidden" style={{ paddingBottom: "62%" }}>
            <div className="absolute inset-0 bg-[#D9D9D9]">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/975f9aa61b417cebcbfc1c31876adf1373b4e598?width=1262"
                alt="CB7 Dashboard"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
          </div>
          {/* bottom bar */}
          <div className="w-full h-[30px] rounded-b-[15px] border border-[#00B4FD]" />
        </div>
      </div>
    </section>
  );
}
