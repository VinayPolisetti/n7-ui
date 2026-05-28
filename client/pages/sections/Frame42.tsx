// Frame 42 — Footer
const ArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M0 5.79H10.92" stroke="#00B4FD" strokeWidth="0.94" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.46 0.33L10.92 5.79L5.46 11.25" stroke="#00B4FD" strokeWidth="0.94" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FooterLink = ({ label }: { label: string }) => (
  <div className="flex items-center justify-between py-2 cursor-pointer group w-full max-w-[200px]">
    <span className="font-archivo text-[#E9F4F9] opacity-70 text-[15px] leading-[150%] group-hover:opacity-100 transition-opacity pr-4">
      {label}
    </span>
    <div className="opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0">
      <ArrowIcon />
    </div>
  </div>
);

const solutionLinks = ["Core Banking CB7", "Digital Banking N7", "Open Banking", "Loan Origination System", "Loan Management System", "Digital Transformation"];
const n7BankingLinks = ["About Us", "Solutions", "Contact", "Company", "Careers", "Insights", "Core Team", "Brand Center"];
const socialLinks = ["LinkedIn", "X"];

export default function Frame42Footer() {
  return (
    <footer className="relative bg-[#000D12] overflow-hidden px-6 sm:px-10 lg:px-20 pt-20 pb-12 flex justify-center">
      {/* Bottom glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-[557px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 100% 100% at 50% 100%, rgba(0,180,253,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] flex flex-col xl:flex-row gap-16 xl:gap-[120px]">
        {/* Left: Huge N7 logo */}
        <div className="shrink-0 flex items-start">
          <div
            className="font-archivo font-medium tracking-tighter"
            style={{
              fontSize: "clamp(150px, 20vw, 320px)",
              lineHeight: "0.8",
              background: "linear-gradient(135deg, #00B4FD 0%, #003ACE 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            N7
          </div>
        </div>

        {/* Right Area: Grid + Copyright */}
        <div className="flex-1 flex flex-col">
          {/* 3x2 Grid for addresses and links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-[70px]">
            
            {/* Row 1: Addresses */}
            {/* Col 1 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-archivo font-medium text-[#E9F4F9] text-[16px] leading-[130%]">London</h4>
              <p className="font-archivo text-[#E9F4F9] opacity-70 text-[15px] leading-[150%] max-w-[240px]">
                Linktia Infosystems Ltd – CB7,<br/>26 Main Road Sundridge, TN14 6EP,<br/>England, United Kingdom.
              </p>
            </div>

            {/* Col 2 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-archivo font-medium text-[#E9F4F9] text-[16px] leading-[130%]">Dubai</h4>
              <p className="font-archivo text-[#E9F4F9] opacity-70 text-[15px] leading-[150%] max-w-[240px]">
                Linktia Infosystems Ltd –<br/>CB7, Jumeirah Business, Center 5<br/>Cluster W, Jumeirah Lakes Towers,<br/>Dubai, United Arab Emirates
              </p>
            </div>

            {/* Col 3 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-archivo font-medium text-[#E9F4F9] text-[16px] leading-[130%]">London</h4>
              <p className="font-archivo text-[#E9F4F9] opacity-70 text-[15px] leading-[150%] max-w-[240px]">
                Linktia Infosystems Ltd –<br/>CB7, Nirmal, Anand Nagar,<br/>Suncity Road, Pune,<br/>Maharashtra, 411041, India
              </p>
            </div>

            {/* Row 2: Links */}
            {/* Col 1 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-archivo font-medium text-[#E9F4F9] text-[16px] leading-[130%] mb-1">Solutions</h4>
              <div className="flex flex-col w-full">
                {solutionLinks.map((l) => <FooterLink key={l} label={l} />)}
              </div>
            </div>

            {/* Col 2 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-archivo font-medium text-[#E9F4F9] text-[16px] leading-[130%] mb-1">N7 Banking</h4>
              <div className="flex flex-col w-full">
                {n7BankingLinks.map((l) => <FooterLink key={l} label={l} />)}
              </div>
            </div>

            {/* Col 3 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-archivo font-medium text-[#E9F4F9] text-[16px] leading-[130%] mb-1">Our Socials</h4>
              <div className="flex flex-col w-full">
                {socialLinks.map((l) => <FooterLink key={l} label={l} />)}
              </div>
            </div>

          </div>

          {/* Bottom: copyright (Aligned to the grid's left edge) */}
          <div className="border-t border-white/5 pt-8 mt-[100px]">
            <p className="font-archivo text-[#E9F4F9] opacity-30 text-[13px] leading-[150%] max-w-[800px]">
              Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies<br className="hidden md:block" /> Act 2006 in England and Wales | Number of Incorporation 13100992]
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
