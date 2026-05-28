import leftDashboardPng from "@/assets/left_dashboard.png";

// Frame 80 — CB7 "Run a more efficient core banking" with checklist
const checkItems = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];

function CheckIcon() {
  return (
    <div className="relative w-[30px] h-[31px] flex-shrink-0">
      <svg width="19" height="19" viewBox="0 0 19 19" fill="none" className="absolute left-[6px] top-[7px]">
        <circle cx="9.26" cy="9.26" r="9.26" fill="url(#cb7grad)" />
        <defs>
          <linearGradient id="cb7grad" x1="-14.7" y1="-22.7" x2="19.5" y2="-24.3" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00B4FD" />
            <stop offset="0.82" stopColor="#003ACE" />
          </linearGradient>
        </defs>
      </svg>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="absolute left-[8px] top-[9px]">
        <path d="M4.93 8.85L3.03 6.95a.92.92 0 00-1.3 0 .92.92 0 000 1.3l2.29 2.29a.65.65 0 00.92 0l5.79-5.79a.92.92 0 000-1.3.92.92 0 00-1.3 0L4.93 8.85z" fill="#E9F4F9"/>
      </svg>
    </div>
  );
}

export default function Frame80CB7Features() {
  const col1 = checkItems.slice(0, 5);
  const col2 = checkItems.slice(5);

  return (
    <section className="bg-[#000D12] overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-20 py-16 lg:py-20 gap-12 lg:gap-8">
        {/* Left: dashboard screenshot */}
        <div className="w-full max-w-[780px] shrink-0 order-2 lg:order-1 lg:-translate-x-[260px]">
          <img
            src={leftDashboardPng}
            alt="CB7 System"
            className="w-full h-auto rounded-xl"
          />
        </div>

        {/* Right: content */}
        <div className="flex flex-col gap-8 max-w-[590px] w-full order-1 lg:order-2">
          <h2 className="font-archivo font-normal text-[#E9F4F9] text-[clamp(22px,2.5vw,27px)] leading-[130%]">
            Run a more efficient, flexible, and digitally connected core banking system
          </h2>
          <div className="flex flex-col gap-3">
            <p className="font-archivo font-semibold text-[#E9F4F9] text-[16px] leading-[130%]">What you will get:</p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-7">
              <div className="flex flex-col gap-1">
                {col1.map((item) => (
                  <div key={item} className="flex items-start gap-1 w-full max-w-[296px]">
                    <CheckIcon />
                    <span className="font-archivo text-[#E9F4F9] opacity-80 text-[16px] leading-[130%]">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-1">
                {col2.map((item) => (
                  <div key={item} className="flex items-start gap-1 w-full max-w-[265px]">
                    <CheckIcon />
                    <span className="font-archivo text-[#E9F4F9] opacity-80 text-[16px] leading-[130%]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
