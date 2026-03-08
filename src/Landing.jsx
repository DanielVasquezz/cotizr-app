import { useState, useEffect } from "react";

const IC = {
  logo: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/><path d="M9 12h6M9 16h4"/></svg>,
  bolt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  arrow: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  brain: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.98-3 2.5 2.5 0 0 1-1.32-4.24 3 3 0 0 1 .34-5.58 2.5 2.5 0 0 1 1.96-3.1A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.98-3 2.5 2.5 0 0 0 1.32-4.24 3 3 0 0 0-.34-5.58 2.5 2.5 0 0 0-1.96-3.1A2.5 2.5 0 0 0 14.5 2Z"/></svg>,
  msg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  file: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  chart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  x: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  star: <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  wa: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  zap: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
};

const WA_NUMBER = "50212345678"; // 👈 CAMBIA ESTE NÚMERO POR EL TUYO

export default function Landing({ onStart }) {
  const [lang, setLang] = useState("es");
  const [scrolled, setScrolled] = useState(false);
  const [billingAnnual, setBillingAnnual] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("vis"); }),
      { threshold: 0.07 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [lang]);

  const goWA = () => {
    const msg = lang === "es"
      ? `Hola, quiero activar el plan Pro de Cotizr ($9/mes). ¿Cómo procedo?`
      : `Hi, I want to activate the Cotizr Pro plan ($9/mo). How do I proceed?`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const T = lang === "es" ? {
    navPlans: "Ver planes", navApp: "Abrir app",
    badge: "Inteligencia Artificial para técnicos independientes",
    h1: ["Cotiza como", "profesional.", "En segundos."],
    sub: "La IA analiza tu trabajo y genera precios reales de mercado. Gana más clientes con propuestas que impresionan.",
    btnPrimary: "Comenzar gratis", btnSecondary: "Ver cómo funciona",
    stat1n: "2", stat1s: "min", stat1l: "Por cotización",
    stat2n: "4", stat2s: "+", stat2l: "Idiomas",
    stat3n: "0", stat3s: "$", stat3l: "Para empezar",
    mockTech: "Técnico", mockClient: "Cliente",
    mockAI: "Analizando instalación eléctrica — generando precios de mercado",
    mockTotal: "Total",
    howTag: "Proceso",
    howH: "Cuatro pasos.", howH2: "Un resultado perfecto.",
    steps: [
      { n:"01", t:"Tu perfil", d:"Nombre, especialidad y logo. Se guarda de forma permanente." },
      { n:"02", t:"Datos del cliente", d:"Nombre, teléfono y dirección del trabajo a realizar." },
      { n:"03", t:"La IA trabaja", d:"Describe el trabajo. Precios de mercado generados al instante." },
      { n:"04", t:"Envía y cobra", d:"PDF profesional o mensaje directo por WhatsApp al cliente." },
    ],
    featTag: "Funciones",
    featH: "Todo lo que necesitas.", featH2: "Nada que no uses.",
    featSub: "Sin capacitación. Sin complicaciones. Desde el primer uso.",
    feats: [
      { t:"Precios con IA", d:"Analiza tu descripción y sugiere precios basados en el mercado local. Sin adivinar, sin cobrar de menos.", badge:"Solo en Pro" },
      { t:"WhatsApp directo", d:"Genera el mensaje completo y lo abre en WhatsApp listo para enviar al cliente." },
      { t:"PDF profesional", d:"Documento con logo, tabla de ítems, totales, firmas y fecha de vigencia." },
      { t:"Cuatro idiomas", d:"Español, Inglés, Portugués y Francés con su moneda e impuesto local." },
      { t:"Historial completo", d:"Guarda las últimas 20 cotizaciones. Carga, edita y reenvía en segundos.", badge:"Solo en Pro" },
      { t:"Cálculos automáticos", d:"Descuento por ítem, descuento global e impuesto por país en tiempo real." },
    ],
    testiTag: "Testimonios",
    testiH: "Lo que dicen", testiH2: "quienes ya lo usan.",
    testis: [
      { q:"Antes tardaba 30 minutos por cotización. Ahora son 2 minutos con un resultado más profesional.", n:"Juan R.", r:"Electricista · CDMX" },
      { q:"La IA me indica el precio correcto. Dejé de cobrar de menos por desconocer el mercado.", n:"Carlos P.", r:"Plomero · Guadalajara" },
      { q:"Mis clientes preguntan con qué software trabajo. Eso cambió cómo me perciben.", n:"Mike S.", r:"Carpintero · Miami" },
    ],
    priceTag: "Planes",
    priceH: "Transparente.", priceH2: "Sin costos ocultos.",
    billing: ["Mensual", "Anual"], billingBadge: "2 meses gratis",
    planFree: "Gratuito", planFreeSub: "Para comenzar sin compromiso",
    planPro: "Profesional", planProSub: "Para técnicos que quieren crecer",
    planProPopular: "Más popular",
    freeItems: ["5 cotizaciones por mes", "PDF descargable", "Envío por WhatsApp", "Todos los idiomas"],
    freeItemsNo: ["Sin precios con IA", "Sin historial", "Con marca de agua"],
    proItems: ["Cotizaciones ilimitadas", "Precios generados por IA", "Historial de 20 cotizaciones", "Logo personalizado", "PDF sin marca de agua", "Descuentos por ítem y global", "Soporte prioritario por WhatsApp"],
    btnFree: "Comenzar gratis", btnPro: "Activar plan Pro",
    annualNote: "Facturado anualmente",
    compTag: "Comparación",
    compH: "¿Por qué Pro?",
    ctaTag: "Empieza hoy",
    ctaH: "Tu próxima cotización.", ctaSpan: "En dos minutos.",
    ctaSub: "Sin instalación. Sin tarjeta. Funciona en cualquier dispositivo.",
    ctaBtn: "Crear mi primera cotización",
    footerCopy: "Construido para técnicos que van en serio.",
    privacy: "Privacidad", terms: "Términos", contact: "Contacto",
  } : {
    navPlans: "See plans", navApp: "Open app",
    badge: "Artificial Intelligence for independent technicians",
    h1: ["Quote like a", "professional.", "In seconds."],
    sub: "AI analyzes your job and generates real market prices. Win more clients with proposals that impress.",
    btnPrimary: "Start for free", btnSecondary: "See how it works",
    stat1n: "2", stat1s: "min", stat1l: "Per quote",
    stat2n: "4", stat2s: "+", stat2l: "Languages",
    stat3n: "0", stat3s: "$", stat3l: "To start",
    mockTech: "Technician", mockClient: "Client",
    mockAI: "Analyzing electrical installation — generating market prices",
    mockTotal: "Total",
    howTag: "Process",
    howH: "Four steps.", howH2: "One perfect result.",
    steps: [
      { n:"01", t:"Your profile", d:"Name, specialty and logo. Saved permanently." },
      { n:"02", t:"Client details", d:"Name, phone and job address." },
      { n:"03", t:"AI works", d:"Describe the job. Market prices generated instantly." },
      { n:"04", t:"Send and get paid", d:"Professional PDF or direct WhatsApp message." },
    ],
    featTag: "Features",
    featH: "Everything you need.", featH2: "Nothing you don't.",
    featSub: "No training. No complexity. Works from day one.",
    feats: [
      { t:"AI Pricing", d:"Analyzes your description and suggests prices based on the local market. No guessing, no undercharging.", badge:"Pro only" },
      { t:"Direct WhatsApp", d:"Generates the full message and opens WhatsApp ready to send to the client." },
      { t:"Professional PDF", d:"Document with logo, items table, totals, signatures and validity date." },
      { t:"Four languages", d:"Spanish, English, Portuguese and French with their currency and local tax." },
      { t:"Full history", d:"Saves the last 20 quotes. Load, edit and resend in seconds.", badge:"Pro only" },
      { t:"Auto calculations", d:"Per-item discount, global discount and country tax in real time." },
    ],
    testiTag: "Testimonials",
    testiH: "What", testiH2: "current users say.",
    testis: [
      { q:"I used to spend 30 minutes per quote. Now it's 2 minutes with a more professional result.", n:"Juan R.", r:"Electrician · Mexico City" },
      { q:"AI tells me the right price. I stopped undercharging because I didn't know the market.", n:"Carlos P.", r:"Plumber · Guadalajara" },
      { q:"My clients ask what software I use. That changed how they perceive me.", n:"Mike S.", r:"Carpenter · Miami" },
    ],
    priceTag: "Plans",
    priceH: "Transparent.", priceH2: "No hidden costs.",
    billing: ["Monthly", "Annual"], billingBadge: "2 months free",
    planFree: "Free", planFreeSub: "Start without commitment",
    planPro: "Professional", planProSub: "For technicians who want to grow",
    planProPopular: "Most popular",
    freeItems: ["5 quotes per month", "Downloadable PDF", "Send via WhatsApp", "All languages"],
    freeItemsNo: ["No AI pricing", "No history", "With watermark"],
    proItems: ["Unlimited quotes", "AI-generated prices", "History of 20 quotes", "Custom logo", "Watermark-free PDF", "Per-item and global discounts", "Priority WhatsApp support"],
    btnFree: "Start free", btnPro: "Activate Pro plan",
    annualNote: "Billed annually",
    compTag: "Comparison",
    compH: "Why Pro?",
    ctaTag: "Start today",
    ctaH: "Your next quote.", ctaSpan: "In two minutes.",
    ctaSub: "No installation. No credit card. Works on any device.",
    ctaBtn: "Create my first quote",
    footerCopy: "Built for technicians who mean business.",
    privacy: "Privacy", terms: "Terms", contact: "Contact",
  };

  const proPrice = billingAnnual ? "6.58" : "9";
  const proNote = billingAnnual ? `$79/${lang==="es"?"año":"year"}` : null;

  const featIcons = [IC.brain, IC.msg, IC.file, IC.globe, IC.clock, IC.chart];
  const stepIcons = [IC.shield, IC.shield, IC.brain, IC.wa];

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --w:#FFFFFF;--g50:#F9FAFB;--g100:#F3F4F6;--g200:#E5E7EB;--g300:#D1D5DB;
      --g400:#9CA3AF;--g500:#6B7280;--g600:#4B5563;--g700:#374151;--g800:#1F2937;
      --g900:#111827;--bk:#030712;
      --blue:#2563EB;--bh:#1D4ED8;--bl:#EFF6FF;--bm:#DBEAFE;
      --grn:#059669;--grnl:#ECFDF5;--grnm:#A7F3D0;
      --r:12px;
    }
    .ld{background:var(--w);color:var(--g900);font-family:'Manrope',-apple-system,sans-serif;line-height:1.6;overflow-x:hidden;-webkit-font-smoothing:antialiased}
    /* NAV */
    .nav{position:fixed;top:0;left:0;right:0;z-index:100;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 48px;transition:all .3s}
    .nav.sc{background:rgba(255,255,255,.96);border-bottom:1px solid var(--g200);backdrop-filter:blur(16px)}
    .nb{display:flex;align-items:center;gap:10px;cursor:pointer}
    .nlogo{width:32px;height:32px;background:var(--blue);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff}
    .nlogo svg{width:16px;height:16px}
    .nname{font-size:17px;font-weight:800;color:var(--g900);letter-spacing:-.3px}
    .nr{display:flex;align-items:center;gap:8px}
    .ltog{display:flex;background:var(--g100);border-radius:8px;padding:3px;gap:2px}
    .ltog button{padding:5px 11px;border:none;border-radius:6px;background:none;color:var(--g500);font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:all .15s}
    .ltog button.on{background:var(--w);color:var(--g900);box-shadow:0 1px 3px rgba(0,0,0,.1)}
    .nbtn{padding:8px 16px;background:var(--blue);color:#fff;border:none;border-radius:8px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s}
    .nbtn:hover{background:var(--bh)}
    .nbtn.ghost{background:transparent;color:var(--g600);border:1.5px solid var(--g300)}
    .nbtn.ghost:hover{border-color:var(--blue);color:var(--blue);background:var(--bl)}
    /* HERO */
    .hero{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:100px 48px 80px;text-align:center;background:var(--w);position:relative;overflow:hidden}
    .hero-lines{position:absolute;inset:0;background-image:linear-gradient(var(--g200) 1px,transparent 1px),linear-gradient(90deg,var(--g200) 1px,transparent 1px);background-size:64px 64px;opacity:.4;pointer-events:none}
    .hero-fade{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(255,255,255,0) 0%,var(--w) 70%);pointer-events:none}
    .hbadge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;background:var(--bl);border:1px solid var(--bm);border-radius:99px;font-size:11px;font-weight:600;color:var(--blue);margin-bottom:32px;animation:fu .5s ease both;letter-spacing:.3px}
    .hbadge-dot{width:6px;height:6px;background:var(--blue);border-radius:50%;animation:pp 2s infinite}
    @keyframes pp{0%,100%{opacity:1}50%{opacity:.3}}
    @keyframes fu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
    @keyframes rv{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
    .h1{font-size:clamp(42px,6.5vw,82px);font-weight:800;letter-spacing:-2.5px;line-height:1.04;margin-bottom:24px;color:var(--g900);animation:fu .5s .08s ease both}
    .h1-blue{color:var(--blue)}
    .hsub{font-size:clamp(16px,1.8vw,18px);color:var(--g500);max-width:500px;margin:0 auto 40px;line-height:1.75;animation:fu .5s .16s ease both;font-weight:400}
    .hbtns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;animation:fu .5s .24s ease both}
    .hbp{padding:14px 28px;background:var(--blue);color:#fff;border:none;border-radius:10px;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:8px}
    .hbp svg{width:15px;height:15px}
    .hbp:hover{background:var(--bh);transform:translateY(-1px);box-shadow:0 6px 20px rgba(37,99,235,.3)}
    .hbs{padding:14px 22px;background:transparent;color:var(--g600);border:1.5px solid var(--g300);border-radius:10px;font-family:inherit;font-size:15px;font-weight:600;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:8px}
    .hbs svg{width:15px;height:15px}
    .hbs:hover{border-color:var(--blue);color:var(--blue)}
    .hstats{display:flex;gap:56px;justify-content:center;margin-top:64px;flex-wrap:wrap;animation:fu .5s .32s ease both}
    .hsn{font-size:38px;font-weight:800;color:var(--g900);letter-spacing:-1.5px}
    .hsn span{color:var(--blue)}
    .hsl{font-size:11px;color:var(--g400);text-transform:uppercase;letter-spacing:.8px;margin-top:2px;font-weight:600}
    /* MOCKUP */
    .mk{max-width:720px;margin:72px auto 0;border-radius:14px;overflow:hidden;border:1px solid var(--g200);box-shadow:0 4px 24px rgba(0,0,0,.06),0 1px 4px rgba(0,0,0,.04);animation:fu .6s .4s ease both}
    .mkbar{background:var(--g100);padding:11px 16px;display:flex;align-items:center;gap:7px;border-bottom:1px solid var(--g200)}
    .mkdot{width:10px;height:10px;border-radius:50%}
    .mkurl{flex:1;background:var(--w);border-radius:5px;padding:4px 12px;font-size:11px;color:var(--g400);margin:0 12px;font-family:'SF Mono','Fira Code',monospace}
    .mkbody{padding:18px;display:grid;grid-template-columns:1fr 1fr;gap:10px;background:var(--w)}
    .mkf{background:var(--g50);border:1px solid var(--g200);border-radius:8px;padding:11px 13px}
    .mkfl{font-size:10px;font-weight:700;color:var(--g400);text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px}
    .mkfv{font-size:13px;color:var(--g700);font-weight:500}
    .mkai{grid-column:1/-1;background:var(--bl);border:1px solid var(--bm);border-radius:8px;padding:11px 13px;display:flex;align-items:center;gap:10px}
    .mkai-ic{width:28px;height:28px;background:var(--blue);border-radius:6px;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0}
    .mkai-ic svg{width:13px;height:13px}
    .mkai-t{font-size:12px;color:var(--blue);font-weight:600}
    .mkai-dots{display:inline-flex;gap:3px;margin-left:6px}
    .mkai-dots span{width:3px;height:3px;background:var(--blue);border-radius:50%;animation:pp 1.2s infinite}
    .mkai-dots span:nth-child(2){animation-delay:.2s}
    .mkai-dots span:nth-child(3){animation-delay:.4s}
    .mktot{grid-column:1/-1;background:var(--g900);border-radius:8px;padding:15px 18px;display:flex;justify-content:space-between;align-items:center}
    .mktot-l{font-size:11px;font-weight:600;color:var(--g400);text-transform:uppercase;letter-spacing:1px}
    .mktot-v{font-size:26px;font-weight:700;color:#fff;letter-spacing:-1px}
    /* SECTIONS */
    .sec{padding:96px 48px;position:relative}
    .sec-in{max-width:1080px;margin:0 auto}
    .div{height:1px;background:var(--g200)}
    .stag{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:var(--blue);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:14px}
    .stag::before{content:"";width:18px;height:2px;background:var(--blue)}
    .sh{font-size:clamp(28px,3.5vw,48px);font-weight:800;letter-spacing:-1.5px;line-height:1.08;color:var(--g900)}
    .sh2{color:var(--blue)}
    .ssub{font-size:17px;color:var(--g500);max-width:440px;line-height:1.7;font-weight:400}
    /* STEPS */
    .steps{display:grid;grid-template-columns:repeat(4,1fr);margin-top:52px;border:1px solid var(--g200);border-radius:14px;overflow:hidden}
    .step{padding:30px 22px;border-right:1px solid var(--g200);transition:background .2s}
    .step:last-child{border-right:none}
    .step:hover{background:var(--g50)}
    .step-n{font-size:10px;font-weight:700;color:var(--g400);letter-spacing:1.5px;margin-bottom:18px}
    .step-ic{width:38px;height:38px;background:var(--bl);border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--blue);margin-bottom:12px}
    .step-ic svg{width:17px;height:17px}
    .step-t{font-size:14px;font-weight:700;color:var(--g900);margin-bottom:6px}
    .step-d{font-size:12px;color:var(--g500);line-height:1.6}
    /* FEATURES */
    .feats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:48px}
    .feat{padding:24px;border:1px solid var(--g200);border-radius:12px;transition:all .2s;position:relative}
    .feat:hover{border-color:var(--bm);box-shadow:0 4px 20px rgba(37,99,235,.07);transform:translateY(-2px)}
    .feat-ic{width:38px;height:38px;background:var(--bl);border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--blue);margin-bottom:13px}
    .feat-ic svg{width:17px;height:17px}
    .feat-t{font-size:14px;font-weight:700;color:var(--g900);margin-bottom:6px}
    .feat-d{font-size:13px;color:var(--g500);line-height:1.65}
    .feat-badge{display:inline-flex;align-items:center;gap:4px;margin-top:10px;padding:3px 9px;background:var(--bl);border:1px solid var(--bm);border-radius:99px;font-size:10px;font-weight:700;color:var(--blue);text-transform:uppercase;letter-spacing:.5px}
    /* TESTIS */
    .testis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:48px}
    .testi{padding:22px;border:1px solid var(--g200);border-radius:12px;transition:all .2s}
    .testi:hover{box-shadow:0 4px 16px rgba(0,0,0,.06)}
    .testi-stars{display:flex;gap:2px;color:var(--blue);margin-bottom:12px}
    .testi-stars svg{width:12px;height:12px}
    .testi-q{font-size:14px;color:var(--g600);line-height:1.7;margin-bottom:14px;font-style:italic}
    .testi-a{display:flex;align-items:center;gap:9px}
    .testi-av{width:32px;height:32px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;flex-shrink:0}
    .testi-n{font-size:13px;font-weight:700;color:var(--g900)}
    .testi-r{font-size:11px;color:var(--g400);margin-top:1px}
    /* PRICING */
    .billing-tog{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:32px}
    .billing-tog span{font-size:13px;color:var(--g500);font-weight:500}
    .billing-sw{width:44px;height:24px;background:var(--blue);border-radius:12px;position:relative;cursor:pointer;border:none;transition:background .2s;flex-shrink:0}
    .billing-sw-k{width:18px;height:18px;background:#fff;border-radius:50%;position:absolute;top:3px;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}
    .billing-badge{padding:3px 9px;background:var(--grnl);border:1px solid var(--grnm);border-radius:99px;font-size:10px;font-weight:700;color:var(--grn);text-transform:uppercase;letter-spacing:.5px}
    .pricegrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:680px;margin:40px auto 0}
    .pcard{padding:32px;border:1px solid var(--g200);border-radius:16px;position:relative;background:var(--w);transition:all .2s}
    .pcard.pro{border-color:var(--blue);box-shadow:0 0 0 1px var(--bm),0 16px 48px rgba(37,99,235,.1)}
    .ppop{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--blue);color:#fff;font-size:10px;font-weight:700;padding:4px 14px;border-radius:99px;text-transform:uppercase;letter-spacing:.8px;white-space:nowrap}
    .pplan{font-size:10px;font-weight:700;color:var(--g400);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:12px}
    .pamt{font-size:52px;font-weight:800;color:var(--g900);letter-spacing:-2.5px;line-height:1}
    .pamt sup{font-size:20px;font-weight:700;vertical-align:top;margin-top:10px;display:inline-block}
    .pamt sub{font-size:12px;font-weight:400;color:var(--g400);letter-spacing:0}
    .pdesc{font-size:13px;color:var(--g500);margin:10px 0 22px;line-height:1.5}
    .pfeats{list-style:none;display:flex;flex-direction:column;gap:9px;margin-bottom:24px}
    .pfeats li{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:var(--g600)}
    .pck{width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px}
    .pck.yes{background:var(--grnl);color:var(--grn)}
    .pck.no{background:var(--g100);color:var(--g300)}
    .pck svg{width:9px;height:9px}
    .pfeats li.no{color:var(--g400)}
    .pbf{width:100%;padding:13px;border-radius:10px;background:var(--w);color:var(--g700);border:1.5px solid var(--g300);font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:all .2s}
    .pbf:hover{border-color:var(--blue);color:var(--blue)}
    .pbp{width:100%;padding:13px;border-radius:10px;background:var(--blue);color:#fff;border:none;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:8px}
    .pbp svg{width:15px;height:15px}
    .pbp:hover{background:var(--bh);transform:translateY(-1px);box-shadow:0 6px 20px rgba(37,99,235,.3)}
    .pann{text-align:center;margin-top:10px;font-size:11px;color:var(--g400)}
    /* COMPARISON TABLE */
    .comp{max-width:680px;margin:48px auto 0;border:1px solid var(--g200);border-radius:14px;overflow:hidden}
    .comp-row{display:grid;grid-template-columns:1fr 120px 120px;border-bottom:1px solid var(--g100)}
    .comp-row:last-child{border-bottom:none}
    .comp-row.head{background:var(--g900)}
    .comp-cell{padding:13px 16px;font-size:13px;color:var(--g600);display:flex;align-items:center;justify-content:center}
    .comp-cell:first-child{justify-content:flex-start;font-weight:500}
    .comp-row.head .comp-cell{font-size:11px;font-weight:700;color:var(--g400);text-transform:uppercase;letter-spacing:1px}
    .comp-row.head .comp-cell.pro-col{color:var(--blue-bright,#60A5FA)}
    .comp-check{width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center}
    .comp-check.yes{background:var(--grnl);color:var(--grn)}
    .comp-check.no{background:var(--g100);color:var(--g300)}
    .comp-check.pro-yes{background:var(--bl);color:var(--blue)}
    .comp-check svg{width:10px;height:10px}
    /* CTA */
    .cta-sec{background:var(--g900);padding:96px 48px;text-align:center}
    .cta-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);border-radius:99px;font-size:11px;font-weight:600;color:var(--g400);letter-spacing:.8px;text-transform:uppercase;margin-bottom:24px}
    .cta-dot{width:5px;height:5px;background:var(--blue);border-radius:50%;animation:pp 2s infinite}
    .ctah{font-size:clamp(30px,4vw,52px);font-weight:800;letter-spacing:-1.5px;line-height:1.1;color:#fff;margin-bottom:14px}
    .ctah-blue{color:var(--blue)}
    .ctasub{font-size:16px;color:var(--g400);max-width:400px;margin:0 auto 36px;line-height:1.7}
    .ctabtn{padding:16px 32px;background:#fff;color:var(--g900);border:none;border-radius:10px;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:8px}
    .ctabtn svg{width:15px;height:15px}
    .ctabtn:hover{background:var(--g100);transform:translateY(-1px)}
    /* FOOTER */
    .foot{background:var(--g900);border-top:1px solid rgba(255,255,255,.06);padding:24px 48px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
    .foot-c{font-size:12px;color:var(--g500)}
    .foot-links{display:flex;gap:20px}
    .foot-links a{font-size:12px;color:var(--g500);text-decoration:none;transition:color .15s}
    .foot-links a:hover{color:#fff}
    /* REVEAL */
    .rv{opacity:0;transform:translateY(18px);transition:opacity .55s ease,transform .55s ease}
    .rv.vis{opacity:1;transform:none}
    /* RESPONSIVE */
    @media(max-width:900px){
      .nav{padding:0 24px}
      .hero{padding:100px 24px 72px}
      .sec{padding:72px 24px}
      .steps{grid-template-columns:1fr 1fr}
      .step{border-right:none;border-bottom:1px solid var(--g200)}
      .step:nth-child(even){border-right:none}
      .feats{grid-template-columns:1fr 1fr}
      .testis{grid-template-columns:1fr}
      .cta-sec{padding:72px 24px}
      .foot{padding:20px 24px;flex-direction:column;text-align:center}
      .hstats{gap:32px}
    }
    @media(max-width:600px){
      .steps{grid-template-columns:1fr}
      .feats{grid-template-columns:1fr}
      .pricegrid{grid-template-columns:1fr}
      .mkbody{grid-template-columns:1fr}
      .hbtns{flex-direction:column;align-items:center}
      .nav .nbtn.ghost{display:none}
      .comp-row{grid-template-columns:1fr 80px 80px}
      .comp-cell{padding:11px 10px;font-size:12px}
    }
  `;

  const compRows = lang === "es" ? [
    ["Cotizaciones por mes", "5", "Ilimitadas"],
    ["Precios con IA", false, true],
    ["Historial de cotizaciones", false, true],
    ["PDF sin marca de agua", false, true],
    ["Logo personalizado", false, true],
    ["Envío por WhatsApp", true, true],
    ["Descuentos y cálculos", true, true],
    ["Soporte prioritario", false, true],
  ] : [
    ["Quotes per month", "5", "Unlimited"],
    ["AI pricing", false, true],
    ["Quote history", false, true],
    ["Watermark-free PDF", false, true],
    ["Custom logo", false, true],
    ["WhatsApp sending", true, true],
    ["Discounts & calculations", true, true],
    ["Priority support", false, true],
  ];

  return (
    <div className="ld">
      <style>{css}</style>

      {/* NAV */}
      <nav className={`nav${scrolled ? " sc" : ""}`}>
        <div className="nb">
          <div className="nlogo">{IC.logo}</div>
          <span className="nname">Cotizr</span>
        </div>
        <div className="nr">
          <div className="ltog">
            <button className={lang==="es"?"on":""} onClick={()=>setLang("es")}>ES</button>
            <button className={lang==="en"?"on":""} onClick={()=>setLang("en")}>EN</button>
          </div>
          <button className="nbtn ghost" onClick={()=>document.getElementById("pricing").scrollIntoView({behavior:"smooth"})}>{T.navPlans}</button>
          <button className="nbtn" onClick={onStart}>{T.navApp}</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-lines"/>
        <div className="hero-fade"/>
        <div style={{position:"relative",zIndex:1,width:"100%"}}>
          <div className="hbadge"><span className="hbadge-dot"/>{T.badge}</div>
          <h1 className="h1">
            {T.h1[0]}<br/>
            <span className="h1-blue">{T.h1[1]}</span><br/>
            {T.h1[2]}
          </h1>
          <p className="hsub">{T.sub}</p>
          <div className="hbtns">
            <button className="hbp" onClick={onStart}>{IC.bolt}{T.btnPrimary}</button>
            <button className="hbs" onClick={()=>document.getElementById("how").scrollIntoView({behavior:"smooth"})}>{T.btnSecondary}{IC.arrow}</button>
          </div>
          <div className="hstats">
            {[[T.stat1n,T.stat1s,T.stat1l],[T.stat2n,T.stat2s,T.stat2l],[T.stat3n,T.stat3s,T.stat3l]].map(([n,s,l])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div className="hsn">{n}<span>{s}</span></div>
                <div className="hsl">{l}</div>
              </div>
            ))}
          </div>
          {/* MOCKUP */}
          <div style={{padding:"0 16px"}}>
            <div className="mk">
              <div className="mkbar">
                {["#FF5F57","#FFBD2E","#28C840"].map(c=><div key={c} className="mkdot" style={{background:c}}/>)}
                <div className="mkurl">cotizr.app</div>
              </div>
              <div className="mkbody">
                <div className="mkf"><div className="mkfl">{T.mockTech}</div><div className="mkfv">Juan Ramírez · Electricista</div></div>
                <div className="mkf"><div className="mkfl">{T.mockClient}</div><div className="mkfv">María González · CDMX</div></div>
                <div className="mkai">
                  <div className="mkai-ic">{IC.brain}</div>
                  <div><div className="mkai-t">{T.mockAI}<span className="mkai-dots"><span/><span/><span/></span></div></div>
                </div>
                <div className="mkf"><div className="mkfl">Mano de obra · Labor</div><div className="mkfv" style={{color:"var(--blue)"}}>$2,400.00 × 1</div></div>
                <div className="mkf"><div className="mkfl">Cable THW 12 AWG</div><div className="mkfv" style={{color:"var(--blue)"}}>$185.00 × 15m</div></div>
                <div className="mktot"><div className="mktot-l">{T.mockTotal}</div><div className="mktot-v">$5,843.00</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="div"/>

      {/* HOW */}
      <section className="sec" id="how">
        <div className="sec-in">
          <div className="rv">
            <div className="stag">{T.howTag}</div>
            <h2 className="sh">{T.howH} <span className="sh2">{T.howH2}</span></h2>
          </div>
          <div className="steps rv" style={{transitionDelay:".1s"}}>
            {T.steps.map((s,i)=>(
              <div key={i} className="step">
                <div className="step-n">{s.n}</div>
                <div className="step-ic">{stepIcons[i]}</div>
                <div className="step-t">{s.t}</div>
                <div className="step-d">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="div"/>

      {/* FEATURES */}
      <section className="sec" id="features" style={{background:"var(--g50)"}}>
        <div className="sec-in">
          <div className="rv" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:24}}>
            <div><div className="stag">{T.featTag}</div><h2 className="sh">{T.featH} <span className="sh2">{T.featH2}</span></h2></div>
            <p className="ssub">{T.featSub}</p>
          </div>
          <div className="feats rv" style={{transitionDelay:".1s"}}>
            {T.feats.map((f,i)=>(
              <div key={i} className="feat" style={{background:"var(--w)"}}>
                <div className="feat-ic">{featIcons[i]}</div>
                <div className="feat-t">{f.t}</div>
                <div className="feat-d">{f.d}</div>
                {f.badge && <div className="feat-badge">{IC.bolt}{f.badge}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="div"/>

      {/* TESTIMONIALS */}
      <section className="sec">
        <div className="sec-in">
          <div className="rv" style={{textAlign:"center"}}>
            <div className="stag" style={{justifyContent:"center"}}>{T.testiTag}</div>
            <h2 className="sh">{T.testiH} <span className="sh2">{T.testiH2}</span></h2>
          </div>
          <div className="testis rv" style={{transitionDelay:".1s"}}>
            {T.testis.map((t,i)=>(
              <div key={i} className="testi">
                <div className="testi-stars">{[...Array(5)].map((_,j)=><span key={j}>{IC.star}</span>)}</div>
                <p className="testi-q">"{t.q}"</p>
                <div className="testi-a">
                  <div className="testi-av">{t.n[0]}{t.n.split(" ")[1]?.[0]}</div>
                  <div><div className="testi-n">{t.n}</div><div className="testi-r">{t.r}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="div"/>

      {/* PRICING */}
      <section className="sec" id="pricing" style={{background:"var(--g50)"}}>
        <div className="sec-in">
          <div className="rv" style={{textAlign:"center"}}>
            <div className="stag" style={{justifyContent:"center"}}>{T.priceTag}</div>
            <h2 className="sh">{T.priceH} <span className="sh2">{T.priceH2}</span></h2>
          </div>
          {/* BILLING TOGGLE */}
          <div className="billing-tog rv" style={{transitionDelay:".05s"}}>
            <span style={{color:!billingAnnual?"var(--g900)":"var(--g400)",fontWeight:!billingAnnual?700:400}}>{T.billing[0]}</span>
            <button className="billing-sw" onClick={()=>setBillingAnnual(p=>!p)}>
              <div className="billing-sw-k" style={{left:billingAnnual?23:3}}/>
            </button>
            <span style={{color:billingAnnual?"var(--g900)":"var(--g400)",fontWeight:billingAnnual?700:400}}>{T.billing[1]}</span>
            <span className="billing-badge">{T.billingBadge}</span>
          </div>
          {/* CARDS */}
          <div className="pricegrid rv" style={{transitionDelay:".1s"}}>
            {/* FREE */}
            <div className="pcard">
              <div className="pplan">{T.planFree}</div>
              <div className="pamt"><sup>$</sup>0<sub>{lang==="es"?"/mes":"/mo"}</sub></div>
              <p className="pdesc">{T.planFreeSub}</p>
              <ul className="pfeats">
                {T.freeItems.map((f,i)=>(
                  <li key={i}><span className="pck yes">{IC.check}</span>{f}</li>
                ))}
                {T.freeItemsNo.map((f,i)=>(
                  <li key={i} className="no"><span className="pck no">{IC.x}</span>{f}</li>
                ))}
              </ul>
              <button className="pbf" onClick={onStart}>{T.btnFree}</button>
            </div>
            {/* PRO */}
            <div className="pcard pro">
              <div className="ppop">{T.planProPopular}</div>
              <div className="pplan" style={{marginTop:16}}>{T.planPro}</div>
              <div className="pamt">
                <sup>$</sup>{proPrice}<sub>{lang==="es"?"/mes":"/mo"}</sub>
              </div>
              <p className="pdesc">{billingAnnual ? T.annualNote : T.planProSub}</p>
              <ul className="pfeats">
                {T.proItems.map((f,i)=>(
                  <li key={i}><span className="pck yes">{IC.check}</span>{f}</li>
                ))}
              </ul>
              <button className="pbp" onClick={goWA}>{IC.wa}{T.btnPro}</button>
              {proNote && <p className="pann">{proNote}</p>}
            </div>
          </div>

          {/* COMPARISON TABLE */}
          <div className="rv" style={{transitionDelay:".15s",marginTop:48}}>
            <div className="stag" style={{justifyContent:"center",marginBottom:16}}>{T.compTag}</div>
            <h3 style={{textAlign:"center",fontSize:22,fontWeight:700,color:"var(--g900)",letterSpacing:"-.5px",marginBottom:0}}>{T.compH}</h3>
          </div>
          <div className="comp rv" style={{transitionDelay:".2s"}}>
            <div className="comp-row head">
              <div className="comp-cell"></div>
              <div className="comp-cell">{T.planFree}</div>
              <div className="comp-cell pro-col">{T.planPro}</div>
            </div>
            {compRows.map(([label,free,pro],i)=>(
              <div key={i} className="comp-row" style={{background:i%2===0?"var(--w)":"var(--g50)"}}>
                <div className="comp-cell">{label}</div>
                <div className="comp-cell">
                  {free === true ? <span className="comp-check yes">{IC.check}</span>
                   : free === false ? <span className="comp-check no">{IC.x}</span>
                   : <span style={{fontSize:13,fontWeight:600,color:"var(--g600)"}}>{free}</span>}
                </div>
                <div className="comp-cell">
                  {pro === true ? <span className="comp-check pro-yes">{IC.check}</span>
                   : pro === false ? <span className="comp-check no">{IC.x}</span>
                   : <span style={{fontSize:13,fontWeight:600,color:"var(--blue)"}}>{pro}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="div"/>

      {/* CTA */}
      <section className="cta-sec">
        <div className="rv">
          <div className="cta-badge"><span className="cta-dot"/>{T.ctaTag}</div>
          <h2 className="ctah">{T.ctaH} <span className="ctah-blue">{T.ctaSpan}</span></h2>
          <p className="ctasub">{T.ctaSub}</p>
          <button className="ctabtn" onClick={onStart}>{IC.bolt}{T.ctaBtn}</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div className="nlogo" style={{width:24,height:24,borderRadius:6}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:12,height:12}}><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/><path d="M9 12h6M9 16h4"/></svg></div>
          <span className="foot-c">© 2026 Cotizr · {T.footerCopy}</span>
        </div>
        <div className="foot-links">
          <a href="#">{T.privacy}</a>
          <a href="#">{T.terms}</a>
          <a href={`mailto:hola@cotizr.app`}>{T.contact}</a>
        </div>
      </footer>
    </div>
  );
}