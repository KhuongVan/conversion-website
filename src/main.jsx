import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  ExternalLink,
  Gauge,
  Globe2,
  Layers3,
  LineChart,
  Mail,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  SearchCheck,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

const CONTACT = {
  phoneDisplay: "+84 365 488 172",
  phoneHref: "tel:+84365488172",
  zalo: "https://zalo.me/84365488172",
  email: "mailto:khuongnv96@gmail.com",
  emailDisplay: "khuongnv96@gmail.com",
};

const translations = {
  vi: {
    nav: {
      solution: "Giải pháp",
      caseStudy: "Case study",
      services: "Gói đồng hành",
      contact: "Liên hệ",
      cta: "Liên hệ ngay",
    },
    hero: {
      eyebrow: "Website chuyển đổi cho Solopreneur",
      title: "Bạn có chuyên môn cao nhưng chưa biết cách tiếp cận khách hàng trên Internet?",
      body:
        "Bạn cần một website bán hàng. Có thể bạn từng thử dùng AI để tự làm, nhưng website đó không tạo chuyển đổi, không ra đơn. Tôi giúp bạn biến website thành một hệ thống tiếp cận, đo lường và bán hàng rõ ràng.",
      primary: "Liên hệ ngay để sở hữu website chuyển đổi",
      secondary: "Xem hệ thống hoạt động",
      trust: ["Dành cho Solopreneur", "Technical + Marketing", "Tối ưu để ra đơn"],
      metricLabel: "Conversion system",
      metricValue: "Traffic → Trust → Lead → Order",
    },
    audience: {
      eyebrow: "Vấn đề thật sự",
      title: "Một website đẹp chưa chắc là một website biết bán hàng.",
      cards: [
        {
          title: "Bạn có chuyên môn, nhưng chưa có hệ thống",
          body: "Chuyên môn là lợi thế cốt lõi. Nhưng nếu khách hàng không tìm thấy, không hiểu và không tin bạn đủ nhanh, website sẽ chỉ là một tấm danh thiếp online.",
        },
        {
          title: "Bạn từng thử AI, nhưng không ra đơn",
          body: "AI có thể dựng giao diện rất nhanh, nhưng chuyển đổi cần cấu trúc kỹ thuật, thông điệp, tracking và tư duy phễu marketing đi cùng nhau.",
        },
      ],
    },
    aiTrap: {
      eyebrow: "AI trap",
      title: "AI giúp dựng web nhanh hơn, nhưng không tự thay bạn thiết kế một hệ thống bán hàng.",
      intro:
        "Với AI, ai cũng có thể click chuột để tạo giao diện. Nhưng một website mang tính chuyển đổi đơn hàng cần nhiều hơn vẻ ngoài: nó cần kỹ thuật chắc, hành trình khách hàng rõ và dữ liệu để tối ưu.",
      leftTitle: "AI-generated website",
      leftPoints: ["Giao diện có vẻ đẹp", "Copy nghe ổn", "Không biết khách kẹt ở đâu"],
      rightTitle: "Conversion website",
      rightPoints: ["Cấu trúc bán hàng rõ", "CTA và funnel có chủ đích", "Tracking để tối ưu ra đơn"],
    },
    delegate: {
      eyebrow: "Làm việc thông minh trong thời đại AI",
      title: "Đừng rơi vào bẫy ôm đồm mọi thứ.",
      body:
        "Là một Solopreneur, vũ khí mạnh nhất của bạn là chuyên môn cốt lõi. Nếu tự ôm cả website, tracking, tối ưu chuyển đổi và sửa lỗi kỹ thuật, bạn sẽ mất năng lượng cho những việc không trực tiếp tạo ra giá trị chuyên môn.",
      support:
        "Hãy dành thời gian để phục vụ khách hàng tốt hơn, nâng cấp offer và xây dựng uy tín. Phần hệ thống web và đo lường dữ liệu nên được giao cho người chuyên nghiệp gánh vác.",
      trapTitle: "Bẫy ôm đồm",
      focusTitle: "Việc bạn nên tập trung",
      handoffTitle: "Giao phần hệ thống",
      trapItems: ["Dựng web bằng AI", "Sửa layout & responsive", "Cài GA4/tracking", "Đo conversion", "Tối ưu tốc độ"],
      focusItems: ["Chuyên môn cốt lõi", "Phục vụ khách hàng", "Nâng cấp offer", "Xây dựng uy tín"],
      systemItems: ["Web system", "Tracking", "Conversion flow"],
    },
    framework: {
      eyebrow: "Hệ thống tôi thiết lập",
      title: "Tôi đồng hành cùng bạn xây một nền tảng vận hành mượt mà, đo được và tối ưu được.",
      items: [
        {
          title: "Cấu trúc chuẩn Technical",
          body: "Website được tối ưu cấu trúc code bởi một kỹ sư phần mềm, vận hành mượt, dễ mở rộng và nâng cấp về sau.",
        },
        {
          title: "Đo lường dữ liệu chuẩn Marketing",
          body: "Tích hợp GA4/tracking để biết khách vào từ đâu, kẹt ở bước nào và cần cải thiện gì để tăng tỷ lệ ra đơn.",
        },
        {
          title: "Tối ưu chi phí tối đa",
          body: "Vì tôi cũng là một Solopreneur, tôi hiểu từng đồng chi phí cần đổi lại bằng hiệu suất thực tế.",
        },
      ],
    },
    proof: {
      eyebrow: "Lợi thế khác biệt",
      title: "Tôi không chỉ làm giao diện. Tôi hiểu cả phần kỹ thuật phía sau và logic marketing phía trước.",
      name: "Ngô Văn Khương",
      role: "Software Engineer turned Digital Marketer",
      bullets: [
        "Backend Developer / Team Leader tại Innotech Vietnam Corporation, 2018 - 2021.",
        "Digital Marketing tại Happy Art Studio, 2021 - hiện tại.",
        "Có kinh nghiệm ads, content, video, tracking và triển khai campaign thực tế.",
      ],
      stat1: "5+",
      stat1Label: "năm IT background",
      stat2: "2021+",
      stat2Label: "marketing thực chiến",
    },
    caseStudy: {
      eyebrow: "Case study",
      title: "Tracking và dữ liệu giúp bạn biết điều gì đang tạo ra khách hàng.",
      intro:
        "Một phần dữ liệu từ chiến dịch Facebook Ads cho Happy Art cho thấy cách tôi tiếp cận lead generation bằng ngân sách nhỏ, thông điệp rõ và đo lường sát sao.",
      rows: [
        ["Tuyển sinh hè 2025", "349.811đ / 5.944", "16.062", "26 leads"],
        ["Combo khuyến mãi", "316.827đ / 5.925", "14.760", "19 leads"],
        ["Học thử miễn phí", "478.570đ / 9.610", "25.978", "15 leads"],
      ],
      summary: "~1.1 triệu ngân sách -> 27.000+ reach -> 60+ tin nhắn lead tiềm năng",
      headers: ["Chiến dịch", "Chi tiêu / Reach", "Lượt xem", "Lead"],
    },
    pricing: {
      eyebrow: "Pre-order đồng hành",
      title: "Bạn đang đến rất sớm. Đây là giai đoạn tôi mở pre-order để lấy review thật.",
      bannerKicker: "Nhận ngay ưu đãi đặc biệt",
      bannerTitle: "GIẢM ĐẾN 62% SO VỚI GIÁ CHÍNH THỨC",
      note: "Mỗi giai đoạn sẽ tăng giá theo số suất. OPEN là nhóm đầu tiên tôi làm sát nhất để tối ưu và lấy review/case study thật.",
      originalPrice: "2.000.000đ",
      expectedLabel: "Số suất dự kiến",
      slotSuffix: "suất",
      priceLabel: "Giá khởi điểm",
      items: [
        {
          title: "OPEN",
          phase: "Giai đoạn: OPEN",
          badge: "05 suất review đầu tiên",
          price: "750.000đ",
          discount: "-62%",
          expected: "05",
          body: "Giai đoạn mở đầu để tôi đồng hành sát hơn, tối ưu từ vạch xuất phát và xây dựng review/case study thật.",
          points: ["Ưu tiên làm sâu", "Tối ưu cùng bạn", "Đổi lại review thật"],
        },
        {
          title: "START",
          phase: "Giai đoạn: START",
          badge: "10 suất tiếp theo",
          price: "1.250.000đ",
          discount: "-38%",
          expected: "10",
          body: "Đợt triển khai tiếp theo sau khi đã có phản hồi thực tế từ nhóm OPEN và quy trình được tinh gọn hơn.",
          points: ["Website chuyển đổi", "GA4 tracking", "Tối ưu hành trình khách"],
        },
        {
          title: "GO",
          phase: "Giai đoạn: GO",
          badge: "Giá chính thức",
          price: "2.000.000đ",
          discount: "",
          expected: "∞",
          body: "Mức giá chính thức sau giai đoạn pre-order, khi quy trình triển khai và bằng chứng hiệu quả đã hoàn thiện hơn.",
          points: ["Website bán hàng", "Tracking-ready", "Dễ mở rộng"],
        },
      ],
    },
    process: {
      eyebrow: "Quy trình",
      title: "Rõ từng bước, để bạn không chỉ nhận một website mà nhận một tài sản bán hàng.",
      steps: [
        "Tư vấn mục tiêu, chân dung khách hàng và offer chính.",
        "Lên cấu trúc nội dung, wireframe và CTA flow.",
        "Thiết kế, code responsive và tối ưu trải nghiệm.",
        "Gắn tracking cơ bản, kiểm tra mobile và bàn giao.",
      ],
    },
    contact: {
      eyebrow: "Sở hữu hệ thống của bạn",
      title: "LIÊN HỆ NGAY ĐỂ SỞ HỮU WEBSITE CHUYỂN ĐỔI BÁN HÀNG CỦA RIÊNG BẠN",
      body:
        "Nhắn tôi qua Zalo hoặc gọi trực tiếp. Tôi sẽ cùng bạn nhìn lại chuyên môn, offer và cách biến website thành một hệ thống tiếp cận khách hàng bền vững.",
      zalo: "Liên hệ qua Zalo",
      phone: "Gọi trực tiếp",
      email: "Gửi email",
    },
    footer: "Website chuyển đổi bán hàng cho Solopreneur.",
  },
  en: {
    nav: {
      solution: "Solution",
      caseStudy: "Case study",
      services: "Pricing",
      contact: "Contact",
      cta: "Contact now",
    },
    hero: {
      eyebrow: "Conversion Websites for Solopreneurs",
      title: "You have deep expertise, but no clear system to reach customers online yet?",
      body:
        "You need a sales website. Maybe you already tried building one with AI, but it did not convert or bring in orders. I help you turn your website into a clear system for reach, measurement, and sales.",
      primary: "Contact now for a conversion website",
      secondary: "See the system",
      trust: ["Built for Solopreneurs", "Technical + Marketing", "Optimized for orders"],
      metricLabel: "Conversion system",
      metricValue: "Traffic → Trust → Lead → Order",
    },
    audience: {
      eyebrow: "The real problem",
      title: "A beautiful website is not always a website that sells.",
      cards: [
        {
          title: "You have expertise, but not a system",
          body: "Your expertise is the core asset. But if customers cannot find, understand, and trust you quickly, your website becomes only an online business card.",
        },
        {
          title: "You tried AI, but it did not convert",
          body: "AI can generate an interface quickly, but conversion requires technical structure, messaging, tracking, and funnel thinking working together.",
        },
      ],
    },
    aiTrap: {
      eyebrow: "AI trap",
      title: "AI can help you build faster, but it cannot replace a real sales system.",
      intro:
        "With AI, anyone can click a few buttons and generate a website. But a website that converts orders needs more than visuals: it needs solid engineering, a clear customer journey, and data for optimization.",
      leftTitle: "AI-generated website",
      leftPoints: ["Looks polished", "Copy sounds acceptable", "No clarity on where customers drop off"],
      rightTitle: "Conversion website",
      rightPoints: ["Clear sales structure", "Intentional CTA and funnel", "Tracking to optimize orders"],
    },
    delegate: {
      eyebrow: "Smart work in the AI era",
      title: "Do not fall into the trap of doing everything yourself.",
      body:
        "As a Solopreneur, your strongest weapon is your core expertise. If you carry the website, tracking, conversion optimization, and technical fixes yourself, you spend energy on work that does not directly create your expert value.",
      support:
        "Use your time to serve clients better, improve your offer, and build authority. The web system and data measurement layer should be handled by someone who does it professionally.",
      trapTitle: "The overload trap",
      focusTitle: "Where you should focus",
      handoffTitle: "Delegate the system",
      trapItems: ["Build with AI", "Fix layout & responsive", "Set up GA4/tracking", "Measure conversion", "Optimize speed"],
      focusItems: ["Core expertise", "Client delivery", "Offer improvement", "Authority building"],
      systemItems: ["Web system", "Tracking", "Conversion flow"],
    },
    framework: {
      eyebrow: "The system I set up",
      title: "I help you build a smooth, measurable, and optimizable operating foundation.",
      items: [
        {
          title: "Technical Structure",
          body: "Your website is structured by a software engineer, runs smoothly, and is easier to expand or upgrade later.",
        },
        {
          title: "Marketing Data Tracking",
          body: "GA4/tracking shows where visitors come from, where they get stuck, and what to improve to increase orders.",
        },
        {
          title: "Maximum Cost Efficiency",
          body: "Because I am also a Solopreneur, I understand every cost needs to return practical performance.",
        },
      ],
    },
    proof: {
      eyebrow: "Differentiator",
      title: "I do not just design screens. I understand the technical layer behind them and the marketing logic in front of them.",
      name: "Ngô Văn Khương",
      role: "Software Engineer turned Digital Marketer",
      bullets: [
        "Backend Developer / Team Leader at Innotech Vietnam Corporation, 2018 - 2021.",
        "Digital Marketing at Happy Art Studio, 2021 - present.",
        "Hands-on experience with ads, content, video, tracking, and real campaign execution.",
      ],
      stat1: "5+",
      stat1Label: "years IT background",
      stat2: "2021+",
      stat2Label: "hands-on marketing",
    },
    caseStudy: {
      eyebrow: "Case study",
      title: "Tracking and data help you understand what creates customers.",
      intro:
        "A sample from Facebook Ads work for Happy Art shows how I approach lead generation with modest budgets, clear messaging, and close measurement.",
      rows: [
        ["Summer enrollment 2025", "349,811 VND / 5,944", "16,062", "26 leads"],
        ["Promotion combo", "316,827 VND / 5,925", "14,760", "19 leads"],
        ["Free trial class", "478,570 VND / 9,610", "25,978", "15 leads"],
      ],
      summary: "~1.1M VND spend -> 27,000+ reach -> 60+ potential lead messages",
      headers: ["Campaign", "Spend / Reach", "Views", "Leads"],
    },
    pricing: {
      eyebrow: "Pre-order collaboration",
      title: "You are here very early. This is the pre-order phase for real reviews from first clients.",
      bannerKicker: "Special early offer",
      bannerTitle: "SAVE UP TO 62% VS THE OFFICIAL PRICE",
      note: "Each phase increases by available slots. OPEN is the first group where I work closest with clients to optimize and collect real reviews/case studies.",
      originalPrice: "2,000,000 VND",
      expectedLabel: "Expected slots",
      slotSuffix: "slots",
      priceLabel: "Starting price",
      items: [
        {
          title: "OPEN",
          phase: "Phase: OPEN",
          badge: "First 05 review slots",
          price: "750,000 VND",
          discount: "-62%",
          expected: "05",
          body: "The opening batch where I work closely with you, optimize from the starting line, and build real reviews/case studies.",
          points: ["Deep collaboration", "Optimize together", "In exchange for a real review"],
        },
        {
          title: "START",
          phase: "Phase: START",
          badge: "Next 10 slots",
          price: "1,250,000 VND",
          discount: "-38%",
          expected: "10",
          body: "The next rollout after real feedback from the OPEN clients, with a cleaner and more refined process.",
          points: ["Conversion website", "GA4 tracking", "Customer journey optimization"],
        },
        {
          title: "GO",
          phase: "Phase: GO",
          badge: "Official price",
          price: "2,000,000 VND",
          discount: "",
          expected: "∞",
          body: "The official price after the pre-order phase, when the delivery process and proof of value are more complete.",
          points: ["Sales website", "Tracking-ready", "Easy to expand"],
        },
      ],
    },
    process: {
      eyebrow: "Process",
      title: "A clear workflow, so you receive more than a website. You receive a sales asset.",
      steps: [
        "Clarify business goals, target audience, and core offer.",
        "Plan content structure, wireframe, and CTA flow.",
        "Design, code responsive UI, and refine the experience.",
        "Set basic tracking, test mobile, and hand over.",
      ],
    },
    contact: {
      eyebrow: "Own your system",
      title: "CONTACT NOW TO OWN YOUR PERSONAL CONVERSION SALES WEBSITE",
      body:
        "Message me on Zalo or call directly. I will help you review your expertise, offer, and how to turn your website into a sustainable customer acquisition system.",
      zalo: "Contact via Zalo",
      phone: "Call directly",
      email: "Send email",
    },
    footer: "Conversion sales websites for Solopreneurs.",
  },
};

