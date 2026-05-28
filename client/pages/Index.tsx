import Frame12CB7Intro from "./sections/Frame12CB7Intro";
import Frame80CB7Features from "./sections/Frame80CB7Features";
import Frame82CB7CTA from "./sections/Frame82CB7CTA";
import Frame79N7DigitalBanking from "./sections/Frame79N7DigitalBanking";
import Frame40Insights from "./sections/Frame40Insights";
import Frame41CaseStudies from "./sections/Frame41CaseStudies";
import Frame43SimpleCTA from "./sections/Frame43SimpleCTA";
import Frame42Footer from "./sections/Frame42Footer";
import Navbar from "../components/Navbar";

export default function Index() {
  return (
    <main className="bg-[#000D12] font-archivo text-[#E9F4F9] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SolutionsSection />
      <Frame12CB7Intro />
      <Frame80CB7Features />
      <Frame82CB7CTA />
      <Frame79N7DigitalBanking />
      <Frame40Insights />
      <Frame41CaseStudies />
      <Frame43SimpleCTA />
      <Frame42Footer />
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
          right: "clamp(-50px, 2vw, 60px)",
          top: "clamp(80px, 15vw, 205px)",
          background: "linear-gradient(103deg, #00B4FD -1.02%, #003ACE 83.53%)",
          opacity: 0.5,
          filter: "blur(50px)",
        }}
      />

      {/* Main content area */}
      <div className="relative flex-1 flex flex-col lg:flex-row items-center lg:items-start px-6 sm:px-10 lg:px-20 pt-16 lg:pt-0 lg:justify-between">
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
      <div className="relative z-10 px-6 sm:px-10 lg:px-20 pb-12 lg:pb-0 lg:absolute lg:bottom-[80px] lg:left-20">
        <TrustedBy />
      </div>
    </section>
  );
}

