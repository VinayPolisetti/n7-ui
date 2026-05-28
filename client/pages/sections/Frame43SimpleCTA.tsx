// Frame 43 — Simple full-width CTA banner (take advantage of going paper-less)
export default function Frame43SimpleCTA() {
  return (
    <section className="bg-[#000D12] px-6 sm:px-10 lg:px-20 py-14 lg:py-[57px]">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        {/* Left text */}
        <div className="flex flex-col gap-4 max-w-[608px]">
          <h2 className="font-archivo font-normal text-[#E9F4F9] text-[clamp(32px,4vw,53px)] leading-[120%] tracking-[-0.53px]">
            Take the full advantage of going paper-less now.
          </h2>
          <p className="font-archivo text-[#E9F4F9] opacity-70 text-[16px] leading-[130%] max-w-[463px]">
            CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
          </p>
        </div>

        {/* Right buttons */}
        <div className="flex flex-wrap gap-5">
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