const icons = [Code2, LineChart, Gauge];
const funnelSteps = ["Traffic", "Trust", "Lead", "Order"];
const navItems = [
  ["#solution", "solution"],
  ["#case-study", "caseStudy"],
  ["#services", "services"],
  ["#contact", "contact"],
];

function useLanguage() {
  const [language, setLanguage] = useState(() => {
    if (typeof window === "undefined") return "vi";
    return window.localStorage.getItem("portfolio-language") || "vi";
  });

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("portfolio-language", language);
  }, [language]);

  return [language, setLanguage];
}

function LanguageToggle({ language, setLanguage }) {
  return (
    <div className="flex rounded-full border border-forest/15 bg-white p-1 shadow-sm" aria-label="Language selector">
      {["vi", "en"].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLanguage(code)}
          className={`min-w-10 rounded-full px-3 py-1.5 text-xs font-bold uppercase transition ${
            language === code ? "bg-forest text-white" : "text-forest hover:bg-mint"
          }`}
          aria-pressed={language === code}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

function Navbar({ t, language, setLanguage }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-forest/10 bg-mist/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="font-display text-base font-extrabold text-forest sm:text-lg">
          Ngô Văn Khương <span className="hidden text-leaf sm:inline">| Conversion Website</span>
        </a>
        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map(([href, key]) => (
            <a key={key} href={href} className="rounded-full px-4 py-2 text-sm font-semibold text-ink/70 transition hover:bg-mint hover:text-forest">
              {t.nav[key]}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <a className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-leaf" href={CONTACT.zalo} target="_blank" rel="noreferrer">
            <MessageCircle size={18} />
            {t.nav.cta}
          </a>
        </div>
        <button type="button" className="rounded-full border border-forest/15 bg-white p-2 text-forest md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-forest/10 bg-mist px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map(([href, key]) => (
              <a key={key} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-semibold text-ink/75 hover:bg-mint">
                {t.nav[key]}
              </a>
            ))}
            <div className="flex items-center justify-between gap-3 pt-2">
              <LanguageToggle language={language} setLanguage={setLanguage} />
              <a className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-bold text-white" href={CONTACT.zalo} target="_blank" rel="noreferrer">
                <MessageCircle size={17} />
                Zalo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title, className = "" }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold leading-tight text-forest md:text-4xl">{title}</h2>
    </div>
  );
}