function HeroImages() {
  return (
    <div className="relative w-full" style={{ paddingBottom: "53.5%" }}>
      {/* Main photo */}
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/acf10f81430bd5af0440329fc6133f2e4839737a?width=725"
        alt="Person using banking app"
        className="absolute rounded-[31px] object-cover"
        style={{
          width: "64.5%",
          height: "100%",
          left: "15.5%",
          top: 0,
        }}
      />
      {/* Top-right card */}
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/6049949059283c0d279385c2a450039ad370fc9f?width=416"
        alt="Banking dashboard"
        className="absolute rounded-[12px] object-cover"
        style={{
          width: "37%",
          height: "59%",
          right: 0,
          top: "7.6%",
          boxShadow: "0 0 27.571px 8.92px rgba(0,0,0,0.25)",
          backdropFilter: "blur(6px)",
        }}
      />
      {/* Bottom-left card */}
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/d0ac9f8f396f48ba755beff4136b5cc8f7b5f961?width=508"
        alt="Recent activity"
        className="absolute rounded-[12px] object-cover"
        style={{
          width: "45%",
          height: "39%",
          left: "-5%",
          bottom: 0,
          backdropFilter: "blur(8px)",
        }}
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
      <div className="flex flex-wrap items-center gap-4 sm:gap-[18px] opacity-90">
        {/* SHELLS */}
        <div className="flex items-center gap-[4.6px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/e82990dce046bc6d75a61610a3c6d1fe3f3de1fd?width=35"
            alt="Shell logo"
            className="w-[17px] h-[18px]"
            style={{ fill: "#586E84" }}
          />
          <span className="font-roboto font-bold text-[#586E84] text-[14px]">SHELLS</span>
        </div>

        {/* SmartFinder */}
        <svg width="102" height="19" viewBox="0 0 102 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.0401 15.2268L0.729246 6.73479C-0.518306 5.87427 -0.0942208 4.08253 1.46144 3.66119L14.5456 0.109989C14.8228 0.00997888 15.1198 -0.0224863 15.4121 0.0152902C15.7043 0.0530667 15.9833 0.159994 16.2259 0.327199C16.4685 0.494404 16.6678 0.717062 16.8071 0.976694C16.9464 1.23633 17.0218 1.52545 17.027 1.82005L16.2516 13.8626C16.1596 15.292 14.2876 16.0873 13.0401 15.2268Z" fill="#586E84"/>
          <path d="M9.13547 17.323L1.88278 3.1395C1.71699 2.81502 1.64403 2.45106 1.67196 2.08775C1.69988 1.72445 1.8276 1.37591 2.04102 1.08058C2.25445 0.785248 2.54529 0.554595 2.88148 0.414057C3.21766 0.273518 3.58613 0.228557 3.94625 0.284134L17.3873 2.35858C17.6967 2.40634 17.9904 2.52688 18.2442 2.71027C18.498 2.89367 18.7046 3.13469 18.8472 3.41351C18.9896 3.69232 19.0639 4.00098 19.0639 4.3141C19.0638 4.62722 18.9894 4.93586 18.8469 5.21463L12.6551 17.3237C12.4888 17.6472 12.2366 17.9187 11.9261 18.1082C11.6155 18.2977 11.2588 18.3979 10.8951 18.3978C10.5313 18.3978 10.1746 18.2974 9.86417 18.1078C9.55372 17.9182 9.30161 17.6466 9.13547 17.323Z" fill="#586E84"/>
          <path d="M13.5564 5.0173L10.9756 4.59937L7.80707 5.50208L9.0718 8.09816L12.0334 10.2425C12.0988 10.2893 12.1706 10.3251 12.2465 10.3487L13.3714 8.04048L13.5564 5.0173Z" fill="white"/>
          <text fill="#586E84" xmlSpace="preserve" fontFamily="Roboto" fontSize="13.7984" fontWeight="bold" letterSpacing="0em"><tspan x="23.6633" y="13.9152">SmartFinder</tspan></text>
        </svg>

        {/* Zoomerr */}
        <div className="flex items-center gap-[4.6px]">
          <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M9.19894 18.3979C14.2794 18.3979 18.3979 14.2794 18.3979 9.19892C18.3979 4.11851 14.2794 0 9.19894 0C4.11849 0 0 4.11851 0 9.19892C0 14.2794 4.11849 18.3979 9.19894 18.3979ZM12.0687 4.28525C12.2084 3.78906 11.7269 3.49565 11.2871 3.80896L5.14824 8.18225C4.67132 8.52202 4.74634 9.19892 5.26092 9.19892H6.87745V9.18641H10.028L7.4609 10.0922L6.3292 14.1126C6.18951 14.6088 6.67098 14.9022 7.11078 14.5889L13.2496 10.2156C13.7266 9.87587 13.6515 9.19892 13.137 9.19892H10.6855L12.0687 4.28525Z" fill="#586E84"/>
          </svg>
          <span className="font-roboto font-bold text-[#586E84] text-[14px]">Zoomerr</span>
        </div>

        {/* ArtVenue */}
        <svg width="96" height="19" viewBox="0 0 96 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.507 18.3979H28.9338L10.536 0H3.10913L21.507 18.3979Z" fill="#586E84"/>
          <path d="M14.3516 9.41258e-07L32.0868 17.7352V0H27.2873V5.59933L21.6879 0L14.3516 9.41258e-07Z" fill="#586E84"/>
          <path d="M0 0.615967V18.3978H4.79944V12.7985L10.3987 18.3978H17.7819L0 0.615967Z" fill="#586E84"/>
          <text fill="#586E84" xmlSpace="preserve" fontFamily="Roboto" fontSize="13.7984" fontWeight="bold" letterSpacing="0em"><tspan x="36.6862" y="13.9152">Art</tspan></text>
          <text fill="#586E84" xmlSpace="preserve" fontFamily="Roboto" fontSize="13.7984" fontWeight="bold" letterSpacing="0em"><tspan x="56.0228" y="13.9152">Venue</tspan></text>
        </svg>

        {/* Kontrastr */}
        <svg width="76" height="17" viewBox="0 0 76 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.7041 2.44347V0H0V16.788H7.7041V14.3446C6.12591 14.3446 4.61234 13.7176 3.49642 12.6017C2.38048 11.4857 1.75355 9.97222 1.75355 8.39403C1.75355 6.81584 2.38048 5.30227 3.49642 4.18635C4.61234 3.0704 6.12591 2.44347 7.7041 2.44347Z" fill="#586E84"/>
          <path d="M7.70412 2.44336V14.3445C9.28231 14.3445 10.7959 13.7175 11.9118 12.6016C13.0278 11.4856 13.6547 9.97211 13.6547 8.39392C13.6547 6.81573 13.0278 5.30216 11.9118 4.18624C10.7959 3.0703 9.28231 2.44336 7.70412 2.44336Z" fill="#586E84"/>
          <text fill="#586E84" xmlSpace="preserve" fontFamily="Roboto" fontSize="13.7984" fontWeight="bold" letterSpacing="0em"><tspan x="18.2541" y="13.1103">kontrastr</tspan></text>
        </svg>

        {/* WavesMarathon */}
        <div className="flex items-center gap-[4.6px]">
          <svg width="13" height="19" viewBox="0 0 13 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.63753 11.4882V16.157C5.63753 16.3361 5.56643 16.5077 5.43986 16.6342C5.31336 16.7608 5.14171 16.8319 4.96271 16.8319C4.78377 16.8319 4.61212 16.7608 4.48555 16.6342C4.35898 16.5077 4.28788 16.3361 4.28788 16.157V11.4946C4.4758 11.6318 4.70104 11.7084 4.93365 11.7142C5.18718 11.7214 5.4356 11.6417 5.63753 11.4882ZM11.3848 10.1385C11.2136 10.1385 11.0493 10.2066 10.9282 10.3277C10.8071 10.4487 10.7391 10.613 10.7391 10.7843V11.5979C10.7391 11.777 10.8102 11.9486 10.9367 12.0751C11.0633 12.2017 11.2349 12.2728 11.4139 12.2728C11.5929 12.2728 11.7646 12.2017 11.8911 12.0751C12.0176 11.9486 12.0887 11.777 12.0887 11.5979V10.8166C12.0938 10.724 12.0788 10.6314 12.0448 10.5451C12.0108 10.4588 11.9587 10.3808 11.8919 10.3165C11.8251 10.2522 11.7452 10.203 11.6578 10.1722C11.5703 10.1416 11.4772 10.1301 11.3848 10.1385ZM2.82199 13.2576C2.58963 13.2506 2.36468 13.1741 2.17623 13.038V17.7198C2.17623 17.8996 2.24766 18.0721 2.37483 18.1993C2.50199 18.3264 2.67445 18.3979 2.85428 18.3979C3.03412 18.3979 3.20658 18.3264 3.33374 18.1993C3.4609 18.0721 3.53234 17.8996 3.53234 17.7198V13.0703C3.32146 13.2066 3.07265 13.2722 2.82199 13.2576ZM9.27965 8.73721C9.19215 8.73281 9.10471 8.74631 9.02257 8.77679C8.94049 8.80727 8.86545 8.85415 8.80198 8.91453C8.73856 8.97498 8.68813 9.04763 8.65364 9.12815C8.61922 9.20868 8.60147 9.29541 8.60159 9.38297V12.9799C8.60159 13.1597 8.67302 13.3322 8.80017 13.4594C8.92738 13.5865 9.0998 13.6579 9.27965 13.6579C9.45949 13.6579 9.63198 13.5865 9.75913 13.4594C9.88628 13.3322 9.9577 13.1597 9.9577 12.9799V9.42817C9.96287 9.33499 9.94776 9.24181 9.9134 9.15502C9.87905 9.06822 9.82635 8.98989 9.75881 8.92545C9.69126 8.861 9.6106 8.81192 9.52233 8.7817C9.43405 8.75141 9.34022 8.74063 9.24736 8.75012L9.27965 8.73721ZM7.13571 10.1191C6.89245 10.1175 6.65571 10.0408 6.45765 9.89958V14.5943C6.45765 14.7741 6.52908 14.9466 6.65623 15.0738C6.78344 15.2009 6.95586 15.2724 7.13571 15.2724C7.31555 15.2724 7.48797 15.2009 7.61519 15.0738C7.74234 14.9466 7.81376 14.7741 7.81376 14.5943V9.90604C7.60892 10.0586 7.35882 10.1382 7.10342 10.1321L7.13571 10.1191ZM1.35611 13.7161V0.600562C1.35441 0.44069 1.2897 0.287953 1.17605 0.175506C1.06239 0.063059 0.908966 -6.45716e-06 0.749088 4.9588e-10H0.607019C0.447141 -6.45716e-06 0.293713 0.063059 0.180059 0.175506C0.0664041 0.287953 0.00169836 0.44069 0 0.600562V13.7161C0 13.877 0.0639566 14.0314 0.177792 14.1453C0.291628 14.2591 0.44603 14.3231 0.607019 14.3231H0.749088C0.910083 14.3231 1.06448 14.2591 1.17832 14.1453C1.29216 14.0314 1.35611 13.877 1.35611 13.7161ZM2.89303 12.7603H2.75096C2.58997 12.7603 2.43557 12.6964 2.32173 12.5825C2.2079 12.4687 2.14394 12.3143 2.14394 12.1533V2.16331C2.14565 2.00345 2.21035 1.8507 2.324 1.73826C2.43765 1.62581 2.59108 1.56275 2.75096 1.56275H2.89303C3.05291 1.56275 3.20633 1.62581 3.31999 1.73826C3.43364 1.8507 3.49835 2.00345 3.50005 2.16331V12.1662C3.50005 12.3272 3.43609 12.4816 3.32226 12.5955C3.20842 12.7093 3.05402 12.7732 2.89303 12.7732V12.7603ZM5.03051 11.2234H4.88199C4.72274 11.2234 4.56995 11.1601 4.45733 11.0475C4.34471 10.9349 4.28142 10.7822 4.28142 10.6228V3.71315C4.28058 3.63374 4.2955 3.55495 4.32527 3.48134C4.35504 3.40773 4.39915 3.34076 4.45501 3.28431C4.51086 3.22786 4.57738 3.18304 4.65067 3.15246C4.72397 3.12188 4.80256 3.10612 4.88199 3.10613H5.03051C5.1904 3.10784 5.34313 3.17254 5.45555 3.28619C5.56805 3.39984 5.63107 3.55327 5.63107 3.71315V10.6228C5.63107 10.7822 5.56779 10.9349 5.45517 11.0475C5.34255 11.1601 5.18982 11.2234 5.03051 11.2234ZM7.168 9.64128H7.03238C6.87249 9.64128 6.71906 9.57825 6.6054 9.46576C6.49175 9.35333 6.42704 9.20061 6.42537 9.04072V5.32111C6.42007 5.23819 6.43182 5.15508 6.45998 5.07688C6.48807 4.99874 6.53198 4.92712 6.58887 4.86662C6.64577 4.80604 6.71447 4.75787 6.7908 4.72494C6.86707 4.69207 6.94928 4.67515 7.03238 4.67534H7.17445C7.33544 4.67534 7.48985 4.73927 7.60369 4.85312C7.71754 4.96697 7.78147 5.12137 7.78147 5.28236V9.0278C7.78231 9.10807 7.76727 9.18769 7.73711 9.26208C7.70702 9.33648 7.66246 9.40415 7.60595 9.46124C7.54951 9.51826 7.48235 9.56353 7.40822 9.59446C7.33415 9.62539 7.25472 9.64128 7.17445 9.64128H7.168ZM9.31194 8.25288H9.16987C9.00888 8.25288 8.85448 8.18895 8.74063 8.0751C8.62678 7.96125 8.56285 7.80685 8.56285 7.64586V6.68367C8.56453 6.52378 8.62923 6.37106 8.74289 6.25863C8.85654 6.14614 9.00998 6.08311 9.16987 6.08311H9.31194C9.47183 6.08311 9.62526 6.14614 9.73892 6.25863C9.85257 6.37106 9.91728 6.52378 9.91896 6.68367V7.64586C9.91896 7.80575 9.85593 7.95919 9.74344 8.0751C9.63101 8.1865 9.47829 8.2512 9.31839 8.25288H9.31194Z" fill="#586E84"/>
          </svg>
          <span className="font-roboto text-[#586E84] text-[18px] leading-[140%]">
            <span className="font-bold">WAVES</span>
            <span className="font-normal">MARATHON</span>
          </span>
        </div>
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
