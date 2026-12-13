import { useState, useEffect, useRef } from "react";

// ─── ICONS ──────────────────────────────────────────────────────────────
const I = {
  Sun: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Moon: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Ext: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  Right: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  Left: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
  Monitor: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  Sparkles: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"/></svg>,
  Tag: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  Mail: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  IG: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  TT: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>,
  Discord: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.27 5.33A19.92 19.92 0 0 0 15.73 4a.08.08 0 0 0-.08.04 13.9 13.9 0 0 0-.61 1.26 18.42 18.42 0 0 0-5.5-.02A12.76 12.76 0 0 0 8.9 4.04.08.08 0 0 0 8.82 4a19.85 19.85 0 0 0-4.54 1.33.07.07 0 0 0-.03.03C1.16 9.82.36 14.19.8 18.51a.08.08 0 0 0 .03.06 20.07 20.07 0 0 0 5.99 2.98.08.08 0 0 0 .08-.03 14.08 14.08 0 0 0 1.23-1.98.08.08 0 0 0-.04-.1 13.22 13.22 0 0 1-1.88-.9.08.08 0 0 1 0-.12c.13-.09.25-.19.37-.28a.07.07 0 0 1 .08-.01c3.93 1.77 8.18 1.77 12.07 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.28a.08.08 0 0 1 0 .12c-.6.35-1.23.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.23 1.98a.08.08 0 0 0 .08.03 20 20 0 0 0 6-2.98.08.08 0 0 0 .03-.06c.52-5.3-.87-9.63-3.69-13.6a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.4 0-1.33.95-2.4 2.16-2.4 1.21 0 2.18 1.08 2.16 2.4 0 1.32-.95 2.4-2.16 2.4zm7.97 0c-1.18 0-2.16-1.08-2.16-2.4 0-1.33.96-2.4 2.16-2.4 1.22 0 2.18 1.08 2.16 2.4 0 1.32-.94 2.4-2.16 2.4z"/></svg>,
  Heart: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  Check: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  X: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Star: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Handshake: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 17a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v0a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z"/><path d="M14 14a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v0a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z"/><path d="M17 11a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v0a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z"/><path d="M20 8a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v0a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z"/><path d="M2 12l5-5 3 3"/><path d="M22 12l-5-5-3 3"/></svg>,
  Users: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  MapPin: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Clock: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Eye: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  BarChart: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>,
  Globe: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  MsgBox: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  Send: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Play: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  Bookmark: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  Share: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
};

// ─── ANIMATED COUNTER ───────────────────────────────────────────────────
function useCountUp(target, duration = 1800, delay = 200) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const t = setTimeout(() => {
      const s = performance.now();
      const step = (now) => {
        const p = Math.min((now - s) / duration, 1);
        const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        setCount(Math.floor(e * target));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(t);
  }, [target, duration, delay]);
  return count;
}

function fmt(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toString();
}

function AnimStat({ value, label, delay = 200, icon, sub }) {
  const c = useCountUp(value, 2000, delay);
  return (
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {icon && <span style={{ display: "flex", color: "var(--text-tertiary)" }}>{icon}</span>}
        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.03em", fontFamily: "'JetBrains Mono', monospace" }}>{fmt(c)}</span>
      </div>
      <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontWeight: 500 }}>{label}</span>
      {sub && <span style={{ fontSize: 10, color: "var(--text-tertiary)", opacity: 0.7 }}>{sub}</span>}
    </div>
  );
}

// ─── DATA ───────────────────────────────────────────────────────────────
const CREATOR = {
  name: "Richard Rutko",
  handle: "@byexosi",
  displayName: "Exosi",
  location: "Latvia",
  experience: "7 months",
  reviews: "125+",
  bio: "Hi, I'm byexosi — a content creator on TikTok and Instagram, focused on PC setups and unboxings. I share clean, aesthetic videos of my desk, gear, and upgrades — everything from peripherals to full setup vibes.",
  socials: [
    { name: "TikTok", icon: "TT", url: "https://tiktok.com/@byexosi", handle: "@byexosi", followers: "17.6K", extra: "1.2M likes" },
    { name: "Instagram", icon: "IG", url: "https://instagram.com/byex0si", handle: "@byex0si", followers: "7.3K", extra: "796K reached" },
    { name: "Email", icon: "Mail", url: "mailto:marketing@byexosi.com", handle: "marketing@byexosi.com" },
    { name: "Discord", icon: "Discord", url: "https://discord.gg/RyrkkjTUdC", handle: "Community" },
  ],
};

// Instagram analytics (from screenshots — last 30 days: 15 Jan - 13 Feb)
const IG_STATS = {
  views: 1884356,
  reached: 796809,
  reachedGrowth: "+106.6%",
  reels: "90.2%",
  posts: "7.5%",
  stories: "2.3%",
  followersViews: "6.9%",
  nonFollowersViews: "93.1%",
  topAge: "18-24 (42.5%)",
  secondAge: "25-34 (39.6%)",
  profileActivity: 10272,
  profileActivityGrowth: "+7.2%",
  profileVisits: 9556,
  externalLinkTaps: 716,
  linkTapsGrowth: "+32.3%",
  topCities: ["Ulaanbaatar", "Istanbul"],
};

// TikTok analytics (from screenshots — 60 days: Dec 15 2025 - Feb 12 2026)
const TT_STATS = {
  postViews: 2800000,
  profileViews: 24000,
  likes: 135000,
  comments: 2301,
  shares: 5741,
  topAge: "25-34 (44.2%)",
  secondAge: "18-24 (41.3%)",
  topCountries: ["Russia 7.4%", "Poland 6.8%", "Brazil 4.8%", "US 4.5%", "Romania 4.1%", "Ukraine 4.0%"],
  peakTime: "Friday, 12am-1am",
};

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "pc", label: "PC Build" },
  { id: "monitor", label: "Monitor" },
  { id: "audio", label: "Audio" },
  { id: "lighting", label: "Lighting" },
  { id: "mounts", label: "Mounts" },
  { id: "accessories", label: "Accessories" },
];

