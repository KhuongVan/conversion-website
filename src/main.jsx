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
      services: "Dịch vụ",
      contact: "Liên hệ",
      cta: "Tư vấn qua Zalo",
    },
    hero: {
      eyebrow: "Conversion Website cho chuyên gia",
      title: "Website chuyên nghiệp giúp chuyên gia biến uy tín thành khách hàng tiềm năng.",
      body:
        "Tôi kết hợp 5+ năm nền tảng IT với digital marketing thực chiến để xây website không chỉ đẹp, mà còn rõ thông điệp, có tracking, CTA và luồng chuyển đổi.",
      primary: "Tư vấn qua Zalo",
      secondary: "Xem cách tôi làm",
      trust: ["IT background 5+ năm", "Hiểu funnel & ads", "Thiết kế để tạo lead"],
      metricLabel: "Website goal",
      metricValue: "Trust → Lead",
    },
    audience: {
      eyebrow: "Dành cho ai",
      title: "Nếu bạn bán chuyên môn, website cần làm rõ giá trị của bạn trong vài giây đầu.",
      cards: [
        {
          title: "Coach, trainer, consultant",
          body: "Cần một nơi thể hiện chuyên môn, case study và lời mời tư vấn thật rõ.",
        },
        {
          title: "Solopreneur / Người kinh doanh chuyên môn",
          body: "Bạn có chuyên môn tốt nhưng cần website giúp khách hiểu giá trị, tin tưởng và chủ động liên hệ.",
        },
      ],
    },
    framework: {
      eyebrow: "Framework",
      title: "Một website chuyển đổi tốt không bắt đầu từ giao diện. Nó bắt đầu từ quyết định kinh doanh.",
      items: [
        {
          title: "Messaging",
          body: "Định vị khách hàng, vấn đề, lời hứa và lý do tin tưởng.",
        },
        {
          title: "UX & CTA",
          body: "Sắp xếp nội dung để người xem đi từ chú ý, tin tưởng đến hành động.",
        },
        {
          title: "Tracking",
          body: "Chuẩn bị nền tảng đo lường cho ads, analytics và tối ưu sau khi launch.",
        },
        {
          title: "Performance",
          body: "Code gọn, responsive tốt, dễ deploy và dễ phát triển tiếp.",
        },
      ],
    },
    proof: {
      eyebrow: "Lợi thế khác biệt",
      title: "Tôi không chỉ làm giao diện. Tôi hiểu cả phần kỹ thuật phía sau và logic marketing phía trước.",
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
      title: "Tư duy chuyển đổi được kiểm chứng bằng dữ liệu marketing thực chiến.",
      intro:
        "Một phần dữ liệu từ chiến dịch Facebook Ads cho Happy Art cho thấy cách tôi tiếp cận lead generation bằng ngân sách nhỏ, thông điệp rõ và theo dõi kết quả sát sao.",
      rows: [
        ["Tuyển sinh hè 2025", "349.811đ / 5.944", "16.062", "26 leads"],
        ["Combo khuyến mãi", "316.827đ / 5.925", "14.760", "19 leads"],
        ["Học thử miễn phí", "478.570đ / 9.610", "25.978", "15 leads"],
      ],
      summary: "~1.1 triệu ngân sách -> 27.000+ reach -> 60+ tin nhắn lead tiềm năng",
      headers: ["Chiến dịch", "Chi tiêu / Reach", "Lượt xem", "Lead"],
    },
    services: {
      eyebrow: "Dịch vụ",
      title: "Ba cách tôi có thể giúp website của bạn tạo niềm tin và lead tốt hơn.",
      items: [
        {
          title: "Landing page chuyên gia",
          body: "Một trang bán chuyên môn rõ ràng cho coach, consultant, trainer hoặc freelancer.",
          points: ["Thông điệp & CTA", "UI responsive", "Cấu trúc lead"],
        },
        {
          title: "Website dịch vụ chuyển đổi",
          body: "Website nhiều section cho doanh nghiệp dịch vụ cần giới thiệu, chứng minh năng lực và nhận liên hệ.",
          points: ["Service pages", "Case study blocks", "Tracking-ready"],
        },
        {
          title: "Audit & tối ưu website",
          body: "Xem lại website hiện có để cải thiện copy, UX, CTA, tracking và tốc độ.",
          points: ["Conversion audit", "UX review", "Action checklist"],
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
      eyebrow: "Bắt đầu",
      title: "Muốn website của bạn tạo niềm tin và có lead tốt hơn?",
      body:
        "Nhắn tôi qua Zalo hoặc gọi trực tiếp. Tôi sẽ giúp bạn nhìn lại offer, khách hàng mục tiêu và cấu trúc website phù hợp nhất.",
      zalo: "Tư vấn qua Zalo",
      phone: "Gọi trực tiếp",
      email: "Gửi email",
    },
    footer: "Conversion-focused website for experts and service businesses.",
  },
  en: {
    nav: {
      solution: "Solution",
      caseStudy: "Case study",
      services: "Services",
      contact: "Contact",
      cta: "Message me on Zalo",
    },
    hero: {
      eyebrow: "Conversion Website for Experts",
      title: "Professional websites that turn expertise into qualified leads.",
      body:
        "I combine 5+ years of IT experience with hands-on digital marketing to build websites that are not only polished, but clear in messaging, tracking-ready, CTA-led, and conversion-focused.",
      primary: "Message me on Zalo",
      secondary: "See my approach",
      trust: ["5+ years IT background", "Funnel & ads thinking", "Designed for lead generation"],
      metricLabel: "Website goal",
      metricValue: "Trust → Lead",
    },
    audience: {
      eyebrow: "Who it is for",
      title: "If you sell expertise, your website needs to make your value clear in the first few seconds.",
      cards: [
        {
          title: "Coaches, trainers, consultants",
          body: "You need a place that shows your expertise, proof, and consultation offer clearly.",
        },
        {
          title: "Solopreneurs selling expertise",
          body: "You have strong expertise and need a website that makes your value clear, builds trust, and invites the right clients to reach out.",
        },
      ],
    },
    framework: {
      eyebrow: "Framework",
      title: "A strong conversion website does not start with visuals. It starts with business decisions.",
      items: [
        {
          title: "Messaging",
          body: "Clarify the audience, problem, promise, and reasons to believe.",
        },
        {
          title: "UX & CTA",
          body: "Structure content so visitors move from attention to trust to action.",
        },
        {
          title: "Tracking",
          body: "Prepare measurement foundations for ads, analytics, and post-launch optimization.",
        },
        {
          title: "Performance",
          body: "Clean code, responsive layouts, easy deployment, and room to grow.",
        },
      ],
    },
    proof: {
      eyebrow: "Differentiator",
      title: "I do not just design screens. I understand the technical layer behind them and the marketing logic in front of them.",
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
      title: "Conversion thinking backed by real marketing data.",
      intro:
        "A sample from Facebook Ads work for Happy Art shows how I approach lead generation with modest budgets, clear messaging, and close performance tracking.",
      rows: [
        ["Summer enrollment 2025", "349,811 VND / 5,944", "16,062", "26 leads"],
        ["Promotion combo", "316,827 VND / 5,925", "14,760", "19 leads"],
        ["Free trial class", "478,570 VND / 9,610", "25,978", "15 leads"],
      ],
      summary: "~1.1M VND spend -> 27,000+ reach -> 60+ potential lead messages",
      headers: ["Campaign", "Spend / Reach", "Views", "Leads"],
    },
    services: {
      eyebrow: "Services",
      title: "Three ways I can help your website build trust and generate better leads.",
      items: [
        {
          title: "Expert landing page",
          body: "A focused page for coaches, consultants, trainers, or freelancers selling expertise.",
          points: ["Messaging & CTA", "Responsive UI", "Lead structure"],
        },
        {
          title: "Conversion service website",
          body: "A structured service website for businesses that need to explain, prove, and convert.",
          points: ["Service pages", "Case study blocks", "Tracking-ready"],
        },
        {
          title: "Website audit & optimization",
          body: "Review your current website to improve copy, UX, CTA, tracking, and speed.",
          points: ["Conversion audit", "UX review", "Action checklist"],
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
      eyebrow: "Start",
      title: "Want your website to build trust and generate better leads?",
      body:
        "Message me on Zalo or call directly. I will help you review your offer, audience, and the right website structure.",
      zalo: "Message me on Zalo",
      phone: "Call directly",
      email: "Send email",
    },
    footer: "Conversion-focused website for experts and service businesses.",
  },
};

const icons = [Target, MonitorSmartphone, LineChart, Gauge];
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
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">Live funnel</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-white/60">{t.hero.metricLabel}</p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-sage">{t.hero.metricValue}</p>
                </div>
                <div className="rounded-2xl bg-solar p-5 text-ink">
                  <p className="text-sm font-bold opacity-70">CTA clarity</p>
                  <p className="mt-2 font-display text-3xl font-extrabold">High</p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {[84, 66, 92].map((width, index) => (
                  <div key={width} className="rounded-full bg-white/10 p-1">
                    <div className="h-3 rounded-full bg-sage" style={{ width: `${width}%` }} />
                  </div>
                ))}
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

function Framework({ t }) {
  return (
    <section className="bg-mint px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.framework.eyebrow} title={t.framework.title} />
        <div className="mt-12 grid gap-5 lg:grid-cols-4">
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
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] bg-forest p-8 text-white shadow-soft">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-sage">{t.proof.eyebrow}</p>
          <h2 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">{t.proof.title}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-5">
              <p className="font-display text-5xl font-extrabold text-sage">{t.proof.stat1}</p>
              <p className="mt-2 text-white/70">{t.proof.stat1Label}</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-5">
              <p className="font-display text-5xl font-extrabold text-solar">{t.proof.stat2}</p>
              <p className="mt-2 text-white/70">{t.proof.stat2Label}</p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          {t.proof.bullets.map((item) => (
            <div key={item} className="flex gap-4 rounded-3xl border border-forest/10 bg-white p-5 shadow-card">
              <CheckCircle2 className="mt-1 shrink-0 text-leaf" />
              <p className="text-lg leading-8 text-ink/70">{item}</p>
            </div>
          ))}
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

function Services({ t }) {
  return (
    <section className="px-5 py-20 md:px-8" id="services">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {t.services.items.map((item, index) => (
            <article key={item.title} className={`rounded-3xl border p-6 shadow-card ${index === 1 ? "border-forest bg-forest text-white" : "border-forest/10 bg-white text-ink"}`}>
              <div className={`mb-5 grid h-12 w-12 place-items-center rounded-2xl ${index === 1 ? "bg-solar text-ink" : "bg-mint text-forest"}`}>
                {index === 0 ? <MonitorSmartphone /> : index === 1 ? <Zap /> : <SearchCheck />}
              </div>
              <h3 className="font-display text-2xl font-extrabold">{item.title}</h3>
              <p className={`mt-3 leading-7 ${index === 1 ? "text-white/75" : "text-ink/65"}`}>{item.body}</p>
              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 size={18} className={index === 1 ? "text-solar" : "text-leaf"} />
                    {point}
                  </li>
                ))}
              </ul>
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
        <Framework t={t} />
        <Proof t={t} />
        <CaseStudy t={t} />
        <Services t={t} />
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
