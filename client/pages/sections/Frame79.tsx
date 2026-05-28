import React from "react";
import mobile1Png from "@/assets/mobile_1.png";
import mobile2Png from "@/assets/mobile_2.png";
import mobile3Png from "@/assets/mobile_3.png";

const SCREEN_1 = mobile1Png;
const SCREEN_2 = mobile2Png;
const SCREEN_3 = mobile3Png;
const WAVE_IMG =
  "https://api.builder.io/api/v1/image/assets/TEMP/87879a1a326463593f26fe504402f09e0b5c1dd8?width=186";

function StarIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 58 58"
      fill="none"
      className="opacity-30 flex-shrink-0"
    >
      <path
        opacity="0.3"
        d="M56.4857 27.4845H37.6496C35.8088 27.4845 34.8861 25.2584 36.1896 23.9572L49.508 10.6389C50.0997 10.0472 50.0997 9.08594 49.508 8.49654C48.9163 7.90486 47.9551 7.90486 47.3635 8.49654L34.0451 21.8149C32.7439 23.1161 30.5177 22.1957 30.5177 20.3527V1.51658C30.5177 0.677806 29.8399 0 29.0011 0C28.1624 0 27.4846 0.677806 27.4846 1.51658V20.3527C27.4846 22.1935 25.2584 23.1161 23.9572 21.8149L10.6388 8.49654C10.0471 7.90486 9.08597 7.90486 8.49429 8.49654C7.90262 9.08821 7.90262 10.0472 8.49429 10.6389L21.8126 23.9572C23.1139 25.2584 22.1935 27.4845 20.3527 27.4845H1.51661C0.6801 27.4845 0 28.1624 0 29.0012C0 29.8399 0.677833 30.5177 1.51661 30.5177H20.3527C22.1935 30.5177 23.1161 32.7439 21.8126 34.0451L8.49429 47.3635C7.90262 47.9552 7.90262 48.9141 8.49429 49.5058C9.08597 50.0974 10.0449 50.0974 10.6388 49.5058L23.9572 36.1874C25.2584 34.8862 27.4846 35.8065 27.4846 37.6473V56.4834C27.4846 57.3199 28.1624 58 29.0011 58C29.8399 58 30.5177 57.3199 30.5177 56.4834V37.6473C30.5177 35.8065 32.7439 34.8839 34.0451 36.1851L47.3635 49.5035C47.9551 50.0952 48.914 50.0952 49.508 49.5035C50.0997 48.9118 50.0997 47.9506 49.508 47.3612L36.1896 34.0429C34.8884 32.7416 35.8088 30.5155 37.6496 30.5155H56.4857C57.3222 30.5155 58.0023 29.8377 58.0023 28.9989C58.0023 28.1601 57.3245 27.4823 56.4857 27.4823V27.4845Z"
        fill="#000D12"
      />
    </svg>
  );
}

function GradientText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`bg-clip-text text-transparent ${className}`}
      style={{ backgroundImage: "linear-gradient(107deg, #00B4FD -5.68%, #003ACE 86.98%)" }}
    >
      {children}
    </span>
  );
}

function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-[5px]">
      <div className="relative flex-shrink-0 w-[30px] h-[31px]">
        <div
          className="absolute left-[6px] top-[7px] w-[19px] h-[19px] rounded-full"
          style={{ background: "linear-gradient(87deg, #00B4FD -65.9%, #003ACE 78.4%)" }}
        />
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className="absolute left-[8px] top-[9px]"
        >
          <path
            d="M4.92747 8.85315L3.02765 6.95332C2.92528 6.85095 2.78644 6.79344 2.64166 6.79344C2.49689 6.79344 2.35805 6.85095 2.25568 6.95332C2.15331 7.05569 2.09579 7.19454 2.09579 7.33931C2.09579 7.411 2.10991 7.48198 2.13735 7.54821C2.16478 7.61443 2.20499 7.67461 2.25568 7.7253L4.54423 10.0138C4.75775 10.2274 5.10267 10.2274 5.3162 10.0138L11.1087 4.2213C11.2111 4.11893 11.2686 3.98009 11.2686 3.83531C11.2686 3.69054 11.2111 3.5517 11.1087 3.44933C11.0064 3.34696 10.8675 3.28944 10.7228 3.28944C10.578 3.28944 10.4391 3.34696 10.3368 3.44933L4.92747 8.85315Z"
            fill="#E9F4F9"
          />
        </svg>
      </div>
      <span className="flex-1 text-[#000D12] text-base leading-[130%] font-medium opacity-70">
        {text}
      </span>
    </div>
  );
}

function PhoneMockup({ screenSrc }: { screenSrc: string }) {
  return (
    <div className="relative flex-shrink-0 w-[268px] h-[543px]">
      <img 
        src={screenSrc} 
        alt="App screen mockup" 
        className="absolute inset-0 w-full h-full object-contain" 
      />
    </div>
  );
}