function Hero({ t }) {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[760px] bg-[radial-gradient(circle_at_20%_15%,#c6f2da_0,#f6fbf6_32%,#fffaf0_100%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-forest/10 bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-leaf shadow-sm">
            <Sparkles size={15} />
            {t.hero.eyebrow}
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">{t.hero.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-sm font-extrabold text-white shadow-soft transition hover:bg-leaf" href={CONTACT.zalo} target="_blank" rel="noreferrer">
              <MessageCircle size={20} />
              {t.hero.primary}
            </a>
            <a className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-4 text-sm font-extrabold text-forest transition hover:bg-mint" href="#solution">
              {t.hero.secondary}
              <ArrowRight size={18} />
            </a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {t.hero.trust.map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl border border-forest/10 bg-white/75 px-4 py-3 text-sm font-bold text-ink/75">
                <CheckCircle2 className="shrink-0 text-leaf" size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-5 top-8 h-36 w-36 rounded-[42%_58%_55%_45%/45%_42%_58%_55%] bg-solar/40 blur-3xl" />
          <div className="relative rounded-[2rem] border border-forest/10 bg-white p-4 shadow-soft">
            <div className="rounded-[1.5rem] bg-ink p-5 text-white">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-solar" />
                  <span className="h-3 w-3 rounded-full bg-sage" />
                  <span className="h-3 w-3 rounded-full bg-white/50" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">Sales system</span>
              </div>
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-sm text-white/60">{t.hero.metricLabel}</p>
                <p className="mt-2 font-display text-2xl font-extrabold text-sage md:text-3xl">{t.hero.metricValue}</p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-4">
                {funnelSteps.map((step, index) => (
                  <div key={step} className="relative rounded-2xl bg-white/10 p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-white/45">0{index + 1}</p>
                    <p className="mt-2 font-display text-lg font-extrabold text-white">{step}</p>
                    <div className="mt-3 h-2 rounded-full bg-white/10">
                      <div className="h-2 rounded-full bg-sage" style={{ width: `${92 - index * 14}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-white/60">{t.hero.metricLabel}</p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-sage">GA4</p>
                </div>
                <div className="rounded-2xl bg-solar p-5 text-ink">
                  <p className="text-sm font-bold opacity-70">CTA clarity</p>
                  <p className="mt-2 font-display text-3xl font-extrabold">High</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 right-4 rounded-3xl border border-forest/10 bg-white p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-mint text-forest">
                <BarChart3 size={22} />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink/45">Lead path</p>
                <p className="font-display text-xl font-extrabold text-forest">Clear</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Audience({ t }) {
  return (
    <section className="px-5 py-20 md:px-8" id="solution">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.audience.eyebrow} title={t.audience.title} />
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {t.audience.cards.map((card, index) => (
            <article key={card.title} className="rounded-3xl border border-forest/10 bg-white p-6 shadow-card">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest">
                {index === 0 ? <Target /> : index === 1 ? <SearchCheck /> : <Layers3 />}
              </div>
              <h3 className="font-display text-xl font-extrabold text-ink">{card.title}</h3>
              <p className="mt-3 leading-7 text-ink/65">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AiTrap({ t }) {
  return (
    <section className="bg-linen px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{t.aiTrap.eyebrow}</p>
          <h2 className="font-display text-3xl font-extrabold leading-tight text-forest md:text-4xl">{t.aiTrap.title}</h2>
          <p className="mt-5 text-lg leading-8 text-ink/65">{t.aiTrap.intro}</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-forest/10 bg-white p-6 shadow-card">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest">
              <Sparkles />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-ink">{t.aiTrap.leftTitle}</h3>
            <ul className="mt-5 space-y-3">
              {t.aiTrap.leftPoints.map((point) => (
                <li key={point} className="flex gap-3 text-sm font-semibold text-ink/60">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ink/25" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-forest bg-forest p-6 text-white shadow-soft">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-solar text-ink">
              <Target />
            </div>
            <h3 className="font-display text-2xl font-extrabold">{t.aiTrap.rightTitle}</h3>
            <ul className="mt-5 space-y-3">
              {t.aiTrap.rightPoints.map((point) => (
                <li key={point} className="flex gap-3 text-sm font-semibold text-white/80">
                  <CheckCircle2 className="shrink-0 text-solar" size={18} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Delegate({ t }) {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div className="order-2 lg:order-1">
          <div className="mx-auto max-w-[620px] rounded-[2rem] border border-forest/10 bg-white p-5 shadow-soft md:p-6">
            <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
              <div className="rounded-3xl border border-red-100 bg-red-50/80 p-5">
                <div className="mb-4 inline-flex rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-red-700">
                  {t.delegate.trapTitle}
                </div>
                <div className="space-y-3">
                  {t.delegate.trapItems.map((item, index) => {
                    const Icon = [Sparkles, MonitorSmartphone, LineChart, SearchCheck, Gauge][index];
                    return (
                      <div key={item} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
                        <Icon className="shrink-0 text-red-500" size={18} />
                        <span className="text-sm font-bold text-ink/70">{item}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-bold leading-6 text-red-700">
                  - Thời gian, năng lượng, tập trung
                </p>
              </div>
              <div className="flex items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white shadow-card md:h-full md:min-h-12 md:w-12">
                  <ArrowRight size={22} />
                </div>
              </div>
              <div className="rounded-3xl border border-forest/10 bg-mint p-5">
                <div className="mb-4 inline-flex rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-forest">
                  {t.delegate.focusTitle}
                </div>
                <div className="rounded-3xl bg-forest p-5 text-white">
                  <p className="font-display text-2xl font-extrabold leading-tight">{t.delegate.focusItems[0]}</p>
                  <p className="mt-2 text-sm font-semibold text-sage">Your highest-value work</p>
                </div>
                <div className="mt-4 space-y-3">
                  {t.delegate.focusItems.slice(1).map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
                      <CheckCircle2 className="shrink-0 text-forest" size={18} />
                      <span className="text-sm font-bold text-ink/70">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 rounded-3xl border border-forest/10 bg-ink p-4 text-white">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-sage">{t.delegate.handoffTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {t.delegate.systemItems.map((item) => (
                    <span key={item} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white/80">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{t.delegate.eyebrow}</p>
          <h2 className="font-display text-3xl font-extrabold leading-tight text-forest md:text-4xl">{t.delegate.title}</h2>
          <p className="mt-5 text-lg leading-8 text-ink/65">{t.delegate.body}</p>
          <p className="mt-4 text-lg leading-8 text-ink/65">{t.delegate.support}</p>
        </div>
      </div>
    </section>
  );
}

function Framework({ t }) {
  return (
    <section className="bg-mint px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.framework.eyebrow} title={t.framework.title} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {t.framework.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <div key={item.title} className="rounded-3xl border border-forest/10 bg-mist p-6">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-forest text-white">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-extrabold text-forest">{item.title}</h3>
                <p className="mt-3 leading-7 text-ink/65">{item.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Proof({ t }) {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-soft">
            <div className="relative">
              <img
                src="/khuong-portrait.jpg"
                alt="Ngô Văn Khương"
                className="h-[360px] w-full object-cover object-[32%_42%]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent p-6 pt-24">
                <p className="font-display text-3xl font-extrabold text-white">{t.proof.name}</p>
                <p className="mt-1 text-sm font-bold text-sage">{t.proof.role}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-mint p-4">
              <div className="rounded-2xl bg-white p-5">
                <p className="font-display text-4xl font-extrabold text-forest">{t.proof.stat1}</p>
                <p className="mt-1 text-sm font-bold leading-5 text-ink/55">{t.proof.stat1Label}</p>
              </div>
              <div className="rounded-2xl bg-forest p-5">
                <p className="font-display text-4xl font-extrabold text-solar">{t.proof.stat2}</p>
                <p className="mt-1 text-sm font-bold leading-5 text-white/70">{t.proof.stat2Label}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{t.proof.eyebrow}</p>
          <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-forest md:text-4xl">{t.proof.title}</h2>
          <div className="mt-8 space-y-4">
            {t.proof.bullets.map((item) => (
              <div key={item} className="flex gap-4 rounded-3xl border border-forest/10 bg-white p-5 shadow-card">
                <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-forest">
                  <CheckCircle2 size={19} />
                </div>
                <p className="text-lg leading-8 text-ink/70">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {["Software architecture", "GA4 tracking", "Marketing execution"].map((item) => (
              <span key={item} className="rounded-full border border-forest/10 bg-mint px-4 py-2 text-sm font-extrabold text-forest">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy({ t }) {
  return (
    <section className="bg-linen px-5 py-20 md:px-8" id="case-study">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.caseStudy.eyebrow} title={t.caseStudy.title} />
        <p className="mx-auto mt-5 max-w-3xl text-center text-lg leading-8 text-ink/65">{t.caseStudy.intro}</p>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead className="bg-forest text-white">
                  <tr>
                    {t.caseStudy.headers.map((header) => (
                      <th key={header} className="px-5 py-4 text-sm font-extrabold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.caseStudy.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-forest/10 last:border-0">
                      {row.map((cell, index) => (
                        <td key={cell} className={`px-5 py-4 text-sm ${index === 3 ? "font-extrabold text-forest" : "text-ink/70"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="bg-mint px-5 py-4 text-center text-sm font-bold text-forest">{t.caseStudy.summary}</p>
          </div>
          <div className="rounded-3xl border border-forest/10 bg-white p-5 shadow-card">
            <img src="/reference-screen.png" alt="Original portfolio reference screen" className="h-[420px] w-full rounded-2xl object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing({ t }) {
  return (
    <section className="overflow-hidden bg-ink px-5 py-20 text-white md:px-8" id="services">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-sage">{t.pricing.eyebrow}</p>
          <h2 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">{t.pricing.title}</h2>
        </div>
        <div className="relative mx-auto mt-10 max-w-4xl rounded-[2rem] border-[10px] border-solar bg-[#9a622d] px-6 py-8 text-center shadow-soft">
          <p className="text-xl font-extrabold text-white">{t.pricing.bannerKicker}</p>
          <p className="mt-2 font-display text-3xl font-extrabold leading-tight text-solar drop-shadow md:text-5xl">
            {t.pricing.bannerTitle}
          </p>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-lg font-semibold leading-8 text-white/70">{t.pricing.note}</p>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {t.pricing.items.map((item, index) => (
            <article key={item.title} className={`relative flex min-h-[560px] flex-col overflow-hidden rounded-2xl border p-6 shadow-card ${index === 0 ? "border-solar/60 bg-white/10" : index === 1 ? "border-white/15 bg-white/[0.07]" : "border-white/15 bg-white/[0.12]"}`}>
              <div className={`absolute inset-0 -z-0 ${index === 0 ? "bg-gradient-to-br from-forest/80 via-forest/40 to-transparent" : index === 1 ? "bg-gradient-to-br from-purple-900/40 to-transparent" : "bg-gradient-to-br from-solar/10 to-transparent"}`} />
              <div className="relative flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className={`inline-flex rounded-lg px-3 py-2 text-sm font-extrabold ${index === 0 ? "bg-green-500 text-white" : index === 1 ? "bg-purple-700 text-white" : "bg-blue-800 text-white"}`}>
                    {item.phase}
                  </div>
                  <div className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-sage">
                    {item.expected} {t.pricing.slotSuffix}
                  </div>
                </div>
                <div className="mt-7 rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm font-extrabold text-white/65">{index === 2 ? "Giá chính thức" : t.pricing.priceLabel}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <p className="font-display text-4xl font-extrabold leading-none text-solar xl:text-5xl">{item.price}</p>
                    {item.discount && <span className="rounded-lg bg-green-500 px-2.5 py-1.5 text-sm font-extrabold text-white">{item.discount}</span>}
                  </div>
                  {item.discount && <p className="mt-3 text-sm font-bold text-white/45 line-through">{t.pricing.originalPrice}</p>}
                </div>
                <div className="mt-5 inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-sage">
                  {item.badge}
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-white">{item.title}</h3>
                <p className="mt-4 leading-7 text-white/72">{item.body}</p>
                <ul className="mt-6 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm font-bold">
                      <CheckCircle2 size={18} className={index === 0 ? "text-solar" : "text-leaf"} />
                      <span className="text-white/90">{point}</span>
                    </li>
                  ))}
                </ul>
                <a className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold transition ${index === 0 ? "bg-solar text-ink hover:bg-white" : "bg-forest text-white hover:bg-leaf"}`} href={CONTACT.zalo} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} />
                  {index === 0 ? t.nav.cta : "Zalo"}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process({ t }) {
  return (
    <section className="bg-mint px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {t.process.steps.map((step, index) => (
            <div key={step} className="rounded-3xl border border-forest/10 bg-mist p-6">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-forest font-display text-lg font-extrabold text-white">
                {index + 1}
              </div>
              <p className="leading-7 text-ink/70">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ t }) {
  return (
    <section className="px-5 py-20 md:px-8" id="contact">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink p-8 text-white shadow-soft md:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-sage">{t.contact.eyebrow}</p>
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-5xl">{t.contact.title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">{t.contact.body}</p>
          </div>
          <div className="grid gap-3">
            <a className="inline-flex items-center justify-center gap-3 rounded-full bg-solar px-6 py-4 text-sm font-extrabold text-ink transition hover:bg-white" href={CONTACT.zalo} target="_blank" rel="noreferrer">
              <MessageCircle size={20} />
              {t.contact.zalo}
              <ExternalLink size={17} />
            </a>
            <a className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-white/15" href={CONTACT.phoneHref}>
              <Phone size={20} />
              {t.contact.phone}: {CONTACT.phoneDisplay}
            </a>
            <a className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-white/15" href={CONTACT.email}>
              <Mail size={20} />
              {t.contact.email}: {CONTACT.emailDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [language, setLanguage] = useLanguage();
  const t = useMemo(() => translations[language], [language]);

  return (
    <div className="min-h-screen bg-mist font-body text-ink">
      <Navbar t={t} language={language} setLanguage={setLanguage} />
      <main>
        <Hero t={t} />
        <Audience t={t} />
        <AiTrap t={t} />
        <Delegate t={t} />
        <Framework t={t} />
        <Proof t={t} />
        <CaseStudy t={t} />
        <Pricing t={t} />
        <Process t={t} />
        <Contact t={t} />
      </main>
      <footer className="border-t border-forest/10 px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-ink/60 md:flex-row">
          <p className="font-display font-extrabold text-forest">Ngô Văn Khương | Conversion Website</p>
          <p>{t.footer}</p>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