const MY_GEAR = [
  // ── PC BUILD ──
  { id: "pc-1", name: "Intel Core i9-11900K", category: "pc", badge: "CPU",
    verdict: "High-end 11th gen Intel. Handles everything from gaming to content workloads without breaking a sweat.",
    goodFor: ["Gaming", "Multitasking", "Content creation"], notFor: ["Power efficiency builds", "Budget builds"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4cvqXrb" ,
    image: "/img/ac1d5689e8.webp"},
  { id: "pc-2", name: "ASUS ROG Strix GeForce RTX 4070", category: "pc", badge: "GPU",
    verdict: "Solid 1440p GPU with DLSS 3.0. Runs everything maxed out at high refresh rates.",
    goodFor: ["1440p gaming", "Content creation", "Ray tracing"], notFor: ["4K ultra gaming", "Budget builds"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4qB8OM8" ,
    image: "/img/a90c62f004.webp"},
  { id: "pc-3", name: "ROG Strix Z590-F Gaming WiFi", category: "pc", badge: "Motherboard",
    verdict: "Feature-packed Z590 board with WiFi 6, great VRMs, and solid BIOS for overclocking.",
    goodFor: ["11th gen Intel", "Overclocking", "WiFi 6 built-in"], notFor: ["Budget builds", "mATX cases"] ,
    image: "/img/772e9f7f47.webp"},
  { id: "pc-4", name: "G.SKILL Trident Z RGB DDR4 16GB 4000MT/s", category: "pc", badge: "RAM",
    verdict: "Fast XMP DDR4 kit with great RGB. Runs perfectly at rated speeds with Z590.",
    goodFor: ["High speed gaming", "RGB builds", "XMP compatibility"], notFor: ["32GB+ workloads", "DDR5 platforms"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4riS6ST" ,
    image: "/img/30a8d55156.webp"},
  { id: "pc-5", name: "Samsung 990 PRO 2TB", category: "pc", badge: "SSD",
    verdict: "Top-tier Gen 4 NVMe. Blazing fast reads/writes for games and large video files.",
    goodFor: ["Game storage", "Video editing", "Fast boot times"], notFor: ["Budget builds", "Basic office use"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4aVxkSv" ,
    image: "/img/17877a577b.webp"},
  { id: "pc-6", name: "ASUS ROG Loki SFX-L 1000W Platinum", category: "pc", badge: "PSU",
    verdict: "Compact SFX-L form factor with 1000W Platinum efficiency. Perfect for SFF builds with beefy GPUs.",
    goodFor: ["SFF builds", "High-end GPUs", "Platinum efficiency"], notFor: ["ATX-only cases", "Budget builds"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4qFtqTA" ,
    image: "/img/8f521e2a03.webp"},
  { id: "pc-7", name: "Lian Li V2 Mini", category: "pc", badge: "Case",
    verdict: "Compact ITX/mATX case with excellent airflow and clean design. My favorite SFF case.",
    goodFor: ["Clean SFF builds", "Great airflow", "Compact desks"], notFor: ["Full ATX boards", "Lots of HDDs"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4aPbFMB" ,
    image: "/img/f414f6f03c.webp"},
  { id: "pc-8", name: "TRYX Panorama 360 ARGB AiO", category: "pc", badge: "Cooler",
    verdict: "360mm AiO with a panoramic display on the pump head. Keeps the i9 cool and looks insane.",
    goodFor: ["High TDP CPUs", "RGB showcase", "Display customization"], notFor: ["Small cases", "Budget builds"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4bW37Vk" ,
    image: "/img/d3cebe376c.webp"},
  { id: "pc-9", name: "Lian Li Uni Fan SL V2 120mm", category: "pc", badge: "Fans",
    verdict: "Daisy-chainable fans with great static pressure and RGB. Clean cable management built in.",
    goodFor: ["Clean builds", "RGB uniformity", "Easy cable management"], notFor: ["Ultra-budget builds", "Max static pressure"] ,
    image: "/img/2cb570a401.webp"},
  // ── PERIPHERALS ──
  { id: "g-1", name: "Fosi Audio IM4", category: "audio", badge: "Audio Interface", 
    image: "https://s.yimg.com/ny/api/res/1.2/9uZOACxe4ibAP0wAMv7IuA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTU0MDtjZj13ZWJw/https://media.zenfs.com/en/t3_620/16d937e32abd092c4af9a088ddf8874e",
    verdict: "Compact desktop DAC/AMP that powers my entire audio chain. Clean sound, solid build for the price.",
    goodFor: ["Desktop audio setup", "Headphone + speaker switching", "Budget audiophile"],
    notFor: ["XLR mic input needed", "Portable use"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/3ZCueNW" },
  { id: "g-2", name: "Elgato Wave DX", category: "audio", badge: "Main Mic",
    image: "https://res.cloudinary.com/elgato-pwa/image/upload/q_auto,f_auto/f_auto/q_auto/v1770653359/Products/10MAH9901/above-the-fold/ATF/Wave_DX_ATF_Mobile_06.jpg",
    verdict: "Dynamic XLR mic that sounds incredible for content. Rejects background noise like a champ.",
    goodFor: ["Content creation", "Streaming", "Noisy environments"],
    notFor: ["ASMR / ultra-sensitive recording", "USB-only setups"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/40952i2" },
  { id: "g-3", name: "Elgato Wave Mic Arm LP", category: "mounts", badge: "Mic Arm",
    image: "https://res.cloudinary.com/elgato-pwa/image/upload/v1739199818/Products/10AAN9901/Rev%204/ATF/Mic_Arm_LP_Black_ATF_02.jpg",
    verdict: "Low-profile mic arm that stays out of your camera frame. Clean desk aesthetic, smooth movement.",
    goodFor: ["Clean desk setups", "On-camera creators", "Low-profile mounting"],
    notFor: ["Heavy microphones", "High boom positioning"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4qB4bSc" },
  { id: "g-4", name: "Elgato XLR Cable", category: "audio", badge: "Cable",
    image: "https://res.cloudinary.com/elgato-pwa/image/upload/q_auto,f_auto/v1676209683/Products/10CAL9901/above-the-fold/desktop/xlr-cable-abf-desktop-02_udgzel.jpg",
    verdict: "Clean braided XLR cable that matches the Elgato ecosystem perfectly. No interference, solid connectors.",
    goodFor: ["Elgato audio chain", "Clean cable management", "Reliable connection"],
    notFor: ["Long distance runs", "Budget builds"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4avAiN5" },
  { id: "g-5", name: "Neewer NL192B", category: "lighting", badge: "Key Light",
    image: "https://uk.neewer.com/cdn/shop/files/2_803fe5f7-bce3-4d0e-8293-3ffb21a6713e.jpg?v=1763022719&width=1600",
    verdict: "Bi-color LED panel with great output for the price. Perfect for desk content lighting.",
    goodFor: ["Content lighting", "Bi-color temperature", "Budget-friendly"],
    notFor: ["App control needed", "Ultra-compact setups"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4kzatjO" },
  { id: "g-6", name: "Multibrackets M-3262", category: "mounts", badge: "Monitor Arm",
    image: "https://www.rdveikals.lv/images/midi/df67620fbd694928d7a49627f720ced3.jpg",
    verdict: "Gas spring monitor arm with smooth movement. Frees up desk space and looks clean.",
    goodFor: ["Single monitor setups", "Height adjustability", "Desk space saving"],
    notFor: ["Ultra-heavy monitors", "Dual monitor needs"],
    ctaLabel: "View Product", ctaUrl: "https://products.multibrackets.com/en/desktop-display-mounts/vesa-gas-lift-arm/m-deskmount-gas-spring-single-black" },
  { id: "g-7", name: "Elgato Wave XLR", category: "audio", badge: "XLR Interface",
    image: "https://res.cloudinary.com/elgato-pwa/image/upload/q_auto,f_auto/f_auto/q_auto/v1770651828/Products/10MAG9901/above-the-fold/2026/Wave_XLR_ATF_02.jpg",
    verdict: "All-in-one XLR audio interface. Capacitive mute, headphone mix, and Elgato software integration.",
    goodFor: ["XLR mic users", "Streamers", "Elgato ecosystem"],
    notFor: ["Multi-input recording", "Instrument recording"],
    ctaLabel: "View Product", ctaUrl: "https://www.elgato.com/eu/en/p/wave-xlr" },
  { id: "g-8", name: "ASUS ROG Strix XG27ACDNG", category: "monitor", badge: "Main Monitor",
    image: "https://i.rtings.com/assets/products/8DGgxKIu/asus-rog-strix-oled-xg27aqdmg/design-medium.jpg?format=auto",
    verdict: "27\" OLED gaming monitor. Perfect blacks, insane response time, and colors that pop. My daily driver.",
    goodFor: ["Competitive gaming", "Content creation", "OLED lovers"],
    notFor: ["Burn-in worriers", "Budget setups"],
    ctaLabel: "Buy on Amazon", ctaUrl: "https://amzn.to/4qGGKqK" },
  { id: "g-9", name: "PeakZooc MagSafe Phone Stand", category: "accessories", badge: "Phone Mount",
    image: "https://judgeme.imgix.net/peakzooc/1767150525__1__rdUbibXc__phone_stand_3__original.webp?auto=format&w=1024",
    verdict: "MagSafe phone arm for desk. Perfect for monitoring chat, phone cam angles, or just keeping your phone visible.",
    goodFor: ["Desk phone mounting", "Content creators", "MagSafe iPhones"],
    notFor: ["Non-MagSafe phones", "Heavy phone cases"],
    ctaLabel: "View Product", ctaUrl: "https://peakzooc.com/products/peakzooc-magsafe-phone-stand?variant=50411030937906" },
];

const AI_PICKS = [
  { id: "ai-mouse-1", name: "Logitech G Pro X Superlight 2", category: "mice",
    reason: "Based on your preference for lightweight FPS mice", price: "$159", rating: 4.8,
    verdict: "The gold standard for wireless competitive mice. 60g, flawless HERO sensor, insane battery.",
    goodFor: ["Wireless FPS", "All grip styles", "Esports-level tracking"], notFor: ["Those who want extra buttons", "Wired purists"],
    ctaLabel: "Check Price", ctaUrl: "#" },
  { id: "ai-monitor-1", name: "ASUS ROG Swift PG27AQN", category: "monitors",
    reason: "Top-rated 1440p 360Hz for competitive play", price: "$999", rating: 4.7,
    verdict: "If you want the absolute fastest competitive monitor. 360Hz at 1440p is the sweet spot.",
    goodFor: ["Esports pros", "High refresh rate enthusiasts"], notFor: ["Casual gamers", "Budget setups"],
    ctaLabel: "Check Price", ctaUrl: "#" },
];

const VIDEOS = [
  { id:"v-1", url:"https://vm.tiktok.com/ZNRfUMVtE/", likes:"128K", views:"3M+", shares:"5K", saves:"18K" },
  { id:"v-2", url:"https://vm.tiktok.com/ZNRfUSe2f/", likes:"14.8K", views:"380K", shares:"947", saves:"2.3K" },
  { id:"v-3", url:"https://vm.tiktok.com/ZNRfUBDac/", likes:"18K", views:"300K", shares:"760+", saves:"2.3K" },
  { id:"v-4", url:"https://vm.tiktok.com/ZNRfUN1XT/", likes:"8K", views:"270K", shares:"243", saves:"1.2K" },
  { id:"v-5", url:"https://vm.tiktok.com/ZNRfUh9wB/", likes:"13.8K", views:"260K", shares:"900+", saves:"2.3K" },
  { id:"v-6", url:"https://vm.tiktok.com/ZNRfUhFbL/", likes:"9K", views:"230K", shares:"575", saves:"1.7K" },
  { id:"v-7", url:"https://vm.tiktok.com/ZNRfUjfjn/", likes:"12.5K", views:"200K", shares:"432", saves:"1.6K" },
  { id:"v-8", url:"https://vm.tiktok.com/ZNRfUa8AB/", likes:"8K", views:"190K", shares:"—", saves:"1.4K" },
  { id:"v-9", url:"https://vm.tiktok.com/ZNRfUy76J/", likes:"8K", views:"190K", shares:"295", saves:"1.2K" },
];

const DEALS = [
  { id: "deal-1",
    brand: "WALLHACK",
    name: "WALLHACK — 10% Off Everything",
    description: "Glass mousepads, cloth mousepads, sleeves, skates and other stuff for perfect fast or control games.",
    code: "EXOSI",
    discount: "10% OFF",
    image: "/img/23179b5d41.webp",
    siteUrl: "https://wallhack.com",
    thanks: "Thanks for supporting me if you use my code!",
  },
  { id: "deal-2",
    brand: "MaxEsport",
    name: "MaxEsport — 5% Off Everything",
    description: "High-end keyboards, mice, switches and accessories for competitive gamers. Premium gear, serious performance.",
    code: "BYEXOSI",
    discount: "5% OFF",
    image: "/img/6b60b53770.webp",
    siteUrl: "https://maxesport.gg/fr/?aff=byexosi",
    thanks: "Thanks for supporting me if you use my code!",
  },
  { id: "deal-3",
    brand: "IQUNIX",
    name: "IQUNIX — 5% Off Any Keyboard",
    description: "Top-tier mechanical keyboards including the EZ60 HE and EV60 HE. Premium build quality and hall-effect switches.",
    code: "EXOSI5",
    discount: "5% OFF",
    image: "/img/97ac096463.webp",
    siteUrl: "https://iqunix.vwa.la/#/influencer",
    thanks: "Thanks for supporting me if you use my code!",
  },
];

// ─── THEME ──────────────────────────────────────────────────────────────
const T = {
  light: {
    bg:"#FFFFFF",bgS:"#F8F8F8",bgT:"#F1F1F1",tx:"#111",txS:"#666",txT:"#999",
    bd:"#E5E5E5",bdL:"#F0F0F0",ac:"#111",acT:"#FFF",
    card:"#FFF",badge:"#F3F3F3",badgeT:"#555",
    ok:"#22C55E",no:"#EF4444",
    dealBg:"#FEF3C7",dealT:"#92400E",
    aiAc:"#8B5CF6",aiBg:"#F5F3FF",
    sh:"0 1px 3px rgba(0,0,0,0.04),0 1px 2px rgba(0,0,0,0.02)",
    shH:"0 4px 12px rgba(0,0,0,0.06),0 1px 3px rgba(0,0,0,0.04)",
  },
  dark: {
    bg:"#0A0A0A",bgS:"#141414",bgT:"#1C1C1C",tx:"#F0F0F0",txS:"#A0A0A0",txT:"#666",
    bd:"#262626",bdL:"#1E1E1E",ac:"#FFF",acT:"#000",
    card:"#141414",badge:"#1E1E1E",badgeT:"#A0A0A0",
    ok:"#22C55E",no:"#EF4444",
    dealBg:"#362E1A",dealT:"#FCD34D",
    aiAc:"#A78BFA",aiBg:"#1A1625",
    sh:"0 1px 3px rgba(0,0,0,0.2),0 1px 2px rgba(0,0,0,0.1)",
    shH:"0 4px 12px rgba(0,0,0,0.3),0 1px 3px rgba(0,0,0,0.15)",
  },
};

const css = (t) => `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap');
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
  :root{--bg:${t.bg};--bgS:${t.bgS};--bgT:${t.bgT};--tx:${t.tx};--txS:${t.txS};--txT:${t.txT};--bd:${t.bd};--bdL:${t.bdL};--ac:${t.ac};--acT:${t.acT};--card:${t.card};--badge:${t.badge};--badgeT:${t.badgeT};--ok:${t.ok};--no:${t.no};--dealBg:${t.dealBg};--dealT:${t.dealT};--aiAc:${t.aiAc};--aiBg:${t.aiBg};--sh:${t.sh};--shH:${t.shH}}
  body,html{font-family:'DM Sans',-apple-system,sans-serif;background:var(--bg);color:var(--tx);-webkit-font-smoothing:antialiased;line-height:1.5}
  @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  .fu{animation:fadeUp .5s ease forwards;opacity:0}
  .fu1{animation-delay:.05s}.fu2{animation-delay:.1s}.fu3{animation-delay:.15s}.fu4{animation-delay:.2s}.fu5{animation-delay:.25s}
  .fi{animation:fadeIn .4s ease forwards}
  .ctn{max-width:540px;margin:0 auto;padding:0 20px;width:100%}
  .imgS{width:72px;height:72px;min-width:72px;background:var(--bgT);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--txT);font-size:10px;font-weight:500;border:1px solid var(--bdL)}
  .imgL{width:100%;aspect-ratio:4/3;background:var(--bgT);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--txT);font-size:13px;font-weight:500;border:1px solid var(--bdL)}
  .mono{font-family:'JetBrains Mono',monospace}
`;

// ─── COMPONENTS ─────────────────────────────────────────────────────────
const Badge = ({ children, style = {} }) => (
  <span style={{ display:"inline-flex",alignItems:"center",fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:6,background:"var(--badge)",color:"var(--badgeT)",letterSpacing:"0.01em",...style }}>{children}</span>
);

const Stars = ({ r }) => (
  <span style={{ display:"inline-flex",alignItems:"center",gap:2 }}>
    <span style={{ color:"#EAB308",display:"flex" }}><I.Star /></span>
    <span className="mono" style={{ fontSize:13,fontWeight:600,color:"var(--tx)" }}>{r}</span>
  </span>
);

const CTA = ({ label, url, v = "primary", small, full }) => {
  const p = v === "primary";
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" style={{
      display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,
      padding:small?"8px 16px":"11px 24px",fontSize:small?13:14,fontWeight:600,
      fontFamily:"'DM Sans',sans-serif",borderRadius:8,
      border:p?"none":"1px solid var(--bd)",background:p?"var(--ac)":"transparent",
      color:p?"var(--acT)":"var(--tx)",textDecoration:"none",cursor:"pointer",
      transition:"all .2s ease",width:full?"100%":"auto",letterSpacing:"-0.01em",
    }}>{label} <I.Ext /></a>
  );
};

const SH = ({ icon, title, count }) => (
  <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:16,paddingBottom:12,borderBottom:"1px solid var(--bdL)" }}>
    <span style={{ color:"var(--txT)" }}>{icon}</span>
    <h2 style={{ fontSize:15,fontWeight:600,letterSpacing:"-0.01em" }}>{title}</h2>
    {count && <span style={{ marginLeft:"auto",fontSize:12,color:"var(--txT)" }}>{count}</span>}
  </div>
);

// ─── PROFILE ────────────────────────────────────────────────────────────
function Profile({ dark }) {
  return (
    <div className="fu fu1" style={{ textAlign:"center",padding:"32px 0 24px" }}>
      {/* Avatar */}
      <div style={{
        width:88,height:88,borderRadius:"50%",border:"2px solid var(--bd)",margin:"0 auto 14px",padding:8,
        overflow:"hidden",background:"transparent",display:"flex",alignItems:"center",justifyContent:"center",
      }}>
        <img src={dark ? "/img/07e073fd09.webp" : "/img/9c179c3247.webp"} alt="Exosi" style={{ width:"100%",height:"100%",objectFit:"contain" }} />
      </div>

      <h1 style={{ fontSize:22,fontWeight:700,letterSpacing:"-0.03em",marginBottom:1 }}>Exosi</h1>
      <p style={{ fontSize:14,color:"var(--txS)",marginBottom:2 }}>Richard Rutko</p>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:6,marginBottom:10 }}>
        <span style={{ display:"flex",color:"var(--txT)" }}><I.MapPin /></span>
        <span style={{ fontSize:12,color:"var(--txT)" }}>Latvia</span>
        <span style={{ color:"var(--bdL)",margin:"0 2px" }}>·</span>
        <span style={{ fontSize:12,color:"var(--txT)" }}>7 months in content</span>
        <span style={{ color:"var(--bdL)",margin:"0 2px" }}>·</span>
        <span style={{ fontSize:12,color:"var(--txT)" }}>125+ reviews</span>
      </div>
      <p style={{ fontSize:14,color:"var(--txS)",maxWidth:400,margin:"0 auto 20px",lineHeight:1.65 }}>
        {CREATOR.bio}
      </p>

      {/* Stats Row */}
      <div style={{ display:"flex",justifyContent:"center",gap:28,marginBottom:20,padding:"16px 0",borderTop:"1px solid var(--bdL)",borderBottom:"1px solid var(--bdL)" }}>
        <AnimStat value={17600} label="TikTok" delay={200} icon={<I.Users />} />
        <AnimStat value={7300} label="Instagram" delay={400} icon={<I.Users />} />
        <AnimStat value={1200000} label="TikTok Likes" delay={600} icon={<I.Heart />} />
      </div>

      {/* Social Buttons */}
      <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
        {CREATOR.socials.map((s) => {
          const Icon = I[s.icon];
          return (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={{
              display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:10,
              border:"1px solid var(--bdL)",background:"var(--card)",textDecoration:"none",
              color:"var(--tx)",transition:"all .2s ease",
            }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--bd)";e.currentTarget.style.background="var(--bgS)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bdL)";e.currentTarget.style.background="var(--card)"}}
            >
              <span style={{ width:36,height:36,borderRadius:8,background:"var(--bgT)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--txS)" }}><Icon /></span>
              <div style={{ flex:1,textAlign:"left" }}>
                <div style={{ fontSize:14,fontWeight:600 }}>{s.name}</div>
                <div className="mono" style={{ fontSize:12,color:"var(--txT)" }}>{s.handle}</div>
              </div>
              {s.followers && (
                <div style={{ textAlign:"right" }}>
                  <div className="mono" style={{ fontSize:13,fontWeight:600 }}>{s.followers}</div>
                  {s.extra && <div style={{ fontSize:10,color:"var(--txT)" }}>{s.extra}</div>}
                </div>
              )}
              <span style={{ color:"var(--txT)" }}><I.Right /></span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

// ─── FILTERS ────────────────────────────────────────────────────────────
function CatFilter({ active, onChange }) {
  return (
    <div style={{ display:"flex",gap:6,overflowX:"auto",paddingBottom:4 }}>
      {CATEGORIES.map(c => (
        <button key={c.id} onClick={()=>onChange(c.id)} style={{
          padding:"6px 14px",fontSize:13,fontWeight:active===c.id?600:400,
          fontFamily:"'DM Sans',sans-serif",borderRadius:8,
          border:active===c.id?"1px solid var(--ac)":"1px solid var(--bd)",
          background:active===c.id?"var(--ac)":"transparent",
          color:active===c.id?"var(--acT)":"var(--txS)",
          cursor:"pointer",whiteSpace:"nowrap",transition:"all .2s ease",
        }}>{c.label}</button>
      ))}
    </div>
  );
}

// ─── CARDS ──────────────────────────────────────────────────────────────
function ProdCard({ item, onClick }) {
  return (
    <button onClick={onClick} style={{
      display:"flex",alignItems:"center",gap:14,padding:12,background:"var(--card)",
      border:"1px solid var(--bdL)",borderRadius:12,cursor:"pointer",width:"100%",
      textAlign:"left",transition:"all .2s ease",boxShadow:"var(--sh)",fontFamily:"'DM Sans',sans-serif",
    }}
      onMouseEnter={e=>{e.currentTarget.style.boxShadow="var(--shH)";e.currentTarget.style.borderColor="var(--bd)"}}
      onMouseLeave={e=>{e.currentTarget.style.boxShadow="var(--sh)";e.currentTarget.style.borderColor="var(--bdL)"}}
    >
      <div className="imgS" style={{ overflow:"hidden" }}>
        {item.image ? (
          <img loading="lazy" decoding="async" src={item.image} alt={item.name} style={{ width:"100%",height:"100%",objectFit:"cover",borderRadius:7 }}
            onError={e=>{e.target.style.display="none";e.target.parentElement.textContent=item.name.substring(0,3).toUpperCase()}} />
        ) : item.name.substring(0,3).toUpperCase()}
      </div>
      <div style={{ flex:1,minWidth:0 }}>
        <div style={{ fontSize:14,fontWeight:600,letterSpacing:"-0.01em",marginBottom:4 }}>{item.name}</div>
        <div style={{ display:"flex",alignItems:"center",gap:8 }}>
          {item.badge && <Badge>{item.badge}</Badge>}
          {item.rating && <Stars r={item.rating} />}
        </div>
      </div>
      <div style={{ display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4 }}>
        {item.price && <span className="mono" style={{ fontSize:14,fontWeight:700 }}>{item.price}</span>}
        <span style={{ color:"var(--txT)",display:"flex" }}><I.Right /></span>
      </div>
    </button>
  );
}

function AICard({ item, onClick }) {
  return (
    <button onClick={onClick} style={{
      display:"flex",alignItems:"center",gap:14,padding:12,background:"var(--aiBg)",
      border:"1px solid var(--bdL)",borderRadius:12,cursor:"pointer",width:"100%",
      textAlign:"left",transition:"all .2s ease",fontFamily:"'DM Sans',sans-serif",
    }}
      onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--aiAc)"}}
      onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bdL)"}}
    >
      <div className="imgS" style={{ borderColor:"var(--aiAc)" }}>IMG</div>
      <div style={{ flex:1,minWidth:0 }}>
        <div style={{ fontSize:14,fontWeight:600,letterSpacing:"-0.01em",marginBottom:2 }}>{item.name}</div>
        <div style={{ fontSize:12,color:"var(--aiAc)",display:"flex",alignItems:"center",gap:4 }}><I.Sparkles />{item.reason}</div>
      </div>
      <div style={{ display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4 }}>
        <span className="mono" style={{ fontSize:14,fontWeight:700 }}>{item.price}</span>
        <span style={{ color:"var(--txT)",display:"flex" }}><I.Right /></span>
      </div>
    </button>
  );
}

function DealCard({ d }) {
  const [copied, setCopied] = useState(false);
  const copyCode = () => {
    navigator.clipboard.writeText(d.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = d.code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={{ borderRadius:14,border:"1px solid var(--bdL)",background:"var(--card)",boxShadow:"var(--sh)",overflow:"hidden" }}>
      {/* Product Image */}
      <div style={{ width:"100%",aspectRatio:"16/9",background:"var(--bgT)",overflow:"hidden",borderBottom:"1px solid var(--bdL)" }}>
        <img loading="lazy" decoding="async"
          src={d.image}
          alt={d.brand}
          style={{ width:"100%",height:"100%",objectFit:"cover" }}
          onError={(e) => { e.target.style.display="none"; e.target.parentElement.style.display="flex"; e.target.parentElement.style.alignItems="center"; e.target.parentElement.style.justifyContent="center"; e.target.parentElement.innerHTML='<span style="color:#999;font-size:13px;font-weight:500">'+d.brand+'</span>'; }}
        />
      </div>

      <div style={{ padding:16 }}>
        {/* Header row */}
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:8 }}>
          <Badge style={{ background:"var(--dealBg)",color:"var(--dealT)",fontSize:12,padding:"4px 10px" }}>{d.discount}</Badge>
          <span style={{ fontSize:12,color:"var(--txT)",fontWeight:500 }}>{d.brand}</span>
        </div>

        {/* Title */}
        <div style={{ fontSize:16,fontWeight:700,letterSpacing:"-0.02em",marginBottom:6 }}>{d.name}</div>

        {/* Description */}
        <p style={{ fontSize:13,color:"var(--txS)",lineHeight:1.6,marginBottom:14 }}>{d.description}</p>

        {/* Discount Code Box */}
        <div style={{
          display:"flex",alignItems:"center",gap:0,marginBottom:12,
          borderRadius:8,border:"1px dashed var(--bd)",overflow:"hidden",
        }}>
          <div style={{ flex:1,padding:"10px 16px",display:"flex",alignItems:"center",gap:8,background:"var(--bgS)" }}>
            <I.Tag />
            <span className="mono" style={{ fontSize:15,fontWeight:700,letterSpacing:"0.05em" }}>{d.code}</span>
          </div>
          <button
            onClick={copyCode}
            style={{
              padding:"10px 18px",border:"none",borderLeft:"1px dashed var(--bd)",
              background:copied?"var(--ok)":"var(--ac)",color:copied?"#fff":"var(--acT)",
              fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",
              transition:"all .2s ease",display:"flex",alignItems:"center",gap:5,
              whiteSpace:"nowrap",
            }}
          >
            {copied ? <><I.Check /> Copied!</> : <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy</>}
          </button>
        </div>

        {/* Visit Site Button */}
        <a
          href={d.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display:"flex",alignItems:"center",justifyContent:"center",gap:8,
            width:"100%",padding:"12px 24px",borderRadius:10,
            background:"var(--ac)",color:"var(--acT)",
            fontSize:14,fontWeight:600,textDecoration:"none",
            fontFamily:"'DM Sans',sans-serif",transition:"all .2s ease",
          }}
        >
          Visit {d.brand} <I.Ext />
        </a>

        {/* Thanks note */}
        <p style={{ fontSize:12,color:"var(--txT)",textAlign:"center",marginTop:10,fontStyle:"italic" }}>{d.thanks}</p>
      </div>
    </div>
  );
}

// ─── PRODUCT PAGE ───────────────────────────────────────────────────────
function ProdPage({ item, onBack, ai }) {
  return (
    <div className="fi" style={{ paddingBottom:100 }}>
      <button onClick={onBack} style={{ display:"flex",alignItems:"center",gap:4,padding:"12px 0",background:"none",border:"none",color:"var(--txS)",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:"'DM Sans',sans-serif" }}>
        <I.Left /> Back
      </button>
      <div className="imgL" style={{ marginBottom:20,overflow:"hidden" }}>
        {item.image ? (
          <img src={item.image} alt={item.name} style={{ width:"100%",height:"100%",objectFit:"cover",borderRadius:7 }}
            onError={e=>{e.target.style.display="none";e.target.parentElement.textContent="Product Image"}} />
        ) : "Product Image"}
      </div>
      <div style={{ marginBottom:20 }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:6 }}>
          {ai && <Badge style={{ background:"var(--aiBg)",color:"var(--aiAc)",border:"1px solid var(--aiAc)" }}><span style={{ display:"flex",alignItems:"center",gap:4 }}><I.Sparkles /> AI Pick</span></Badge>}
          {item.badge && <Badge>{item.badge}</Badge>}
        </div>
        <h2 style={{ fontSize:22,fontWeight:700,letterSpacing:"-0.02em",marginBottom:4 }}>{item.name}</h2>
        <div style={{ display:"flex",alignItems:"center",gap:12 }}>
          <span className="mono" style={{ fontSize:20,fontWeight:700 }}>{item.price}</span>
          {item.rating && <Stars r={item.rating} />}
        </div>
      </div>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:13,fontWeight:600,color:"var(--txT)",textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8 }}>My Verdict</div>
        <p style={{ fontSize:15,lineHeight:1.7,color:"var(--txS)" }}>{item.verdict}</p>
      </div>
      {item.goodFor && (
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:24 }}>
          <div style={{ padding:14,borderRadius:10,border:"1px solid var(--bdL)",background:"var(--bgS)" }}>
            <div style={{ fontSize:12,fontWeight:600,color:"var(--ok)",marginBottom:10,display:"flex",alignItems:"center",gap:4 }}><I.Check /> Good for</div>
            {item.goodFor.map((g,i) => <div key={i} style={{ fontSize:13,color:"var(--txS)",marginBottom:4,paddingLeft:4 }}>{g}</div>)}
          </div>
          <div style={{ padding:14,borderRadius:10,border:"1px solid var(--bdL)",background:"var(--bgS)" }}>
            <div style={{ fontSize:12,fontWeight:600,color:"var(--no)",marginBottom:10,display:"flex",alignItems:"center",gap:4 }}><I.X /> Not for</div>
            {item.notFor.map((n,i) => <div key={i} style={{ fontSize:13,color:"var(--txS)",marginBottom:4,paddingLeft:4 }}>{n}</div>)}
          </div>
        </div>
      )}
      {ai && item.reason && (
        <div style={{ padding:14,borderRadius:10,background:"var(--aiBg)",border:"1px solid var(--bdL)",marginBottom:24,display:"flex",alignItems:"flex-start",gap:10 }}>
          <span style={{ color:"var(--aiAc)",marginTop:1 }}><I.Sparkles /></span>
          <div>
            <div style={{ fontSize:12,fontWeight:600,color:"var(--aiAc)",marginBottom:2 }}>Why this recommendation</div>
            <div style={{ fontSize:13,color:"var(--txS)" }}>{item.reason}</div>
          </div>
        </div>
      )}
      <CTA label={item.ctaLabel||"Check Price"} url={item.ctaUrl||"#"} full />
      <p style={{ fontSize:11,color:"var(--txT)",textAlign:"center",marginTop:12 }}>This page may contain affiliate links. I earn a commission at no extra cost to you.</p>
    </div>
  );
}

// ─── MEDIA KIT / CONTACT ────────────────────────────────────────────────
function StatBox({ label, value, sub, icon }) {
  return (
    <div style={{ padding:10,borderRadius:8,background:"var(--bgT)",textAlign:"center" }}>
      {icon && <div style={{ display:"flex",justifyContent:"center",marginBottom:4,color:"var(--txT)" }}>{icon}</div>}
      <div className="mono" style={{ fontSize:16,fontWeight:700 }}>{value}</div>
      <div style={{ fontSize:10,color:"var(--txT)" }}>{label}</div>
      {sub && <div style={{ fontSize:10,color:"var(--ok)",fontWeight:600 }}>{sub}</div>}
    </div>
  );
}

function ContactSection() {
  return (
    <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
      {/* Work With Me box */}
      <div style={{ padding:20,borderRadius:12,border:"1px solid var(--bdL)",background:"var(--bgS)" }}>
        <div style={{ fontSize:15,fontWeight:600,marginBottom:4 }}>Work with me</div>
        <p style={{ fontSize:13,color:"var(--txS)",lineHeight:1.6,marginBottom:16 }}>
          Open to sponsorships, reviews, and brand collaborations. I create clean, aesthetic content around PC setups and gear that resonates with 18-34 year-old tech enthusiasts worldwide.
        </p>
        <div style={{ display:"flex",gap:8,marginBottom:14 }}>
          <CTA label="Email Me" url="mailto:marketing@byexosi.com" small />
          <CTA label="Media Kit" url="#" v="secondary" small />
        </div>
        <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
          {["Sponsored Reviews","Affiliate Partnerships","Brand Ambassadors","Giveaways","Unboxings"].map(t => <Badge key={t}>{t}</Badge>)}
        </div>
      </div>

      {/* ─── Instagram Analytics ─── */}
      <div style={{ padding:20,borderRadius:12,border:"1px solid var(--bdL)",background:"var(--bgS)" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <I.IG />
          <span style={{ fontSize:14,fontWeight:600 }}>Instagram Analytics</span>
          <span style={{ fontSize:11,color:"var(--txT)",marginLeft:"auto" }}>Last 30 days</span>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12 }}>
          <StatBox label="Views" value="1.88M" icon={<I.Eye />} />
          <StatBox label="Reached" value="1.2M" sub="+106.6%" icon={<I.Users />} />
          <StatBox label="Link Taps" value="716" sub="+32.3%" icon={<I.Ext />} />
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12 }}>
          <StatBox label="Profile Activity" value="10.2K" sub="+7.2%" icon={<I.BarChart />} />
          <StatBox label="Profile Visits" value="9,556" sub="+5.7%" icon={<I.Eye />} />
        </div>

        {/* Content Split */}
        <div style={{ padding:12,borderRadius:8,background:"var(--bgT)",marginBottom:12 }}>
          <div style={{ fontSize:11,fontWeight:600,color:"var(--txT)",marginBottom:8 }}>CONTENT TYPE SPLIT</div>
          <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
            {[{l:"Reels",v:90.2},{l:"Posts",v:7.5},{l:"Stories",v:2.3}].map(x => (
              <div key={x.l} style={{ display:"flex",alignItems:"center",gap:8 }}>
                <span style={{ fontSize:12,color:"var(--txS)",width:48 }}>{x.l}</span>
                <div style={{ flex:1,height:6,borderRadius:3,background:"var(--bdL)",overflow:"hidden" }}>
                  <div style={{ width:`${x.v}%`,height:"100%",borderRadius:3,background:x.v>50?"#A855F7":"#8B5CF6" }} />
                </div>
                <span className="mono" style={{ fontSize:11,color:"var(--txS)",width:36,textAlign:"right" }}>{x.v}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audience reach */}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
          <div style={{ padding:10,borderRadius:8,background:"var(--bgT)",textAlign:"center" }}>
            <div style={{ fontSize:11,fontWeight:600,color:"var(--txT)",marginBottom:4 }}>Non-followers</div>
            <div className="mono" style={{ fontSize:18,fontWeight:700 }}>93.1%</div>
            <div style={{ fontSize:10,color:"var(--txT)" }}>of views</div>
          </div>
          <div style={{ padding:10,borderRadius:8,background:"var(--bgT)",textAlign:"center" }}>
            <div style={{ fontSize:11,fontWeight:600,color:"var(--txT)",marginBottom:4 }}>Top Age</div>
            <div className="mono" style={{ fontSize:18,fontWeight:700 }}>18-24</div>
            <div style={{ fontSize:10,color:"var(--txT)" }}>42.5% of audience</div>
          </div>
        </div>
      </div>

      {/* ─── TikTok Analytics ─── */}
      <div style={{ padding:20,borderRadius:12,border:"1px solid var(--bdL)",background:"var(--bgS)" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <I.TT />
          <span style={{ fontSize:14,fontWeight:600 }}>TikTok Analytics</span>
          <span style={{ fontSize:11,color:"var(--txT)",marginLeft:"auto" }}>Last 60 days</span>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12 }}>
          <StatBox label="Post Views" value="2.8M" icon={<I.Eye />} />
          <StatBox label="Likes" value="135K" icon={<I.Heart />} />
          <StatBox label="Shares" value="5.7K" icon={<I.Ext />} />
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12 }}>
          <StatBox label="Profile Views" value="24K" icon={<I.Users />} />
          <StatBox label="Comments" value="2,301" icon={<I.BarChart />} />
          <StatBox label="Peak Time" value="Fri 12am" icon={<I.Clock />} />
        </div>

        {/* Age */}
        <div style={{ padding:12,borderRadius:8,background:"var(--bgT)",marginBottom:12 }}>
          <div style={{ fontSize:11,fontWeight:600,color:"var(--txT)",marginBottom:8 }}>AUDIENCE AGE</div>
          {[{l:"25-34",v:44.2},{l:"18-24",v:41.3},{l:"35-44",v:8.2},{l:"45-54",v:3.4}].map(x => (
            <div key={x.l} style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
              <span className="mono" style={{ fontSize:11,color:"var(--txS)",width:36 }}>{x.l}</span>
              <div style={{ flex:1,height:6,borderRadius:3,background:"var(--bdL)",overflow:"hidden" }}>
                <div style={{ width:`${x.v}%`,height:"100%",borderRadius:3,background:"#3B82F6" }} />
              </div>
              <span className="mono" style={{ fontSize:11,color:"var(--txS)",width:36,textAlign:"right" }}>{x.v}%</span>
            </div>
          ))}
        </div>

        {/* Geo */}
        <div style={{ padding:12,borderRadius:8,background:"var(--bgT)" }}>
          <div style={{ fontSize:11,fontWeight:600,color:"var(--txT)",marginBottom:8,display:"flex",alignItems:"center",gap:4 }}><I.Globe /> TOP LOCATIONS</div>
          <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
            {TT_STATS.topCountries.map(c => <Badge key={c}>{c}</Badge>)}
          </div>
        </div>
      </div>

      {/* Analytics Update Notice */}
      <div style={{
        display:"flex",alignItems:"center",gap:8,padding:"10px 14px",
        borderRadius:8,background:"var(--bgT)",border:"1px solid var(--bdL)",
      }}>
        <span style={{ color:"var(--txT)",display:"flex" }}><I.Clock /></span>
        <span style={{ fontSize:12,color:"var(--txT)" }}>Analytics are updated monthly. Last update: February 2026</span>
      </div>
    </div>
  );
}

// ─── SETUP TABS (Peripherals / PC Specs) ────────────────────────────
function SetupTabs({ onGoGear }) {
  const [sub, setSub] = useState("peripherals");

  const peripherals = [
    { cat: "Monitor", item: "ASUS XG27ACDNG — 360Hz OLED", url: "https://amzn.to/4qGGKqK", img: "https://i.rtings.com/assets/products/8DGgxKIu/asus-rog-strix-oled-xg27aqdmg/design-medium.jpg?format=auto" },
    { cat: "Desk", item: "Svaneke 160×80 Standing Desk", url: null, img: "/img/0a812a2930.webp" },
    { cat: "Chair", item: "Blacklyte Kraken", url: "https://blacklyte.eu/products/blacklyte-kraken-gaming-chair?_pos=2&_sid=4ce0261e1&_ss=r", img: "/img/5dd35e153f.webp" },
    { cat: "KB Module", item: "Wuque Studio FLUX 60 HE + Ocean Switches", url: "https://shop.wuquestudio.com/products/ws-flux60-he-the-1st-alumium-hall-effect-pcb?variant=47797466431658" , img: "/img/09cbcbb92f.webp"},
    { cat: "Kb Case", item: "KBDFans Tofu 60 Redux + Weight Bar", url: "https://kbdfans.com/collections/tofu60-redux/products/tofu60-redux-case?variant=41472688193675" , img: "/img/9da3ced01e.webp"},
    { cat: "Keycaps", item: "KBDFans WoB Keycaps", url: "https://kbdfans.com/products/pbtfans-doubleshot-wob?variant=40342537273483" , img: "/img/3f791eb939.webp"},
    { cat: "Mouse", item: "Keychron M3 Mini", url: "https://www.keychron.com/collections/keychron-m-series-mice/products/keychron-m3-mini-wireless-mouse-metal-edition" , img: "/img/9df85cd570.webp"},
    { cat: "Mousepad", item: "Artisan 99 Soft Black", url: "https://www.maxgaming.com/en/artisan" , img: "/img/faea79ef9e.webp"},
    { cat: "Sleeve", item: "WLMouse Gaming Sleeve", url: null , img: "/img/f4dc776666.webp"},
    { cat: "Microphone", item: "Elgato Wave DX", url: "https://amzn.to/40952i2", img: "https://res.cloudinary.com/elgato-pwa/image/upload/q_auto,f_auto/f_auto/q_auto/v1770653359/Products/10MAH9901/above-the-fold/ATF/Wave_DX_ATF_Mobile_06.jpg" },
    { cat: "Mic Arm", item: "Elgato Wave Mic Arm LP", url: "https://amzn.to/4qB4bSc", img: "https://res.cloudinary.com/elgato-pwa/image/upload/v1739199818/Products/10AAN9901/Rev%204/ATF/Mic_Arm_LP_Black_ATF_02.jpg" },
    { cat: "XLR Cable", item: "Elgato XLR Cable", url: "https://amzn.to/4avAiN5", img: "https://res.cloudinary.com/elgato-pwa/image/upload/q_auto,f_auto/v1676209683/Products/10CAL9901/above-the-fold/desktop/xlr-cable-abf-desktop-02_udgzel.jpg" },
    { cat: "Audio", item: "Elgato Wave XLR Sound Card", url: "https://www.elgato.com/eu/en/p/wave-xlr", img: "https://res.cloudinary.com/elgato-pwa/image/upload/q_auto,f_auto/f_auto/q_auto/v1770651828/Products/10MAG9901/above-the-fold/2026/Wave_XLR_ATF_02.jpg" },
    { cat: "DAC/AMP", item: "Fosi Audio IM4", url: "https://amzn.to/3ZCueNW", img: "https://s.yimg.com/ny/api/res/1.2/9uZOACxe4ibAP0wAMv7IuA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTU0MDtjZj13ZWJw/https://media.zenfs.com/en/t3_620/16d937e32abd092c4af9a088ddf8874e" },
    { cat: "Key Light", item: "Neewer NL192AI", url: "https://amzn.to/4kzatjO", img: "https://uk.neewer.com/cdn/shop/files/2_803fe5f7-bce3-4d0e-8293-3ffb21a6713e.jpg?v=1763022719&width=1600" },
    { cat: "Light Arm", item: "SmallRig Lights Arm", url: null , img: "/img/72b1ceb629.webp"},
    { cat: "Monitor Arm", item: "Multibrackets M-3262", img: "https://www.rdveikals.lv/images/midi/df67620fbd694928d7a49627f720ced3.jpg", url: "https://products.multibrackets.com/en/desktop-display-mounts/vesa-gas-lift-arm/m-deskmount-gas-spring-single-black" },
    { cat: "Phone Arm", item: "PeakZooc MagSafe Phone Arm", img: "https://judgeme.imgix.net/peakzooc/1767150525__1__rdUbibXc__phone_stand_3__original.webp?auto=format&w=1024", url: "https://peakzooc.com/products/peakzooc-magsafe-phone-stand?variant=50411030937906" },
    { cat: "KB Cable", item: "Glorious Coiled Cable", url: null , img: "/img/69f128e8d4.webp"},
  ];

  const pcSpecs = [
    { cat: "CPU", item: "Intel Core i9-11900K", url: "https://amzn.to/4cvqXrb", img: "/img/ac1d5689e8.webp" },
    { cat: "GPU", item: "ASUS ROG Strix GeForce RTX 4070 Ti Super", url: "https://amzn.to/4qB8OM8", img: "/img/a90c62f004.webp" },
    { cat: "Mobo", item: "ROG Strix Z590-F Gaming WiFi", url: null, img: "/img/772e9f7f47.webp" },
    { cat: "RAM", item: "G.SKILL Trident Z RGB DDR4 16GB 4000MT/s", url: "https://amzn.to/4riS6ST", img: "/img/30a8d55156.webp" },
    { cat: "SSD", item: "Samsung 990 PRO 2TB", url: "https://amzn.to/4aVxkSv", img: "/img/17877a577b.webp" },
    { cat: "PSU", item: "ASUS ROG Loki SFX-L 1000W Platinum", url: "https://amzn.to/4qFtqTA", img: "/img/8f521e2a03.webp" },
    { cat: "Case", item: "Lian Li O11 Dynamic Mini V2", url: "https://amzn.to/4aPbFMB", img: "/img/f414f6f03c.webp" },
    { cat: "Cooler", item: "TRYX Panorama 360 ARGB AiO", url: "https://amzn.to/4bW37Vk", img: "/img/d3cebe376c.webp" },
    { cat: "Fans", item: "Lian Li Uni Fan SL V2 120mm", url: null, img: "/img/2cb570a401.webp" },
  ];

  const tabStyle = (active) => ({
    flex:1,padding:"10px 0",fontSize:13,fontWeight:active?600:400,
    fontFamily:"'DM Sans',sans-serif",border:"none",borderBottom:active?"2px solid var(--ac)":"2px solid transparent",
    background:"transparent",color:active?"var(--tx)":"var(--txT)",
    cursor:"pointer",transition:"all .2s ease",textAlign:"center",
  });

  const list = sub === "peripherals" ? peripherals : pcSpecs;
  const catWidth = sub === "peripherals" ? 76 : 52;

  return (
    <div>
      {/* Tab switcher */}
      <div style={{ display:"flex",borderBottom:"1px solid var(--bdL)",marginBottom:14 }}>
        <button onClick={()=>setSub("peripherals")} style={tabStyle(sub==="peripherals")}>
          My Peripherals
        </button>
        <button onClick={()=>setSub("pc")} style={tabStyle(sub==="pc")}>
          PC Specs
        </button>
      </div>

      {/* PC photo only on PC tab */}
      {sub === "pc" && (
        <div style={{
          width:"100%",aspectRatio:"3/4",borderRadius:12,overflow:"hidden",
          border:"1px solid var(--bdL)",background:"var(--bgT)",marginBottom:14,
        }}>
          <img loading="lazy" decoding="async"
            src="/img/334d616c51.webp"
            alt="PC Build"
            style={{ width:"100%",height:"100%",objectFit:"cover" }}
            onError={e=>{e.target.style.display="none";e.target.parentElement.innerHTML='<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#999;font-size:14px">PC Build</div>'}}
          />
        </div>
      )}

      {/* List */}
      <div style={{ display:"flex",flexDirection:"column",gap:0 }}>
        {list.map((g, i) => (
          <div key={i} style={{
            display:"flex",alignItems:"center",gap:10,
            padding:"9px 0",
            borderBottom: i < list.length - 1 ? "1px solid var(--bdL)" : "none",
          }}>
            {g.img && (
              <div style={{
                width:36,height:36,minWidth:36,borderRadius:8,overflow:"hidden",
                border:"1px solid var(--bdL)",background:"var(--bgT)",
              }}>
                <img loading="lazy" decoding="async" src={g.img} alt={g.item} style={{ width:"100%",height:"100%",objectFit:"cover" }} />
              </div>
            )}
            <span className="mono" style={{
              fontSize:10,fontWeight:600,color:"var(--txT)",
              width:catWidth,minWidth:catWidth,textTransform:"uppercase",letterSpacing:"0.03em",
            }}>{g.cat}</span>
            <span style={{ fontSize:13,fontWeight:500,color:"var(--tx)",flex:1 }}>{g.item}</span>
            {g.url && (
              <a href={g.url} target="_blank" rel="noopener noreferrer" style={{
                fontSize:11,fontWeight:600,color:"var(--txS)",textDecoration:"none",
                padding:"4px 8px",borderRadius:6,border:"1px solid var(--bdL)",
                display:"flex",alignItems:"center",gap:3,whiteSpace:"nowrap",
                transition:"all .2s ease",
              }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--bd)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bdL)"}}
              >
                Buy <I.Ext />
              </a>
            )}
          </div>
        ))}
      </div>

      {/* CTA to full gear page */}
      <button
        onClick={onGoGear}
        style={{
          width:"100%",padding:"12px",borderRadius:10,
          border:"1px solid var(--bd)",background:"transparent",
          color:"var(--tx)",fontSize:13,fontWeight:600,
          cursor:"pointer",fontFamily:"'DM Sans',sans-serif",
          display:"flex",alignItems:"center",justifyContent:"center",gap:6,
          transition:"all .2s ease",marginTop:14,
        }}
      >
        View all gear with links <I.Right />
      </button>
    </div>
  );
}

// ─── NAV ────────────────────────────────────────────────────────────────
function Nav({ active, onChange }) {
  const tabs = [
    { id:"setup",label:"Setup",icon:I.Eye },
    { id:"gear",label:"My Gear",icon:I.Monitor },
    { id:"videos",label:"Top Videos",icon:I.Play },
    { id:"deals",label:"Deals",icon:I.Tag },
    { id:"contact",label:"Contact",icon:I.Mail },
  ];
  return (
    <div style={{ position:"fixed",bottom:0,left:0,right:0,background:"var(--bg)",borderTop:"1px solid var(--bd)",padding:"6px 0 env(safe-area-inset-bottom, 8px)",zIndex:100 }}>
      <div style={{ display:"flex",justifyContent:"space-around",maxWidth:540,margin:"0 auto" }}>
        {tabs.map(t => {
          const Icon = t.icon;
          const a = active === t.id;
          return (
            <button key={t.id} onClick={()=>onChange(t.id)} style={{
              display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"6px 12px",
              background:"none",border:"none",cursor:"pointer",
              color:a?"var(--ac)":"var(--txT)",transition:"color .2s ease",fontFamily:"'DM Sans',sans-serif",
            }}>
              <Icon /><span style={{ fontSize:10,fontWeight:a?600:400 }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── MAIN ───────────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(18px)",
      transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [tab, setTab] = useState("setup");
  const [cat, setCat] = useState("all");
  const [sel, setSel] = useState(null);
  const [selAI, setSelAI] = useState(false);

  const theme = dark ? T.dark : T.light;
  const gear = cat === "all" ? MY_GEAR : MY_GEAR.filter(g => g.category === cat);

  const pick = (item, ai = false) => { setSel(item); setSelAI(ai); window.scrollTo({ top:0,behavior:"smooth" }); };

  // Scroll animation observer
  useEffect(() => {
    const els = document.querySelectorAll('.fu');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.animationPlayState = 'running';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });
    els.forEach(el => {
      el.style.animationPlayState = 'paused';
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, [tab, sel]);

  if (sel) {

  return (
      <><style>{css(theme)}</style>
        <div style={{ background:"var(--bg)",minHeight:"100vh",color:"var(--tx)" }}>
          <div className="ctn"><ProdPage item={sel} onBack={()=>{setSel(null);setSelAI(false)}} ai={selAI} /></div>
        </div>
      </>
    );
  }

  return (
    <><style>{css(theme)}</style>
      <div style={{ background:"var(--bg)",minHeight:"100vh",color:"var(--tx)",paddingBottom:80 }}>
        <div className="ctn">
          <div style={{ display:"flex",justifyContent:"flex-end",padding:"12px 0" }}>
            <button onClick={()=>setDark(!dark)} style={{ background:"var(--bgS)",border:"1px solid var(--bd)",borderRadius:8,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"var(--txS)",transition:"all .2s ease" }}>
              {dark ? <I.Sun /> : <I.Moon />}
            </button>
          </div>

          <Profile dark={dark} />
          <div style={{ height:1,background:"var(--bdL)",margin:"8px 0 24px" }} />

          {tab === "setup" && (
            <section className="fu fu2">
              <SH icon={<I.Eye />} title="My Setup" />
              
              {/* Setup Photo */}
              <div style={{
                width:"100%",aspectRatio:"3/4",borderRadius:12,overflow:"hidden",
                border:"1px solid var(--bdL)",background:"var(--bgT)",marginBottom:16,
                position:"relative",
              }}>
                <img
                  src="/img/0caeeafb1c.webp"
                  alt="Exosi Setup"
                  style={{ width:"100%",height:"100%",objectFit:"cover" }}
                  onError={e=>{e.target.style.display="none";e.target.parentElement.innerHTML='<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#999;font-size:14px">Setup Photo</div>'}}
                />
              </div>

              {/* ─── SPECS TABS: Peripherals / PC Specs ─── */}
              <SetupTabs onGoGear={() => { setCat("all"); setTab("gear"); window.scrollTo({top:0,behavior:"smooth"}); }} />
            </section>
          )}

          {tab === "gear" && (
            <section className="fu fu2">
              <SH icon={<I.Monitor />} title="My Gear" count={`${MY_GEAR.length} items`} />
              <p style={{ fontSize:13,color:"var(--txS)",marginBottom:12,lineHeight:1.6 }}>
                Tap any item for my review, verdict, and buy link.
              </p>
              <div style={{ marginBottom:16 }}><CatFilter active={cat} onChange={setCat} /></div>
              <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                {gear.map((item,i) => <div key={item.id} className={`fu fu${Math.min(i+2,5)}`}><ProdCard item={item} onClick={()=>pick(item)} /></div>)}
                {gear.length===0 && <p style={{ fontSize:13,color:"var(--txT)",textAlign:"center",padding:"24px 0" }}>No gear in this category yet.</p>}
              </div>
            </section>
          )}

          {tab === "videos" && (
            <section className="fu fu2">
              <SH icon={<I.Play />} title="Most Viewed Videos" count={`${VIDEOS.length} videos`} />
              <p style={{ fontSize:13,color:"var(--txS)",marginBottom:16,lineHeight:1.6 }}>
                My top performing TikToks — sorted by views. Tap to watch.
              </p>

              <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
                {VIDEOS.map((v, i) => (
                  <a
                    key={v.id}
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`fu fu${Math.min(i+2,5)}`}
                    style={{
                      display:"flex",alignItems:"center",gap:14,padding:12,
                      background:"var(--card)",border:"1px solid var(--bdL)",borderRadius:12,
                      textDecoration:"none",color:"var(--tx)",transition:"all .2s ease",
                      boxShadow:"var(--sh)",
                    }}
                    onMouseEnter={e=>{e.currentTarget.style.boxShadow="var(--shH)";e.currentTarget.style.borderColor="var(--bd)"}}
                    onMouseLeave={e=>{e.currentTarget.style.boxShadow="var(--sh)";e.currentTarget.style.borderColor="var(--bdL)"}}
                  >
                    {/* Rank Number */}
                    <div style={{
                      width:32,height:32,minWidth:32,borderRadius:8,
                      background: i === 0 ? "var(--ac)" : "var(--bgT)",
                      color: i === 0 ? "var(--acT)" : "var(--txT)",
                      display:"flex",alignItems:"center",justifyContent:"center",
                      fontSize:13,fontWeight:700,fontFamily:"'JetBrains Mono',monospace",
                    }}>
                      {i + 1}
                    </div>

                    {/* Stats */}
                    <div style={{ flex:1,minWidth:0 }}>
                      {/* Views headline */}
                      <div style={{ display:"flex",alignItems:"center",gap:6,marginBottom:4 }}>
                        <span style={{ display:"flex",color:"var(--txT)" }}><I.Eye /></span>
                        <span className="mono" style={{ fontSize:16,fontWeight:700 }}>{v.views}</span>
                        <span style={{ fontSize:12,color:"var(--txT)" }}>views</span>
                      </div>
                      {/* Sub stats */}
                      <div style={{ display:"flex",alignItems:"center",gap:10,flexWrap:"wrap" }}>
                        <span style={{ display:"flex",alignItems:"center",gap:3,fontSize:12,color:"var(--txS)" }}>
                          <I.Heart /> {v.likes}
                        </span>
                        <span style={{ display:"flex",alignItems:"center",gap:3,fontSize:12,color:"var(--txS)" }}>
                          <I.Bookmark /> {v.saves}
                        </span>
                        <span style={{ display:"flex",alignItems:"center",gap:3,fontSize:12,color:"var(--txS)" }}>
                          <I.Share /> {v.shares}
                        </span>
                      </div>
                    </div>

                    {/* Watch CTA */}
                    <div style={{
                      padding:"6px 12px",borderRadius:8,background:"var(--bgT)",
                      fontSize:12,fontWeight:600,color:"var(--txS)",
                      display:"flex",alignItems:"center",gap:4,whiteSpace:"nowrap",
                    }}>
                      <I.Play /> Watch
                    </div>
                  </a>
                ))}
              </div>

              {/* Follow CTA */}
              <a
                href="https://tiktok.com/@byexosi"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display:"flex",alignItems:"center",justifyContent:"center",gap:8,
                  width:"100%",padding:"12px",borderRadius:10,marginTop:16,
                  border:"1px solid var(--bd)",background:"transparent",
                  color:"var(--tx)",fontSize:13,fontWeight:600,
                  textDecoration:"none",fontFamily:"'DM Sans',sans-serif",
                  transition:"all .2s ease",
                }}
              >
                <I.TT /> Follow @byexosi on TikTok
              </a>
            </section>
          )}

          {tab === "deals" && (
            <section className="fu fu2">
              <SH icon={<I.Tag />} title="Deals & Affiliate Codes" />
              <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                {DEALS.map((d,i) => <div key={d.id} className={`fu fu${Math.min(i+2,5)}`}><DealCard d={d} /></div>)}
              </div>
            </section>
          )}

          {tab === "contact" && (
            <section className="fu fu2">
              <SH icon={<I.Handshake />} title="Work With Me" />
              <ContactSection />
            </section>
          )}

          <div style={{ marginTop:48,textAlign:"center",padding:"32px 0 40px",borderTop:"1px solid var(--bdL)" }}>
            <p style={{ fontSize:11,color:"var(--txT)" }}>byexosi · Latvia · Affiliate links help support my content</p>
          </div>
        </div>
        <Nav active={tab} onChange={setTab} />
      </div>
    </>
  );
}