function FeatureBlock({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: string[];
}) {
  return (
    <div className="flex flex-col gap-[43px]">
      <div className="flex flex-col gap-6">
        <p className="text-[#000D12] font-archivo font-medium text-base leading-[130%]">{title}</p>
        <p className="text-[#000D12] opacity-70 font-archivo text-base leading-[130%] max-w-[269px]">
          {description}
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <CheckItem key={i} text={item} />
        ))}
      </div>
    </div>
  );
}

const TickerItem = () => (
  <div className="flex items-center gap-6 flex-shrink-0">
    <StarIcon size={24} />
    <GradientText className="font-archivo font-medium text-[clamp(24px,3.3vw,47px)] leading-[120%]">
      N7
    </GradientText>
    <StarIcon size={24} />
    <span className="font-archivo font-semibold text-[clamp(24px,3.3vw,47px)] leading-[120%] text-[#000D12]">
      Say
    </span>
    <img src={WAVE_IMG} alt="👋" className="h-[clamp(32px,4.6vw,66px)] w-auto" />
    <span className="font-archivo font-semibold text-[clamp(24px,3.3vw,47px)] leading-[120%] text-[#000D12]">
      to the new way of banking
    </span>
    <StarIcon size={24} />
    <GradientText className="font-archivo font-medium text-[clamp(24px,3.3vw,47px)] leading-[120%]">
      CB7
    </GradientText>
    <StarIcon size={24} />
    <span className="font-archivo font-semibold text-[clamp(24px,3.3vw,47px)] leading-[120%] text-[#000D12]">
      Say
    </span>
    <img src={WAVE_IMG} alt="👋" className="h-[clamp(32px,4.6vw,66px)] w-auto" />
    <span className="font-archivo font-semibold text-[clamp(24px,3.3vw,47px)] leading-[120%] text-[#000D12]">
      to the new way of banking
    </span>
  </div>
);

