import { FormEvent, useEffect, useState } from "react";

const media = "/cosmoq/";
const WHATSAPP_NUMBER = "22891932807";
const WHATSAPP_DISPLAY = "+228 91 93 28 07";
const CONTACT_EMAIL = "jandjtechh@gmail.com";

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function buildMailtoUrl(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const navigation = [
  { label: "Approche", href: "#approche" },
  { label: "Projets", href: "#projects" },
  { label: "Expertises", href: "#products" },
  { label: "Méthode", href: "#steps" },
  { label: "Tarifs", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const projectTypes = [
  "Site Vitrine / E-Commerce",
  "Plateforme Web / SaaS",
  "Application Mobile",
  "Outil Métier Sur Mesure",
];

const questions = [
  {
    question: "Qu'est-ce que JI & JI ?",
    answer:
      "JI & JI est une startup de solutions numériques qui conçoit des applications web, plateformes métiers, sites vitrines et outils sur mesure pour accélérer la croissance des entreprises.",
  },
  {
    question: "Quels types de projets réalisez-vous ?",
    answer:
      "Nous développons des plateformes SaaS, des applications de gestion (Soukoul, Workly), des portails immobiliers ou fintech (MKT Invest), des portails institutionnels (Ascencia Keyce Togo) et des vitrines de marque (Vitrine Bahia).",
  },
  {
    question: "Comment se déroule un projet avec votre startup ?",
    answer:
      "Nous avançons par itérations courtes : cadrage rapide de vos besoins, maquettage UI/UX, développement agile avec démonstrations régulières et mise en ligne accompagnée.",
  },
  {
    question: "Vos solutions sont-elles sécurisées et évolutives ?",
    answer:
      "Oui. Chaque produit est pensé avec des standards modernes de sécurité, des performances optimisées et une architecture modulaire capable d'évoluer avec votre activité.",
  },
  {
    question: "En combien de temps livrez-vous une première version ?",
    answer:
      "Selon la complexité, un site vitrine ou un MVP fonctionnel est livré en quelques semaines, avec des points d'étape transparents à chaque phase.",
  },
  {
    question: "Pouvez-vous connecter nos outils et moyens de paiement ?",
    answer:
      "Tout à fait. Nous intégrons vos API, CRM, systèmes de paiement (Mobile Money, cartes bancaires), outils analytiques ou bases de données pour centraliser vos opérations.",
  },
  {
    question: "Proposez-vous un accompagnement après la mise en ligne ?",
    answer:
      "Oui, nous assurons la maintenance, les mises à jour, le suivi de performance et l'ajout de nouvelles fonctionnalités au fil de votre croissance.",
  },
  {
    question: "Comment démarrer une collaboration avec JI & JI ?",
    answer:
      "Cliquez sur « Démarrer un projet » pour nous décrire votre besoin sur WhatsApp ou par e-mail, et recevez une proposition claire sous 24h.",
  },
];

const productTabs = [
  {
    label: "Web & SaaS",
    projectTag: "Workly · Plateforme Collaborative",
    title: "Plateformes Sur Mesure",
    copy: "Des applications web rapides, intuitives et pensées pour automatiser vos opérations et offrir une expérience utilisateur irréprochable.",
    points: [
      "Architecture moderne et évolutive",
      "Interfaces claires orientées conversion",
      "Déploiement rapide et suivi continu",
    ],
    image: "/projects/workly/shot-1.jpg",
    alt: "Workly - Plateforme collaborative sur mesure conçue par JI & JI",
  },
  {
    label: "Fintech & Immo",
    projectTag: "MKT Invest · Portail Immobilier",
    title: "Portails Immobiliers & Investissement",
    copy: "Plateforme immobilière et d'investissement conçue sur mesure avec recherche avancée, fiches de biens détaillées et suivi de portefeuille en temps réel.",
    points: [
      "Recherche avancée et fiches de biens détaillées",
      "Suivi de portefeuille et indicateurs en temps réel",
      "Gestion multi-utilisateurs et accès sécurisés",
    ],
    image: "/projects/mkt-invest/shot-1.png",
    alt: "MKT Invest - Portail immobilier et d'investissement conçu par JI & JI",
  },
  {
    label: "E-Commerce",
    projectTag: "Vitrine Bahia · Maison de Luxe",
    title: "Vitrines de Marque & E-Commerce",
    copy: "Site vitrine immersif mettant en valeur les collections, l'identité visuelle et une expérience d'achat fluide sur mobile et desktop.",
    points: [
      "Direction artistique premium alignée sur votre marque",
      "Parcours d'achat fluide et rapide sur mobile",
      "Catalogue dynamique, paiements et SEO soigné",
    ],
    image: "/projects/vitrine-bahia/shot-1.png",
    alt: "Vitrine Bahia - Site vitrine et e-commerce conçu par JI & JI",
  },
];

const steps = [
  {
    number: "01.",
    phase: "Comprendre",
    duration: "1 à 2 semaines",
    image: "/projects/soukoul/shot-1.jpg",
    title: "Cadrage & Vision Produit",
    copy: "Nous analysons vos objectifs, vos utilisateurs et vos contraintes pour définir une feuille de route claire et pragmatique.",
    bullets: [
      "Atelier découverte rapide et ciblé.",
      "Définition des fonctionnalités prioritaires.",
      "Architecture technique adaptée à votre budget.",
    ],
  },
  {
    number: "02.",
    phase: "Concevoir & construire",
    duration: "3 à 8 semaines",
    image: "/projects/workly/shot-1.jpg",
    title: "Design UI/UX & Développement",
    copy: "Nous concevons des interfaces modernes et développons votre solution par itérations courtes avec des démos régulières.",
    bullets: [
      "Maquettes haute fidélité et validation rapide.",
      "Développement front-end et back-end soigné.",
      "Tests continus sur desktop et mobile.",
    ],
  },
  {
    number: "03.",
    phase: "Lancer & faire grandir",
    duration: "Accompagnement continu",
    image: "/projects/mkt-invest/shot-1.png",
    title: "Lancement & Croissance",
    copy: "Mise en production sécurisée, formation de vos équipes et accompagnement continu pour faire évoluer votre produit.",
    bullets: [
      "Déploiement fluide et haute disponibilité.",
      "Suivi analytique et optimisations SEO.",
      "Évolutions fonctionnelles et support réactif.",
    ],
  },
];

const projectsList = [
  {
    id: "soukoul",
    chapter: "PROJET 01",
    title: "Soukoul - Gestion de Campus",
    copy: "Cartographie synoptique des effectifs, des absences et de la vie universitaire, pilotable en un coup d'œil par promotion et par période.",
    shots: ["/projects/soukoul/shot-1.jpg"],
  },
  {
    id: "mkt-invest",
    chapter: "PROJET 02",
    title: "MKT Invest - Portail Immobilier",
    copy: "Plateforme immobilière et d'investissement avec recherche avancée, fiches de biens détaillées et suivi de portefeuille en temps réel.",
    shots: [
      "/projects/mkt-invest/shot-1.png",
      "/projects/mkt-invest/shot-2.png",
      "/projects/mkt-invest/shot-3.png",
    ],
  },
  {
    id: "vitrine-bahia",
    chapter: "PROJET 03",
    title: "Vitrine Bahia - Maison de Luxe",
    copy: "Site vitrine immersif mettant en valeur les collections, l'identité visuelle et une expérience d'achat fluide sur mobile et desktop.",
    shots: [
      "/projects/vitrine-bahia/shot-1.png",
      "/projects/vitrine-bahia/shot-2.png",
      "/projects/vitrine-bahia/shot-3.png",
    ],
  },
  {
    id: "workly",
    chapter: "PROJET 04",
    title: "Workly - Espace Collaboratif",
    copy: "Plateforme de gestion de projets et de production collaborative avec suivi d'avancement, chapitres et statistiques d'équipe.",
    shots: ["/projects/workly/shot-1.jpg"],
  },
  {
    id: "ascencia-keyce",
    chapter: "PROJET 05",
    title: "Ascencia Keyce Togo - Portail Campus",
    copy: "Portail éditorial et vitrine académique moderne pour le campus de Lomé : actualités, événements, fil d'info et présentation des formations.",
    shots: [
      "/projects/ascencia-keyce/shot-1.jpg",
      "/projects/ascencia-keyce/shot-2.jpg",
      "/projects/ascencia-keyce/shot-3.jpg",
    ],
  },
];

const securityCards = [
  {
    title: "Chiffrement des données",
    copy: "Flux HTTPS natifs et hachage sécurisé de bout en bout pour protéger chaque échange.",
    foot: "AES-256 · TLS 1.3",
  },
  {
    title: "Contrôle d'accès",
    copy: "Rôles granulaires par profil, sessions signées et traçabilité complète des actions.",
    foot: "Multi-rôles",
  },
  {
    title: "Monitoring continu",
    copy: "Surveillance 24/7, alertes proactives et hébergement haute disponibilité.",
    foot: "99,9 % SLA",
  },
  {
    title: "Sauvegardes auto",
    copy: "Backups quotidiens chiffrés et plan de reprise rapide en cas d'incident.",
    foot: "Quotidien",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m4 10.2 3.7 3.6L16 5.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppSvg() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.86 9.86 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.76-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function SectionLabel({ children: _children }: { children: string }) {
  return null;
}

function SectionHeading({
  id,
  label,
  title,
  copy,
  centered = false,
}: {
  id?: string;
  label: string;
  title: string;
  copy?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading--center" : ""}`} data-reveal>
      <SectionLabel>{label}</SectionLabel>
      <h2 id={id}>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function SiteHeader({ onOpenContact, hideBrand = false }: { onOpenContact: () => void; hideBrand?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 18);
        ticking = false;
      });
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}${hideBrand ? " is-brand-hidden" : ""}`}>
      <div className="nav-shell">
        <a className="brand-link" href="#top" aria-label="JI & JI accueil" onClick={closeMenu}>
          <img src={`${media}jiji-logo-white.png`} alt="JI & JI" />
        </a>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {navigation.map((item) => (
            <a href={item.href} key={item.label}>{item.label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="button button--light button--nav"
            onClick={() => {
              closeMenu();
              onOpenContact();
            }}
          >
            Démarrer <ArrowIcon diagonal />
          </button>
          <button
            className={`menu-toggle${menuOpen ? " is-active" : ""}`}
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>
      </div>
      <nav className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`} aria-label="Navigation mobile">
        {navigation.map((item) => (
          <a href={item.href} key={item.label} onClick={closeMenu}>{item.label}<ArrowIcon diagonal /></a>
        ))}
        <button
          type="button"
          className="mobile-nav-cta"
          onClick={() => {
            closeMenu();
            onOpenContact();
          }}
        >
          Démarrer un projet<ArrowIcon diagonal />
        </button>
      </nav>
    </header>
  );
}

function App() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [projectShots, setProjectShots] = useState<Record<string, number>>({
    soukoul: 0,
    "mkt-invest": 1,
    "vitrine-bahia": 1,
    workly: 0,
    "ascencia-keyce": 0,
  });
  const [lightbox, setLightbox] = useState<{
    title: string;
    shots: string[];
    index: number;
  } | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [contactType, setContactType] = useState(projectTypes[0]);
  const [contactNeed, setContactNeed] = useState("");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const [duplicateLogoVisible, setDuplicateLogoVisible] = useState(false);

  useEffect(() => {
    const aboutSeal = document.querySelector<HTMLElement>(".about-seal");
    const footerBrand = document.querySelector<HTMLElement>(".footer-brand");
    if ((!aboutSeal && !footerBrand) || !("IntersectionObserver" in window)) return;
    let aboutVisible = false;
    let footerVisible = false;
    const sync = () => setDuplicateLogoVisible(aboutVisible || footerVisible);

    const aboutObserver = new IntersectionObserver(
      ([entry]) => {
        aboutVisible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.9, rootMargin: "0px 0px -22% 0px" },
    );
    const footerObserver = new IntersectionObserver(
      ([entry]) => {
        footerVisible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.9 },
    );
    if (aboutSeal) aboutObserver.observe(aboutSeal);
    if (footerBrand) footerObserver.observe(footerBrand);
    return () => {
      aboutObserver.disconnect();
      footerObserver.disconnect();
    };
  }, []);
  const [inlineWhatsAppVisible, setInlineWhatsAppVisible] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-whatsapp-inline]"));
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        });
        setInlineWhatsAppVisible(visibleSet.size > 0);
      },
      { threshold: 0.05 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const wrappers = Array.from(document.querySelectorAll<HTMLElement>("[data-stack-wrapper]"));
    if (!wrappers.length) return;

    let ticking = false;
    const updateCards = () => {
      const vh = window.innerHeight || 1;
      const stickyTop = window.innerWidth <= 860 ? 62 : 68;
      wrappers.forEach((wrapper) => {
        const card = wrapper.querySelector<HTMLElement>("[data-stack-card]");
        if (!card) return;
        if (wrapper.parentElement?.lastElementChild === wrapper) {
          if (card.dataset.stackState !== "flat") {
            card.style.transform = "translate3d(0, 0, 0) scale(1)";
            card.style.opacity = "1";
            card.dataset.stackState = "flat";
          }
          return;
        }
        const rect = wrapper.getBoundingClientRect();
        if (rect.top > vh + 80 || rect.bottom < -80) return;
        const progress = Math.min(1, Math.max(0, (stickyTop - rect.top) / vh));
        const scale = (1 - progress * 0.055).toFixed(3);
        const opacity = (1 - progress * 0.52).toFixed(2);
        const state = `${scale}:${opacity}`;
        if (card.dataset.stackState !== state) {
          card.style.transform = `translate3d(0, 0, 0) scale(${scale})`;
          card.style.opacity = opacity;
          card.dataset.stackState = state;
        }
      });
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateCards);
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!contactOpen && !lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setContactOpen(false);
        setLightbox(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [contactOpen, lightbox]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    let raf = 0;
    let timeout = 0;
    const start = performance.now();
    const duration = 1050;
    document.body.style.overflow = "hidden";
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setLoadProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeout = window.setTimeout(() => {
          setLoaderDone(true);
          document.body.style.overflow = "";
        }, 320);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, []);

  const currentProduct = productTabs[activeProduct];

  const marqueeItems = [
    "Plateformes SaaS",
    "Applications mobiles",
    "Portails immobiliers",
    "Sites vitrines",
    "E-commerce",
    "Outils métiers",
    "Paiements Mobile Money",
    "Design d'interfaces",
  ];

  const openContactModal = (presetType?: string) => {
    if (presetType) {
      setContactType(presetType);
    }
    setContactSent(false);
    setContactOpen(true);
  };

  const formattedInquiry = [
    "Bonjour JI & JI,",
    "Je souhaite démarrer un projet et collaborer avec vous.",
    contactName.trim() ? `• Nom / Entreprise : ${contactName.trim()}` : "",
    contactInfo.trim() ? `• Contact : ${contactInfo.trim()}` : "",
    `• Type de projet : ${contactType}`,
    contactNeed.trim() ? `• Besoin : ${contactNeed.trim()}` : "",
    "Dans l'attente de votre retour,\nCordialement.",
  ]
    .filter(Boolean)
    .join("\n\n");

  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactHoney, setContactHoney] = useState("");
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  const sanitizeField = (value: string, maxLen: number) =>
    value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLen);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactSubmitting) return;
    // Honeypot anti-bot trap: silently ignore automated submissions
    if (contactHoney.trim() !== "") return;
    // Client-side rate limit (10s cooldown between submissions)
    const now = Date.now();
    if (now - lastSubmitAt < 10000) return;

    const safeName = sanitizeField(contactName, 100);
    const safeInfo = sanitizeField(contactInfo, 120);
    const safeNeed = sanitizeField(contactNeed, 2000);
    if (!safeName || !safeInfo || !safeNeed) return;

    setLastSubmitAt(now);
    setContactSubmitting(true);

    // 1. Open WhatsApp immediately (inside user gesture so popup blockers allow it)
    window.open(buildWhatsAppUrl(formattedInquiry), "_blank", "noopener,noreferrer");

    // 2. Simultaneously send the email silently in the background
    fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `Nouveau projet (${contactType}) - ${safeName || "JI & JI"}`,
        _template: "table",
        _honey: "",
        Nom_ou_Entreprise: safeName,
        Contact: safeInfo,
        Type_de_projet: contactType,
        Besoin: safeNeed,
      }),
    }).catch(() => {
      // Non-blocking: WhatsApp is already opened and fallback links are shown
    }).finally(() => {
      setContactSubmitting(false);
      setContactSent(true);
    });
  };

  const handleEmailFallback = () => {
    const subject = `Nouveau projet (${contactType}) - ${contactName.trim() || "Demande JI & JI"}`;
    window.location.href = buildMailtoUrl(subject, formattedInquiry);
    setContactSent(true);
  };

  return (
    <div className={`site-shell${loaderDone ? "" : " is-loading"}`} id="top">
      <div className={`preloader${loaderDone ? " is-done" : ""}`} aria-hidden={loaderDone} role="status">
        <div className="preloader-center">
          <div className="preloader-logo-wrap">
            <img src={`${media}jiji-logo-white.png`} alt="JI & JI" />
          </div>
        </div>
        <div className="preloader-bottom">
          <span className="preloader-count">{loadProgress}<small>%</small></span>
        </div>
      </div>
      <SiteHeader onOpenContact={() => openContactModal()} hideBrand={duplicateLogoVisible} />
      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true" />
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-enter" style={{ animationDelay: "120ms" }}>
              <span>Des solutions digitales</span>
              <span>innovantes</span>
              <span>pour votre <em>entreprise</em></span>
            </h1>
            <p className="hero-subtitle hero-enter" style={{ animationDelay: "260ms" }}>
              Accélérez votre transformation digitale avec JI &amp; JI : plateformes SaaS, applications métiers et sites vitrines conçus pour la performance.
            </p>
            <div className="hero-actions hero-enter" style={{ animationDelay: "360ms" }}>
              <button type="button" className="button button--light" onClick={() => openContactModal()}>
                Démarrer un projet <ArrowIcon diagonal />
              </button>
              <a className="button button--outline" href="#projects">
                Voir nos réalisations <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>

        <div className="marquee-zone" aria-label="Nos savoir-faire">
          <div className="marquee-band marquee-band--dark" aria-hidden="true">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span className="marquee-item" key={`d-${i}`}>{item}<em>/</em></span>
              ))}
            </div>
          </div>
          <div className="marquee-band marquee-band--light">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span className="marquee-item" key={`l-${i}`}>{item}<em>✦</em></span>
              ))}
            </div>
          </div>
        </div>

        <section className="highlight-section section-wrap" id="about" aria-labelledby="about-title" data-reveal>
          <div className="highlight-copy">
            <h2 id="about-title" className="about-heading">
              Qui est <em>JI &amp; JI</em> ?
            </h2>
            <p>
              Nous aidons les entreprises à <span>réinventer leur croissance</span> grâce à nos solutions numériques sur mesure, plateformes web et interfaces modernes. Gagnez en agilité, en impact et en performance.
            </p>
          </div>
          <div className="highlight-visual">
            <div className="about-seal" aria-label="Sceau JI & JI">
              <div className="about-seal-core">
                <img src={`${media}jiji-logo-white.png`} alt="JI & JI" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap exceptional-section" id="approche" aria-labelledby="exceptional-title">
          <div className="approche-header" data-reveal>
            <div>
              <SectionLabel>NOTRE APPROCHE</SectionLabel>
              <h2 id="exceptional-title" className="approche-title">
                Ce qui distingue<br />
                <em>JI &amp; JI</em><span className="approche-dot">.</span>
              </h2>
            </div>
          </div>
          <div className="approche-list" data-reveal>
            {[
              {
                num: "01",
                tag: "RAPIDITÉ",
                title: "Vélocité",
                copy: "Des livraisons rapides par itérations courtes pour mettre vos produits en ligne sans attendre et suivre le rythme de votre activité.",
              },
              {
                num: "02",
                tag: "SUR MESURE",
                title: "Maîtrise technique",
                copy: "Des architectures solides et des interfaces pensées pour épouser votre métier - jamais l'inverse. Aucun thème, aucun modèle : du code écrit pour vous.",
              },
              {
                num: "03",
                tag: "FIABILITÉ",
                title: "Contrôle",
                copy: "Des outils clairs et sécurisés pour piloter votre activité en toute sérénité. Vous gardez la main, nous veillons sur la machine.",
              },
              {
                num: "04",
                tag: "AGILITÉ",
                title: "Flexibilité",
                copy: "Une approche ouverte qui s'intègre naturellement à votre écosystème existant, et une équipe à taille humaine qui répond vite - et bien.",
              },
            ].map((item) => (
              <article
                key={item.num}
                className="approche-row"
                role="button"
                tabIndex={0}
                onClick={() => openContactModal()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openContactModal();
                  }
                }}
              >
                <div className="approche-meta">
                  <span className="approche-num">{item.num}</span>
                  <span className="approche-tag">{item.tag}</span>
                </div>
                <h3 className="approche-row-title">{item.title}</h3>
                <p className="approche-row-copy">{item.copy}</p>
                <span className="approche-circle" aria-hidden="true">
                  <ArrowIcon diagonal />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects" aria-labelledby="projects-title">
          <SectionHeading
            id="projects-title"
            label="NOS PROJETS"
            title="Réalisations & Vitrine"
            copy="Découvrez nos solutions numériques conçues sur mesure : gestion de campus, plateforme immobilière, espace collaboratif et vitrine de marque."
          />
          <div className="projects-chapters">
            {projectsList.map((project) => {
              const activeShot = projectShots[project.id] ?? 0;
              return (
                <div key={project.id} className="project-chapter-wrapper" data-stack-wrapper>
                  <article className="project-chapter" data-stack-card>
                    <div className="project-chapter-copy">
                      <span className="project-chapter-label">
                        {project.chapter}
                      </span>
                      <h3>{project.title}</h3>
                      <p>{project.copy}</p>
                      {project.shots.length > 1 && (
                        <div className="project-shot-switcher" role="tablist" aria-label={`Vues de ${project.title}`}>
                          {project.shots.map((shot, shotIdx) => (
                            <button
                              key={shot}
                              type="button"
                              role="tab"
                              aria-selected={activeShot === shotIdx}
                              className={activeShot === shotIdx ? "is-active" : ""}
                              onClick={() =>
                                setProjectShots((prev) => ({
                                  ...prev,
                                  [project.id]: shotIdx,
                                }))
                              }
                            >
                              Vue {shotIdx + 1}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div
                      className="project-chapter-media"
                      onClick={() =>
                        setLightbox({
                          title: project.title,
                          shots: project.shots,
                          index: activeShot,
                        })
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setLightbox({
                            title: project.title,
                            shots: project.shots,
                            index: activeShot,
                          });
                        }
                      }}
                      aria-label={`Agrandir ${project.title}`}
                    >
                      <img
                        src={project.shots[activeShot]}
                        alt={`${project.title} - aperçu ${activeShot + 1}`}
                        loading="lazy"
                      />
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section-wrap products-section" id="products" aria-labelledby="products-title">
          <div className="products-heading">
            <SectionHeading
              id="products-title"
              label="EXPERTISES"
              title="Solutions Multiples"
              copy="Nous accompagnons les secteurs clés avec des produits numériques sur mesure."
            />
            <div className="product-selector" role="tablist" aria-label="Catégories de solutions" data-reveal>
              {productTabs.map((product, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeProduct === index}
                  className={activeProduct === index ? "is-active" : ""}
                  onClick={() => setActiveProduct(index)}
                  key={product.label}
                >
                  {product.label}<ArrowIcon diagonal />
                </button>
              ))}
            </div>
          </div>
          <div className="product-showcase" data-reveal>
            <div className="product-copy product-copy--animate" key={`copy-${activeProduct}`} aria-live="polite">
              <span className="feature-index">
                JI &amp; JI / {String(activeProduct + 1).padStart(2, "0")} - {currentProduct.projectTag}
              </span>
              <h3>{currentProduct.title}</h3>
              <p>{currentProduct.copy}</p>
              <ul>
                {currentProduct.points.map((point) => <li key={point}><CheckIcon />{point}</li>)}
              </ul>
              <button
                type="button"
                className="text-link text-link--button"
                onClick={() => openContactModal(activeProduct === 2 ? "Site Vitrine / E-Commerce" : "Plateforme Web / SaaS")}
              >
                Lancer un projet {currentProduct.label} <ArrowIcon diagonal />
              </button>
            </div>
            <figure className="product-image">
              <img
                key={`img-${activeProduct}`}
                className="product-image--animate"
                src={currentProduct.image}
                alt={currentProduct.alt}
                loading="lazy"
              />
              <span className="product-image-glow" />
            </figure>
          </div>
        </section>

        <section className="section-wrap steps-section" id="steps" aria-labelledby="steps-title">
          <SectionHeading
            id="steps-title"
            label="MÉTHODOLOGIE"
            title="3 Étapes pour Lancer"
            copy="De l'idée initiale à la mise en ligne, un accompagnement simple et structuré."
          />
          <div className="steps-stack">
            {steps.map((step, index) => (
              <div className="step-stack-wrapper" data-stack-wrapper key={step.number}>
                <article className={`step-stack-card step-stack-card--${index + 1}`} data-stack-card>
                  <div className="step-stack-aside">
                    <div className="step-stack-head">
                      <span className="step-stack-num">{String(index + 1).padStart(2, "0")}</span>
                      <span className="step-stack-phase">{step.phase}</span>
                    </div>
                    <div className="step-stack-meta">
                      <span>Durée indicative</span>
                      <strong>{step.duration}</strong>
                    </div>
                  </div>
                  <div className="step-stack-body">
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                    <ul>
                      {step.bullets.map((bullet, bIdx) => (
                        <li key={bullet}><span>{String(bIdx + 1).padStart(2, "0")}</span>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="section-wrap security-section" id="security" aria-labelledby="security-title">
          <div className="security-copy" data-reveal>
            <SectionLabel>FIABILITÉ &amp; SÉCURITÉ</SectionLabel>
            <h2 id="security-title">Sécurité Multi-Niveaux</h2>
            <p>Protégez vos données et celles de vos utilisateurs grâce à des bonnes pratiques modernes : chiffrement, contrôle d'accès et hébergement fiable.</p>
          </div>
          <div className="security-visual security-visual--oblique" data-reveal>
            <div className="security-aura" />
            {securityCards.map((card, index) => (
              <article
                className={`security-oblique-card ${index === 1 || index === 2 ? "is-down" : "is-up"}`}
                key={card.title}
              >
                <div className="security-oblique-body">
                  <h3>{card.title}</h3>
                  <p>{card.copy}</p>
                </div>
                <span className="security-oblique-foot">{card.foot}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap pricing-section" id="pricing" aria-labelledby="pricing-title">
          <SectionHeading
            id="pricing-title"
            label="TARIFS"
            title="Des offres adaptées à chaque ambition"
            copy="Choisissez la formule qui correspond à votre entreprise et évoluez à votre rythme."
            centered
          />
          <div className="billing-controls" role="group" aria-label="Fréquence de facturation" data-reveal>
            <button type="button" className={billing === "monthly" ? "is-active" : ""} onClick={() => setBilling("monthly")}>Mensuel</button>
            <button type="button" className={billing === "yearly" ? "is-active" : ""} onClick={() => setBilling("yearly")}>Annuel <span>-30%</span></button>
          </div>
          <div className="pricing-grid">
            <article className="price-plan" data-reveal>
              <div className="plan-heading"><span>01 / LANCEMENT</span><h3>Essentiel</h3><p>Idéal pour lancer votre présence digitale.</p></div>
              <div className="plan-price"><strong>{billing === "monthly" ? "30 000" : "21 000"} FCFA</strong><span>/mois</span></div>
              <button type="button" className="button button--outline" onClick={() => openContactModal("Site Vitrine / E-Commerce")}>Choisir Essentiel <ArrowIcon diagonal /></button>
              <ul className="plan-features">
                {[
                  "Site vitrine ou landing page moderne",
                  "Design responsive mobile & desktop",
                  "Hébergement & certificat SSL inclus",
                  "Statistiques de visites essentielles",
                  "Support par e-mail & WhatsApp",
                  "Mises à jour de contenu mensuelles",
                ].map((item) => <li key={item}><CheckIcon />{item}</li>)}
              </ul>
              <p className="plan-proof">Adopté par les PME et créateurs au Togo</p>
            </article>
            <article className="price-plan price-plan--featured" data-reveal>
              <div className="plan-highlight" aria-hidden="true" />
              <div className="plan-heading"><span>02 / CROISSANCE</span><h3>Business</h3><p>Pour digitaliser et accélérer vos opérations.</p></div>
              <div className="plan-price"><strong>{billing === "monthly" ? "60 000" : "42 000"} FCFA</strong><span>/mois</span></div>
              <button type="button" className="button button--light" onClick={() => openContactModal("Plateforme Web / SaaS")}>Choisir Business <ArrowIcon diagonal /></button>
              <ul className="plan-features">
                {[
                  "Tout ce qui est inclus dans Essentiel",
                  "Plateforme web ou boutique e-commerce",
                  "Intégrations paiements & outils métiers",
                  "Tableaux de bord de suivi en temps réel",
                  "Assistance prioritaire 7j/7",
                  "Optimisations SEO & performances",
                ].map((item) => <li key={item}><CheckIcon />{item}</li>)}
              </ul>
              <p className="plan-proof">L'offre préférée des entreprises en croissance</p>
            </article>
            <article className="price-plan price-plan--enterprise" data-reveal>
              <div className="plan-heading"><span>03 / ENTREPRISE</span><h3>Sur Mesure</h3><p>Une solution complète pensée pour votre structure.</p></div>
              <div className="enterprise-price">Conçu sur mesure pour votre entreprise</div>
              <button type="button" className="button button--outline" onClick={() => openContactModal("Outil Métier Sur Mesure")}>Demander un devis <ArrowIcon diagonal /></button>
              <ul className="plan-features">
                {[
                  "Application web ou mobile dédiée",
                  "Accompagnement technique dédié",
                  "Architecture haute disponibilité",
                  "Accès API & connexions ERP/CRM",
                  "Évolutions et fonctionnalités illimitées",
                ].map((item) => <li key={item}><CheckIcon />{item}</li>)}
              </ul>
            </article>
          </div>
        </section>

        <section className="section-wrap faq-section" id="faq" aria-labelledby="faq-title">
          <div className="faq-intro" data-reveal>
            <SectionLabel>FAQ</SectionLabel>
            <h2 id="faq-title">Questions fréquentes</h2>
            <p>Tout savoir sur notre startup, nos délais et nos solutions numériques.</p>
            <button type="button" className="text-link text-link--button" onClick={() => openContactModal()}>
              Poser une question <ArrowIcon diagonal />
            </button>
          </div>
          <div className="faq-list" data-reveal>
            {questions.map((item, index) => {
              const isOpen = openQuestion === index;
              return (
                <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenQuestion(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-plus" aria-hidden="true" />
                  </button>
                  <div className="faq-answer" id={`faq-answer-${index}`} aria-hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="closing-glow" aria-hidden="true" />
          <div className="closing-content" data-reveal>
            <SectionLabel>PASSONS À L'ACTION</SectionLabel>
            <h2>Construisons votre produit<br /><span>avec JI &amp; JI</span></h2>
            <p>Sites vitrines, plateformes métiers et applications sur mesure pour accélérer votre croissance.</p>
            <div className="closing-actions">
              <button type="button" className="button button--light" onClick={() => openContactModal()}>
                Démarrer un projet <ArrowIcon diagonal />
              </button>
              <a
                className="button button--outline"
                data-whatsapp-inline
                href={buildWhatsAppUrl("Bonjour JI & JI, je souhaite échanger à propos d'un projet digital.")}
                target="_blank"
                rel="noreferrer"
              >
                <span className="wa-inline-icon"><WhatsAppSvg /></span>
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer site-footer--unified">
        <div className="footer-main">
          <div className="footer-brand-col">
            <a className="brand-link footer-brand" href="#top" aria-label="JI & JI accueil">
              <img src={`${media}jiji-logo-white.png`} alt="JI & JI" />
            </a>
            <p className="footer-tagline">
              Startup de solutions numériques sur mesure - Lomé,&nbsp;Togo.
            </p>
          </div>

          <nav className="footer-nav-col" aria-label="Navigation pied de page">
            <span className="footer-col-title">Navigation</span>
            <div className="footer-nav-grid">
              <a href="#top">Accueil</a>
              <a href="#approche">Approche</a>
              <a href="#projects">Projets</a>
              <a href="#products">Expertises</a>
              <a href="#steps">Méthodologie</a>
              <a href="#security">Sécurité</a>
              <a href="#pricing">Tarifs</a>
              <a href="#faq">FAQ</a>
            </div>
          </nav>

          <div className="footer-contact-col">
            <span className="footer-col-title">Contact &amp; Réseaux</span>
            <div className="footer-socials" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
              <a
                className="footer-social-icon"
                href={buildWhatsAppUrl("Bonjour JI & JI, je souhaite discuter d'un projet numérique.")}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title={WHATSAPP_DISPLAY}
              >
                <WhatsAppSvg />
              </a>
              <a
                className="footer-social-icon"
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email"
                title={CONTACT_EMAIL}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
              <a className="footer-social-icon" href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a className="footer-social-icon" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a className="footer-social-icon" href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-legal">
          <span>© 2026 JI &amp; JI - Tous droits réservés.</span>
        </div>
      </footer>

      <a
        className={`whatsapp-fab${inlineWhatsAppVisible || contactOpen ? " is-hidden" : ""}`}
        href={buildWhatsAppUrl("Bonjour JI & JI, je souhaite discuter d'un projet numérique.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Discuter avec JI & JI sur WhatsApp"
        aria-hidden={inlineWhatsAppVisible || contactOpen}
        tabIndex={inlineWhatsAppVisible || contactOpen ? -1 : 0}
      >
        <span className="whatsapp-fab-icon"><WhatsAppSvg /></span>
        <span className="whatsapp-fab-label">WhatsApp</span>
      </a>

      {contactOpen && (
        <div
          className="brief-page"
          role="dialog"
          aria-modal="true"
          aria-label="Démarrer un projet avec JI & JI"
        >
          <div className="brief-topbar">
            <a className="brand-link" href="#top" onClick={() => setContactOpen(false)} aria-label="JI & JI">
              <img src={`${media}jiji-logo-white.png`} alt="JI & JI" />
            </a>
            <button
              type="button"
              className="brief-close-btn"
              onClick={() => setContactOpen(false)}
              aria-label="Fermer et retourner au site"
            >
              <span>Fermer</span>
              <i aria-hidden="true">✕</i>
            </button>
          </div>

          <div className="brief-shell">
            <div className="brief-intro">
              <span className="brief-eyebrow">NOUVEAU PROJET</span>
              <h2 className="brief-title">
                Démarrer votre<br /><em>projet</em>
              </h2>
              <p className="brief-lead">
                Décrivez votre idée en quelques lignes. Votre demande est transmise simultanément par e-mail et sur WhatsApp à notre équipe.
              </p>

              <div className="brief-direct-card">
                <div className="brief-direct-row">
                  <span>WhatsApp</span>
                  <strong>{WHATSAPP_DISPLAY}</strong>
                </div>
                <div className="brief-direct-row">
                  <span>E-mail</span>
                  <strong>{CONTACT_EMAIL}</strong>
                </div>
                <div className="brief-direct-row">
                  <span>Réponse</span>
                  <strong>Sous 24h - Lomé, Togo</strong>
                </div>
              </div>
            </div>

            <div className="brief-card">
              {contactSent ? (
                <div className="brief-success">
                  <div className="brief-success-icon">
                    <CheckIcon />
                  </div>
                  <h3>Votre brief est envoyé</h3>
                  <p>
                    Nous avons bien transmis votre demande par e-mail et ouvert WhatsApp avec votre message pré-rempli. Si besoin, vous pouvez utiliser les raccourcis ci-dessous :
                  </p>
                  <div className="brief-success-actions">
                    <a
                      className="brief-submit-btn"
                      href={buildWhatsAppUrl(formattedInquiry)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="wa-inline-icon"><WhatsAppSvg /></span>
                      Ouvrir WhatsApp <ArrowIcon diagonal />
                    </a>
                    <button
                      type="button"
                      className="brief-secondary-btn"
                      onClick={handleEmailFallback}
                    >
                      Renvoyer par e-mail
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="brief-form">
                  <input
                    type="text"
                    name="_honey"
                    value={contactHoney}
                    onChange={(e) => setContactHoney(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
                  />
                  <div className="brief-field">
                    <label>Type de projet</label>
                    <div className="brief-type-grid" role="group" aria-label="Type de projet">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`brief-type-pill${contactType === type ? " is-active" : ""}`}
                          onClick={() => setContactType(type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="brief-row">
                    <div className="brief-field">
                      <label htmlFor="brief-name">Nom ou entreprise</label>
                      <input
                        id="brief-name"
                        type="text"
                        required
                        maxLength={100}
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Ex. : Kora Tech / Jean Koffi"
                      />
                    </div>
                    <div className="brief-field">
                      <label htmlFor="brief-contact">WhatsApp ou e-mail</label>
                      <input
                        id="brief-contact"
                        type="text"
                        required
                        maxLength={120}
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="+228 ... ou nom@entreprise.com"
                      />
                    </div>
                  </div>

                  <div className="brief-field">
                    <label htmlFor="brief-need">Votre besoin</label>
                    <textarea
                      id="brief-need"
                      rows={4}
                      required
                      maxLength={2000}
                      value={contactNeed}
                      onChange={(e) => setContactNeed(e.target.value)}
                      placeholder="Décrivez brièvement votre projet, vos objectifs et vos délais souhaités..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="brief-submit-btn"
                    disabled={contactSubmitting}
                  >
                    {contactSubmitting ? "Envoi en cours..." : "Envoyer mon projet"}
                    <ArrowIcon diagonal />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {lightbox && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="project-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="project-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Fermer"
            >
              ✕
            </button>
            <img
              src={lightbox.shots[lightbox.index]}
              alt={`${lightbox.title} - vue ${lightbox.index + 1}`}
            />
            <div className="project-lightbox-bar">
              <span>{lightbox.title}</span>
              <div className="project-lightbox-nav">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.shots.length) %
                              prev.shots.length,
                          }
                        : null,
                    )
                  }
                  aria-label="Image précédente"
                >
                  ‹
                </button>
                <span>
                  {lightbox.index + 1} / {lightbox.shots.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index + 1) % prev.shots.length,
                          }
                        : null,
                    )
                  }
                  aria-label="Image suivante"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
