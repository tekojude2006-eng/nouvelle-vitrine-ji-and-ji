import { useEffect, useState } from "react";

const media = "/cosmoq/";

const navigation = [
  { label: "Solutions", href: "#features" },
  { label: "Projets", href: "#projects" },
  { label: "À propos", href: "#about" },
  { label: "Tarifs", href: "#pricing" },
  { label: "Contact", href: "#contact" },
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
      "Nous développons des plateformes SaaS, des applications de gestion (comme Soukoul), des portails immobiliers ou fintech (MKT Invest), des sites e-commerce et des vitrines de marque (Vitrine Bahia).",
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
    question: "Pouvez-vous connecter nos outils existants ?",
    answer:
      "Tout à fait. Nous intégrons vos API, CRM, systèmes de paiement, outils analytiques ou bases de données pour centraliser vos opérations.",
  },
  {
    question: "Proposez-vous un accompagnement après la mise en ligne ?",
    answer:
      "Oui, nous assurons la maintenance, les mises à jour, le suivi de performance et l'ajout de nouvelles fonctionnalités au fil de votre croissance.",
  },
  {
    question: "Comment démarrer une collaboration avec JI & JI ?",
    answer:
      "Contactez-nous via le formulaire ou réservez un appel découverte pour discuter de votre idée, de vos objectifs et obtenir une proposition adaptée.",
  },
];

const testimonials = [
  {
    quote:
      "JI & JI a transformé notre vision en une plateforme fluide et rapide. Leur réactivité de startup et leur exigence sur le design ont fait toute la différence.",
    name: "Daniel Reyes",
    role: "Directeur des Opérations, LuminaTech",
    image: "avatar-daniel.jpg",
  },
  {
    quote:
      "De la maquette à la mise en production, l'équipe JI & JI a livré un outil sur mesure qui nous fait gagner des heures chaque semaine.",
    name: "Sarah Mitchell",
    role: "VP Transformation Digitale, Nexora",
    image: "avatar-sarah.jpg",
  },
  {
    quote:
      "Un partenaire technique fiable, moderne et à l'écoute. Notre nouvelle vitrine et nos tableaux de bord ont immédiatement boosté notre crédibilité.",
    name: "Priya Nair",
    role: "Responsable Innovation, Altara Global",
    image: "avatar-priya.jpg",
  },
];

const productTabs = [
  {
    label: "Web & SaaS",
    title: "Plateformes Sur Mesure",
    copy: "Des applications web rapides, intuitives et pensées pour automatiser vos opérations et offrir une expérience utilisateur irréprochable.",
    points: [
      "Architecture moderne et évolutive",
      "Interfaces claires orientées conversion",
      "Déploiement rapide et suivi continu",
    ],
  },
  {
    label: "Fintech & Immo",
    title: "Portails Métiers & Data",
    copy: "Centralisez vos données, vos biens ou vos indicateurs financiers dans des tableaux de bord lisibles en temps réel.",
    points: [
      "Visualisation claire des performances",
      "Gestion multi-utilisateurs sécurisée",
      "Traçabilité complète des actions",
    ],
  },
  {
    label: "E-Commerce",
    title: "Vitrines & Boutiques",
    copy: "Sublimez votre marque avec des sites immersifs, rapides sur mobile et optimisés pour transformer vos visiteurs en clients.",
    points: [
      "Design premium adapté à votre identité",
      "Parcours d'achat fluide sur mobile",
      "Catalogue dynamique et SEO soigné",
    ],
  },
];

const steps = [
  {
    number: "01.",
    title: "Cadrage & Vision Produit",
    copy: "Nous analysons vos objectifs, vos utilisateurs et vos contraintes pour définir une feuille de route claire et pragmatique.",
    bullets: [
      "Atelier découverte rapide et ciblé.",
      "Définition des fonctionnalités prioritaires.",
      "Architecture technique adaptée à votre budget.",
    ],
    image: "step-one.png",
    alt: "Cadrage produit JI & JI",
  },
  {
    number: "02.",
    title: "Design UI/UX & Développement",
    copy: "Nous concevons des interfaces modernes et développons votre solution par itérations courtes avec des démos régulières.",
    bullets: [
      "Maquettes haute fidélité et validation rapide.",
      "Développement front-end et back-end soigné.",
      "Tests continus sur desktop et mobile.",
    ],
    image: "step-two.png",
    alt: "Design et développement JI & JI",
  },
  {
    number: "03.",
    title: "Lancement & Croissance",
    copy: "Mise en production sécurisée, formation de vos équipes et accompagnement continu pour faire évoluer votre produit.",
    bullets: [
      "Déploiement fluide et performant.",
      "Suivi analytique et optimisations.",
      "Évolutions et support réactif.",
    ],
    image: "step-three.png",
    alt: "Lancement et croissance JI & JI",
  },
];