export default function Frame79N7DigitalBanking() {
  return (
    <div className="bg-[#E9F4F9] font-archivo overflow-x-hidden">
      {/* Ticker / Marquee */}
      <div className="bg-white overflow-hidden h-[80px] md:h-[116px] flex items-center border-b border-[#000D12]/5">
        <div className="flex animate-scroll will-change-transform">
          <TickerItem />
          <div className="ml-6 flex-shrink-0">
            <TickerItem />
          </div>
        </div>
      </div>

      {/* Main Section */}
      <section className="bg-[#E9F4F9] relative overflow-hidden">
        {/* Decorative large watermark text */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <svg
            aria-hidden
            className="absolute select-none pointer-events-none opacity-50"
            style={{
              left: "20.9%",
              top: "55px",
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            <defs>
              <linearGradient id="n7MainTextStroke1" x1="40%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#006efdff" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#001C26" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="0"
              dominantBaseline="hanging"
              className="font-archivo font-medium"
              style={{
                fontSize: "clamp(200px, 40vw, 573px)",
                fill: "transparent",
                stroke: "url(#n7MainTextStroke1)",
                strokeWidth: "1.59px",
              }}
            >
              N7
            </text>
          </svg>
          <svg
            aria-hidden
            className="absolute select-none pointer-events-none opacity-20"
            style={{
              right: "-2%",
              top: "36%",
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            <defs>
              <linearGradient id="n7MainTextStroke2" x1="40%" y1="0%" x2="0%" y2="100%">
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
                fontSize: "clamp(300px, 60vw, 1524px)",
                fill: "transparent",
                stroke: "url(#n7MainTextStroke2)",
                strokeWidth: "1px",
              }}
            >
              7
            </text>
          </svg>
          {/* Glow circle top-right */}
          <div
            className="absolute rounded-full opacity-5"
            style={{
              width: "779px",
              height: "779px",
              background: "linear-gradient(103deg, #FDA700 -1.02%, #CE5700 83.53%)",
              filter: "blur(50px)",
              right: "-100px",
              top: "-92px",
            }}
          />
          {/* Glow circle bottom-left */}
          <div
            className="absolute rounded-full opacity-10"
            style={{
              width: "779px",
              height: "779px",
              background: "linear-gradient(101deg, #00CFFD 35.49%, #0015CE 82.38%)",
              filter: "blur(50px)",
              left: "-364px",
              bottom: "200px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-20 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:gap-16 xl:gap-20">
            {/* Left: Hero text */}
            <div className="lg:w-[440px] flex-shrink-0 flex flex-col gap-9 lg:pt-0 mb-16 lg:mb-0">
              <div className="flex flex-col gap-4">
                <h1
                  className="text-[#000D12] font-archivo font-normal leading-[120%] tracking-[-0.53px] opacity-95"
                  style={{ fontSize: "clamp(36px, 3.7vw, 53px)" }}
                >
                  Digital banking out-of-the-box
                </h1>
                <p className="text-[#000D12] opacity-70 font-archivo text-base leading-[130%] max-w-[379px]">
                  N7 helps your financial institution improve the client experience, automate and
                  optimize procedures
                </p>
              </div>

              <div className="flex flex-col items-start gap-5">
                <button
                  className="px-9 py-[14px] font-chivo-mono text-[15px] uppercase tracking-wide text-white rounded-[10px] leading-[130%]"
                  style={{
                    background: "linear-gradient(107deg, #00B4FD -5.68%, #003ACE 86.98%)",
                  }}
                >
                  REQUEST DEMO
                </button>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-chivo-mono text-[15px] uppercase leading-[130%] bg-clip-text text-transparent"
                      style={{
                        backgroundImage: "linear-gradient(107deg, #00B4FD -5.68%, #003ACE 86.98%)",
                      }}
                    >
                      LEARN MORE
                    </span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <defs>
                        <linearGradient id="arrowGrad" x1="0" y1="0" x2="12" y2="0">
                          <stop stopColor="#00B4FD" />
                          <stop offset="1" stopColor="#003ACE" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0.000247543 5.78974H10.9177"
                        stroke="url(#arrowGrad)"
                        strokeWidth="0.935782"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5.45898 0.331155L10.9177 5.78989L5.45898 11.2486"
                        stroke="url(#arrowGrad)"
                        strokeWidth="0.935782"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div
                    className="h-px w-[33px]"
                    style={{
                      background: "linear-gradient(108deg, #00B4FD -204.62%, #003ACE 123.62%)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Features */}
            <div className="flex-1 flex flex-col gap-20 lg:gap-[110px]">
              {/* Feature 1: Phone left, text right */}
              <div className="flex flex-col sm:flex-row items-center gap-10 sm:gap-16 lg:gap-20">
                <PhoneMockup screenSrc={SCREEN_1} />
                <FeatureBlock
                  title="Fully compliant with regulatory requirement"
                  description="The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures."
                  items={[
                    "Pre-integrated Security System",
                    "Fully Compliant With Regulatory Requirement",
                    "Digitally Connected Core",
                  ]}
                />
              </div>

              {/* Feature 2: Text left, phone right */}
              <div className="flex flex-col-reverse sm:flex-row items-center gap-10 sm:gap-16 lg:gap-[76px]">
                <FeatureBlock
                  title="No legacy IT systems"
                  description="Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance."
                  items={[
                    "Adaptive & Intelligent API monetization",
                    "Ambient User Experience",
                    "Cloud-native With lower TCO",
                  ]}
                />
                <PhoneMockup screenSrc={SCREEN_2} />
              </div>

              {/* Feature 3: Phone left, text right */}
              <div className="flex flex-col sm:flex-row items-center gap-10 sm:gap-16 lg:gap-20">
                <PhoneMockup screenSrc={SCREEN_3} />
                <FeatureBlock
                  title="No traditional branches"
                  description="Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience."
                  items={[
                    "Branchless & Paperless Banking",
                    "Digital Transformation Capability",
                    "Optimized, Adoptable and Scalable",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative overflow-hidden rounded-[27px] mx-6 sm:mx-10 lg:mx-20 my-10 lg:my-14"
        style={{ background: "linear-gradient(99deg, #031E2A -12.22%, #000D12 59.26%)" }}
      >
        {/* Decorative N7 watermark */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <svg
            aria-hidden
            className="absolute select-none pointer-events-none opacity-50"
            style={{
              right: "-6%",
              top: "-30px",
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            <defs>
              <linearGradient id="n7CtaTextStroke79" x1="40%" y1="0%" x2="0%" y2="100%">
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
                stroke: "url(#n7CtaTextStroke79)",
                strokeWidth: "1.59px",
              }}
            >
              N7
            </text>
          </svg>
        </div>

        <div className="relative z-10 px-8 sm:px-12 lg:px-16 py-16 lg:py-24 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-20">
          <div className="flex flex-col gap-8 max-w-[608px]">
            <h2
              className="text-[#E9F4F9] font-archivo font-normal leading-[120%] tracking-[-0.53px]"
              style={{ fontSize: "clamp(30px, 3.7vw, 53px)" }}
            >
              Take the full advantage of going paper-less now.
            </h2>
            <p className="text-[#E9F4F9] opacity-70 font-archivo text-base leading-[130%] max-w-[463px]">
              N7 helps your financial institution improve the client experience, automate and
              optimize procedures, simplify banking operations
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10 flex-shrink-0">
            <button className="px-[59px] py-[15px] font-chivo-mono text-[15px] uppercase leading-[130%] text-[#E9F4F9] rounded-[10px] border border-[#E9F4F9] whitespace-nowrap">
              CONTACT US
            </button>
            <button
              className="px-[51px] py-[15px] font-chivo-mono text-[15px] uppercase leading-[130%] text-white rounded-[10px] whitespace-nowrap"
              style={{ background: "linear-gradient(107deg, #00B4FD -5.68%, #003ACE 86.98%)" }}
            >
              REQUEST DEMO
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