const securityImages = [
  "security-01.png",
  "security-02.png",
  "security-03.png",
  "security-04.png",
];

const connectorIcons = [
  "icon-app-01.svg",
  "icon-app-02.svg",
  "icon-app-03.svg",
  "icon-app-04.svg",
  "icon-app-05.svg",
  "icon-app-06.svg",
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m12 2 1.9 7.1L21 12l-7.1 1.9L12 21l-1.9-7.1L3 12l7.1-2.9L12 2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="m19 2 .8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8L19 2Z" fill="currentColor" />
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

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="section-label">
      <span className="section-label-icon"><SparkIcon /></span>
      <span>{children}</span>
    </div>
  );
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

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 18);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <div className="nav-shell">
        <a className="brand-link" href="#top" aria-label="JI & JI home" onClick={closeMenu}>
          <img src={`${media}jiji-logo.jpg`} alt="JI & JI" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.label}>{item.label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="button button--light button--nav" href="#pricing">
            Get Started <ArrowIcon diagonal />
          </a>
          <button
            className={`menu-toggle${menuOpen ? " is-active" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>
      </div>
      <nav className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`} aria-label="Mobile navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.label} onClick={closeMenu}>{item.label}<ArrowIcon diagonal /></a>
        ))}
        <a href="#pricing" className="mobile-nav-cta" onClick={closeMenu}>Get Started<ArrowIcon diagonal /></a>
      </nav>
    </header>
  );
}

function App() {
  const [activeFeature, setActiveFeature] = useState("Usage");
  const [activeProduct, setActiveProduct] = useState(0);
  const [projectShots, setProjectShots] = useState<Record<string, number>>({
    soukoul: 0,
    "mkt-invest": 1,
    "vitrine-bahia": 1,
  });
  const [lightbox, setLightbox] = useState<{
    title: string;
    shots: string[];
    index: number;
  } | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  useEffect(() => {
    const wrappers = Array.from(document.querySelectorAll<HTMLElement>("[data-stack-wrapper]"));
    if (!wrappers.length) return;

    const onScroll = () => {
      const vh = window.innerHeight || 1;
      wrappers.forEach((wrapper, idx) => {
        const card = wrapper.querySelector<HTMLElement>("[data-stack-card]");
        if (!card) return;
        if (idx === wrappers.length - 1) {
          card.style.transform = "scale(1)";
          card.style.opacity = "1";
          return;
        }
        const rect = wrapper.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -rect.top / vh));
        const scale = 1 - progress * 0.06;
        const opacity = 1 - progress * 0.6;
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.opacity = `${opacity.toFixed(4)}`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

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

  const currentTestimonial = testimonials[testimonialIndex];
  const currentProduct = productTabs[activeProduct];

  const moveTestimonial = (direction: number) => {
    setTestimonialIndex((index) => (index + direction + testimonials.length) % testimonials.length);
  };

  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true" />
          <div className="hero-copy">
            <div className="launch-note hero-enter" style={{ animationDelay: "80ms" }}>
              <span>Studio de Solutions Numériques</span>
            </div>
            <h1 id="hero-title" className="hero-enter" style={{ animationDelay: "180ms" }}>
              <span>Des solutions digitales</span>
              <span>innovantes</span>
              <span>pour votre <em>entreprise</em></span>
            </h1>
            <p className="hero-subtitle hero-enter" style={{ animationDelay: "300ms" }}>
              Accélérez votre transformation digitale avec JI &amp; JI et nos solutions web, mobiles et sur mesure.
            </p>
            <div className="hero-actions hero-enter" style={{ animationDelay: "420ms" }}>
              <a className="button button--light" href="#pricing">Get Started <ArrowIcon diagonal /></a>
            </div>
          </div>
          <div className="hero-showcase hero-enter" style={{ animationDelay: "520ms" }}>
            <div className="showcase-glow" aria-hidden="true" />
            <figure className="hero-screen">
              <img src={`${media}hero-dashboard.png`} alt="JI & JI AI agent workspace" fetchPriority="high" />
              <span className="screen-edge" aria-hidden="true" />
            </figure>
          </div>
          <div className="trusted-strip" aria-label="JI & JI technology partners" data-reveal>
            <div className="trusted-logos">
              {["logo-01.png", "logo-02.png", "logo-03.png", "logo-04.png", "logo-05.png", "logo-06.png"].map((logo, index) => (
                <img key={logo} src={`${media}${logo}`} alt={`Platform partner ${index + 1}`} loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        <section className="highlight-section section-wrap" id="about" aria-label="À propos de JI & JI">
          <div className="highlight-copy" data-reveal>
            <p>
              Nous aidons les entreprises à <span>réinventer leur croissance</span> grâce à nos solutions numériques sur mesure, plateformes web et interfaces modernes. Gagnez en agilité, en impact et en performance.
            </p>
          </div>
          <div className="highlight-visual" data-reveal>
            <div className="orbit orbit--one" aria-hidden="true" />
            <div className="orbit orbit--two" aria-hidden="true" />
            <img src={`${media}cosmic-orbit.webp`} alt="JI & JI AI platform orb" loading="lazy" />
            <span className="orbit-spark orbit-spark--one"><SparkIcon /></span>
            <span className="orbit-spark orbit-spark--two"><SparkIcon /></span>
          </div>
        </section>

        <section className="section-wrap exceptional-section" aria-labelledby="exceptional-title">
          <SectionHeading
            id="exceptional-title"
            label="NOTRE APPROCHE"
            title="Ce qui distingue JI & JI"
            copy="Plus rapide, plus agile et plus créatif qu'une agence traditionnelle."
          />
          <div className="exception-grid">
            <article className="exception-tile exception-tile--wide" data-reveal>
              <img src={`${media}feature-speed.webp`} alt="" className="tile-art" loading="lazy" />
              <div className="tile-shade" />
              <div className="tile-copy">
                <span className="tile-number">01 / RAPIDITÉ</span>
                <h3>Vélocité</h3>
                <p>Des livraisons rapides par itérations courtes pour lancer vos produits sans attendre.</p>
              </div>
              <span className="tile-arrow"><ArrowIcon diagonal /></span>
            </article>
            <article className="exception-tile exception-tile--wide" data-reveal>
              <img src={`${media}feature-depth.png`} alt="" className="tile-art" loading="lazy" />
              <div className="tile-shade tile-shade--cool" />
              <div className="tile-copy">
                <span className="tile-number">02 / SUR MESURE</span>
                <h3>Maîtrise technique</h3>
                <p>Des architectures solides et des interfaces pensées pour s'adapter à votre métier.</p>
              </div>
              <span className="tile-arrow"><ArrowIcon diagonal /></span>
            </article>
            <article className="exception-tile" data-reveal>
              <img src={`${media}feature-control.webp`} alt="" className="tile-art" loading="lazy" />
              <div className="tile-shade tile-shade--quiet" />
              <div className="tile-copy">
                <span className="tile-number">03 / FIABILITÉ</span>
                <h3>Contrôle</h3>
                <p>Des outils clairs et sécurisés pour piloter votre activité en toute sérénité.</p>
              </div>
            </article>
            <article className="exception-tile" data-reveal>
              <img src={`${media}feature-flex.webp`} alt="" className="tile-art" loading="lazy" />
              <div className="tile-shade tile-shade--quiet" />
              <div className="tile-copy">
                <span className="tile-number">04 / AGILITÉ</span>
                <h3>Flexibilité</h3>
                <p>Une approche ouverte qui s'intègre facilement à votre écosystème existant.</p>
              </div>
            </article>
            <article className="contact-tile" data-reveal>
              <span className="tile-number">THE NEXT STEP</span>
              <div>
                <h3>Ready to get started?</h3>
                <p>Let's make this happen. We're ready when you are.</p>
              </div>
              <a className="button button--light" href="#contact">Get in touch <ArrowIcon diagonal /></a>
            </article>
          </div>
        </section>

        <section className="section-wrap feature-section" id="features" aria-labelledby="feature-title">
          <SectionHeading
            id="feature-title"
            label="FEATURES"
            title="All-in-one AI for enterprise"
            copy="Simplify, accelerate, and transform with one connected AI ecosystem."
            centered
          />
          <div className="feature-selector" role="tablist" aria-label="Platform capabilities" data-reveal>
            {["Usage", "Technology", "Data"].map((feature) => (
              <button
                className={activeFeature === feature ? "is-active" : ""}
                type="button"
                role="tab"
                aria-selected={activeFeature === feature}
                aria-controls={feature === "Usage" ? "feature-work" : feature === "Technology" ? "feature-technology" : "feature-data"}
                key={feature}
                onClick={() => {
                  setActiveFeature(feature);
                  const target = feature === "Usage" ? "feature-work" : feature === "Technology" ? "feature-technology" : "feature-data";
                  document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
              >
                <span className="selector-dot" />{feature}
              </button>
            ))}
          </div>
          <div className="feature-list">
            <article className="feature-row" id="feature-work" data-reveal>
              <div className="feature-description">
                <span className="feature-index">01 / WORK SOLUTIONS</span>
                <h3>AI Agent for work</h3>
                <p>Connect to your business systems, understand your data and workflows, and activate agentic work.</p>
                <div className="feature-points">
                  {["Healthcare", "Tech Assistance", "Support", "Marketer"].map((point) => <span key={point}>{point}</span>)}
                </div>
                <a className="text-link" href="#products">See uses <ArrowIcon diagonal /></a>
              </div>
              <div className="feature-art feature-art--work">
                <span className="art-glow" />
                <img src={`${media}agent-screen.jpg`} alt="AI agent cards in the JI & JI marketplace" loading="lazy" />
              </div>
            </article>
            <article className="feature-row feature-row--reverse" id="feature-technology" data-reveal>
              <div className="feature-description">
                <span className="feature-index">02 / ALPHA TECHNOLOGY</span>
                <h3>Alpha Technology</h3>
                <p>Create valuable AI agents and agentic workflows with confidence and ongoing control.</p>
                <div className="feature-points">
                  {["Multi-Agent", "Latest Model", "Dialog GPT", "Supervisor Agents"].map((point) => <span key={point}>{point}</span>)}
                </div>
                <a className="text-link" href="#steps">Explore technology <ArrowIcon diagonal /></a>
              </div>
              <div className="feature-art feature-art--alpha">
                <span className="art-glow art-glow--blue" />
                <img src={`${media}alpha-screen.webp`} alt="JI & JI intelligent workflow technology" loading="lazy" />
                <img className="feature-globe" src={`${media}globe.png`} alt="" loading="lazy" />
              </div>
            </article>
            <article className="feature-row" id="feature-data" data-reveal>
              <div className="feature-description">
                <span className="feature-index">03 / CONNECTED DATA</span>
                <h3>Enterprise data sources</h3>
                <p>Our design approach is ecosystem agnostic, allowing you to choose how you connect data.</p>
                <div className="integration-wordmarks" aria-label="Supported integrations">
                  <span>SharePoint</span><span>SAP</span><span>Slack</span><span>Confluence</span>
                </div>
                <a className="text-link" href="#integration">Start setup <ArrowIcon diagonal /></a>
              </div>
              <div className="feature-art feature-art--data">
                <span className="art-glow art-glow--warm" />
                <img src={`${media}enterprise-screen.png`} alt="JI & JI enterprise data and integrations" loading="lazy" />
              </div>
            </article>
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
            <div className="product-selector" role="tablist" aria-label="Product categories" data-reveal>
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
            <div className="product-copy" aria-live="polite">
              <span className="feature-index">JI & JI / {String(activeProduct + 1).padStart(2, "0")}</span>
              <h3>{currentProduct.title}</h3>
              <p>{currentProduct.copy}</p>
              <ul>
                {currentProduct.points.map((point) => <li key={point}><CheckIcon />{point}</li>)}
              </ul>
              <a className="text-link" href="#contact">Découvrir {currentProduct.label} <ArrowIcon diagonal /></a>
            </div>
            <figure className="product-image">
              <img src={`${media}products-dashboard.png`} alt="JI & JI analytics workspace for intelligent automation" loading="lazy" />
              <span className="product-image-glow" />
            </figure>
          </div>
          <div className="product-categories" data-reveal>
            {[
              ["Éducation", "Pilotage de campus, effectifs et plannings."],
              ["Immobilier", "Portails d'annonces et suivi d'investissements."],
              ["E-Commerce", "Vitrines immersives et tunnels de vente."],
              ["Sur Mesure", "Applications web et outils internes dédiés."],
            ].map(([title, copy]) => (
              <article key={title}>
                <span>{title}</span>
                <p>{copy}</p>
                <ArrowIcon diagonal />
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects" aria-labelledby="projects-title">
          <SectionHeading
            id="projects-title"
            label="NOS PROJETS"
            title="Réalisations & Vitrine"
            copy="Découvrez nos solutions numériques conçues sur mesure : gestion de campus, plateforme immobilière et vitrine de marque."
          />
          <div className="projects-chapters">
            {[
              {
                id: "soukoul",
                chapter: "PROJET 01",
                title: "Soukoul — Gestion de Campus",
                copy: "Cartographie synoptique des effectifs, des absences et de la vie universitaire, pilotable en un coup d'œil par promotion et par période.",
                shots: [
                  "/projects/soukoul/shot-1.jpg",
                ],
              },
              {
                id: "mkt-invest",
                chapter: "PROJET 02",
                title: "MKT Invest — Portail Immobilier",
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
                title: "Vitrine Bahia — Maison de Luxe",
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
                title: "Workly — Espace Collaboratif",
                copy: "Plateforme de gestion de projets et de production collaborative avec suivi d'avancement, chapitres et statistiques d'équipe.",
                shots: [
                  "/projects/workly/shot-1.jpg",
                ],
              },
              {
                id: "ascencia-keyce",
                chapter: "PROJET 05",
                title: "Ascencia Keyce Togo — Portail Campus",
                copy: "Portail éditorial et vitrine académique moderne pour le campus de Lomé : actualités, événements, fil d'info et présentation des formations.",
                shots: [
                  "/projects/ascencia-keyce/shot-1.jpg",
                  "/projects/ascencia-keyce/shot-2.jpg",
                  "/projects/ascencia-keyce/shot-3.jpg",
                ],
              },
            ].map((project) => {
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
          {contactOpen && (
            <div
              className="project-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Démarrer un projet avec JI & JI"
              onClick={() => setContactOpen(false)}
            >
              <div
                className="project-lightbox-inner"
                style={{
                  width: "min(460px, 92vw)",
                  padding: "32px",
                  background: "linear-gradient(180deg, #141414 0%, #0b0b0b 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "20px",
                  boxShadow: "0 30px 90px rgba(0,0,0,0.85), 0 0 60px rgba(255,122,51,0.08)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="project-lightbox-close"
                  onClick={() => setContactOpen(false)}
                  aria-label="Fermer"
                >
                  ✕
                </button>
                <h3 style={{ margin: "0 0 8px", color: "#fff", fontSize: "1.45rem", fontWeight: 600 }}>
                  Démarrer votre projet
                </h3>
                <p style={{ margin: "0 0 22px", color: "rgba(255,255,255,0.62)", fontSize: "0.92rem", lineHeight: 1.5 }}>
                  Décrivez-nous votre idée et recevez une réponse rapide de notre équipe.
                </p>
                {contactSent ? (
                  <div style={{ padding: "12px 0 4px", color: "#fff", textAlign: "center", lineHeight: 1.5 }}>
                    <div style={{ width: "44px", height: "44px", margin: "0 auto 12px", borderRadius: "999px", background: "#fff", color: "#0b0b0b", display: "grid", placeItems: "center" }}>
                      <CheckIcon />
                    </div>
                    <strong style={{ display: "block", marginBottom: "4px", color: "#fff", fontSize: "1.05rem" }}>Demande envoyée</strong>
                    <span style={{ color: "rgba(255,255,255,0.68)", fontSize: "0.92rem" }}>Merci ! Nous vous recontactons très rapidement.</span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSent(true);
                    }}
                    style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                  >
                    <input
                      type="text"
                      required
                      placeholder="Nom ou entreprise"
                      style={{ padding: "13px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontSize: "0.94rem", outline: "none" }}
                    />
                    <input
                      type="text"
                      required
                      placeholder="Email ou WhatsApp"
                      style={{ padding: "13px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontSize: "0.94rem", outline: "none" }}
                    />
                    <textarea
                      rows={3}
                      required
                      placeholder="Votre besoin (site vitrine, plateforme, application...)"
                      style={{ padding: "13px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontSize: "0.94rem", resize: "vertical", outline: "none" }}
                    />
                    <button type="submit" className="button button--light" style={{ marginTop: "6px", justifyContent: "center" }}>
                      Envoyer <ArrowIcon diagonal />
                    </button>
                  </form>
                )}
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
                            : null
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
                            : null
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
        </section>

        <section className="section-wrap steps-section" id="steps" aria-labelledby="steps-title">
          <SectionHeading
            id="steps-title"
            label="MÉTHODOLOGIE"
            title="3 Étapes pour Lancer"
            copy="De l'idée initiale à la mise en ligne, un accompagnement simple et structuré."
          />
          <div className="steps-list">
            {steps.map((step, index) => (
              <article className={`step-row${index % 2 ? " step-row--reverse" : ""}`} data-reveal key={step.number}>
                <div className="step-copy">
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                  <ul>
                    {step.bullets.map((bullet) => <li key={bullet}><span><CheckIcon /></span>{bullet}</li>)}
                  </ul>
                </div>
                <figure className="step-visual">
                  <div className="step-visual-glow" />
                  <img src={`${media}${step.image}`} alt={step.alt} loading="lazy" />
                </figure>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap security-section" id="security" aria-labelledby="security-title">
          <div className="security-copy" data-reveal>
            <SectionLabel>FIABILITÉ & SÉCURITÉ</SectionLabel>
            <h2 id="security-title">Sécurité Multi-Niveaux</h2>
            <p>Protégez vos données et celles de vos utilisateurs grâce à des bonnes pratiques modernes : chiffrement, contrôle d'accès et hébergement fiable.</p>
            <ul className="security-list">
              {["Protection des Données", "Surveillance en Temps Réel", "Conformité & Sauvegardes"].map((item, index) => (
                <li key={item}><span className={`security-check security-check--${index + 1}`}><CheckIcon /></span>{item}</li>
              ))}
            </ul>
          </div>
          <div className="security-visual" data-reveal>
            <div className="security-aura" />
            {securityImages.map((image, index) => (
              <img
                className={`security-layer security-layer--${index + 1}`}
                src={`${media}${image}`}
                alt=""
                key={image}
                loading="lazy"
              />
            ))}
          </div>
        </section>

        <section className="section-wrap pricing-section" id="pricing" aria-labelledby="pricing-title">
          <SectionHeading
            id="pricing-title"
            label="PRICING"
            title="Flexible Plans for Every"
            copy="Choisissez l'offre adaptée à votre entreprise et évoluez à votre rythme."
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
              <button type="button" className="button button--outline" onClick={() => { setContactSent(false); setContactOpen(true); }}>Contactez-nous <ArrowIcon diagonal /></button>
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
              <button type="button" className="button button--light" onClick={() => { setContactSent(false); setContactOpen(true); }}>Contactez-nous <ArrowIcon diagonal /></button>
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
              <button type="button" className="button button--outline" onClick={() => { setContactSent(false); setContactOpen(true); }}>Demander un devis <ArrowIcon diagonal /></button>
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
            <a className="text-link" href="#contact">D'autres questions ? <ArrowIcon diagonal /></a>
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
          {contactOpen && (
            <div
              className="project-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Démarrer un projet avec JI & JI"
              onClick={() => setContactOpen(false)}
            >
              <div
                className="project-lightbox-inner"
                style={{
                  width: "min(460px, 92vw)",
                  padding: "32px",
                  background: "linear-gradient(180deg, #141414 0%, #0b0b0b 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "20px",
                  boxShadow: "0 30px 90px rgba(0,0,0,0.85), 0 0 60px rgba(255,122,51,0.08)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="project-lightbox-close"
                  onClick={() => setContactOpen(false)}
                  aria-label="Fermer"
                >
                  ✕
                </button>
                <h3 style={{ margin: "0 0 8px", color: "#fff", fontSize: "1.45rem", fontWeight: 600 }}>
                  Démarrer votre projet
                </h3>
                <p style={{ margin: "0 0 22px", color: "rgba(255,255,255,0.62)", fontSize: "0.92rem", lineHeight: 1.5 }}>
                  Décrivez-nous votre idée et recevez une réponse rapide de notre équipe.
                </p>
                {contactSent ? (
                  <div style={{ padding: "12px 0 4px", color: "#fff", textAlign: "center", lineHeight: 1.5 }}>
                    <div style={{ width: "44px", height: "44px", margin: "0 auto 12px", borderRadius: "999px", background: "#fff", color: "#0b0b0b", display: "grid", placeItems: "center" }}>
                      <CheckIcon />
                    </div>
                    <strong style={{ display: "block", marginBottom: "4px", color: "#fff", fontSize: "1.05rem" }}>Demande envoyée</strong>
                    <span style={{ color: "rgba(255,255,255,0.68)", fontSize: "0.92rem" }}>Merci ! Nous vous recontactons très rapidement.</span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSent(true);
                    }}
                    style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                  >
                    <input
                      type="text"
                      required
                      placeholder="Nom ou entreprise"
                      style={{ padding: "13px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontSize: "0.94rem", outline: "none" }}
                    />
                    <input
                      type="text"
                      required
                      placeholder="Email ou WhatsApp"
                      style={{ padding: "13px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontSize: "0.94rem", outline: "none" }}
                    />
                    <textarea
                      rows={3}
                      required
                      placeholder="Votre besoin (site vitrine, plateforme, application...)"
                      style={{ padding: "13px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#fff", fontSize: "0.94rem", resize: "vertical", outline: "none" }}
                    />
                    <button type="submit" className="button button--light" style={{ marginTop: "6px", justifyContent: "center" }}>
                      Envoyer <ArrowIcon diagonal />
                    </button>
                  </form>
                )}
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
                            : null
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
                            : null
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
        </section>

        <section className="section-wrap integration-section" id="integration" aria-labelledby="integration-title">
          <div className="integration-glow" aria-hidden="true" />
          <div className="integration-copy" data-reveal>
            <SectionLabel>INTÉGRATIONS</SectionLabel>
            <h2 id="integration-title">Connecté à tous vos outils</h2>
            <p>Reliez vos applications métiers, paiements mobiles, CRM et API dans un seul écosystème fluide.</p>
            <a className="text-link" href="#pricing">Voir les offres <ArrowIcon diagonal /></a>
          </div>
          <div className="integration-network" data-reveal aria-label="Connect JI & JI to your apps">
            <span className="network-ring network-ring--one" />
            <span className="network-ring network-ring--two" />
            <span className="network-core"><img src={`${media}jiji-logo.jpg`} alt="JI & JI" style={{ filter: "invert(1) contrast(1.4)", mixBlendMode: "screen" }} /></span>
            {connectorIcons.map((icon, index) => (
              <span className={`connector connector--${index + 1}`} key={icon}>
                <img src={`${media}${icon}`} alt="" loading="lazy" />
              </span>
            ))}
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="closing-glow" aria-hidden="true" />
          <div className="closing-content" data-reveal>
            <SectionLabel>PASSONS À L'ACTION</SectionLabel>
            <h2>Construisons votre produit<br /><span>avec JI &amp; JI</span></h2>
            <p>Sites vitrines, plateformes métiers et applications sur mesure pour accélérer votre croissance.</p>
            <button
              type="button"
              className="button button--light"
              onClick={() => {
                setContactSent(false);
                setContactOpen(true);
              }}
            >
              Commencer <ArrowIcon diagonal />
            </button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand-link footer-brand" href="#top" aria-label="JI & JI accueil">
            <img src={`${media}jiji-logo.jpg`} alt="JI & JI" />
          </a>
          <p>Studio de solutions numériques sur mesure — Lomé, Togo.</p>
          <a className="footer-top-link" href="#top">Retour en haut <ArrowIcon diagonal /></a>
        </div>
        <div className="footer-links">
          <div><span>Navigation</span><a href="#top">Accueil</a><a href="#projects">Projets</a><a href="#about">À propos</a><a href="#integration">Intégrations</a></div>
          <div><span>Solutions</span><a href="#features">Approche</a><a href="#products">Expertises</a><a href="#faq">FAQ</a><a href="#pricing">Tarifs</a></div>
          <div><span>Informations</span><a href="#contact">Démarrer un projet</a><a href="#contact">Confidentialité</a><a href="#contact">Conditions d'utilisation</a></div>
          <div><span>Social Connect</span><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <ArrowIcon diagonal /></a><a href="https://x.com" target="_blank" rel="noreferrer">X / Twitter <ArrowIcon diagonal /></a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href="https://reddit.com" target="_blank" rel="noreferrer">Reddit <ArrowIcon diagonal /></a></div>
        </div>
        <div className="footer-bottom">
          <span>All rights reserved for @JI & JI</span>
          <span>Designed by Jitu Raut @fremix.design</span>
        </div>
      </footer>
    </div>
  );
}

export default App;