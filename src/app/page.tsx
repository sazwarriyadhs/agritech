
"use client";

import { useLanguage } from "@/i18n/use-language";
import { isRtl } from "@/i18n/config";
import { LanguageSwitcher } from "@/components/language-switcher";
import Image from "next/image";

import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Sprout,
  Tractor,
  Activity,
  Database,
  Cpu,
  Microscope,
  Leaf,
  Network,
  ScanLine,
  BarChart3,
  Mail,
  MapPin,
  TrendingUp,
  Smartphone,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";

const solutions = [
  {
    number: "01",
    icon: Sprout,
    tags: ["Crop Intelligence", "Yield Prediction", "Land Monitoring"],
  },
  {
    number: "02",
    icon: Tractor,
    tags: ["Smart Poultry", "Livestock Health", "Farm Management"],
  },
  {
    number: "03",
    icon: Cpu,
    tags: ["IoT Sensors", "Automation", "Smart Farm"],
  },
  {
    number: "04",
    icon: Database,
    tags: ["GIS Analytics", "Predictive Analytics", "Data Intelligence"],
  },
  {
    number: "05",
    icon: Network,
    tags: ["Digital Platform", "Enterprise Systems", "AI Integration"],
  },
  {
    number: "06",
    icon: PackageCheck,
    tags: [
      "Supply Chain Intelligence",
      "Product Traceability",
      "Smart Logistics",
    ],
  },
];

const projects = [
  {
    number: "01",
    icon: Sprout,
    name: "AgroHub",
    image: "/images/portfolio/agrohub.jpeg",
    technologies: ["Digital Agriculture", "AI", "Marketplace"],
    statusType: "development",
    url: "https://github.com/sazwarriyadhs/AgroHub",
  },
  {
    number: "02",
    icon: TrendingUp,
    name: "AgriBid",
    image: "/images/portfolio/agribid.jpeg",
    technologies: ["Next.js", "AI", "Digital Marketplace"],
    statusType: "development",
    url: "https://github.com/sazwarriyadhs/agribid",
  },
  {
    number: "03",
    icon: Activity,
    name: "WELFARE AI",
    image: "/images/portfolio/welfare-ai.jpeg",
    technologies: ["Next.js", "Go", "IoT", "Geospatial"],
    statusType: "development",
    url: "https://github.com/sazwarriyadhs/welfare-ai",
  },
  {
    number: "04",
    icon: Smartphone,
    name: "BRMP Mobile Farmer",
    image: "/images/portfolio/brmp-mobile-farmer.jpeg",
    technologies: ["Flutter", "Dart", "SQLite"],
    statusType: "prototype",
    url: "https://github.com/sazwarriyadhs/brmp-mobile-farmer",
  },
  {
    number: "05",
    icon: ShieldCheck,
    name: "RIQABAH",
    image: "/images/portfolio/riqabah.jpeg",
    technologies: ["Next.js", "Go", "Flutter", "PostgreSQL"],
    statusType: "platform",
    url: "https://github.com/sazwarriyadhs/riqabah-halal-slaughter-intellegence",
  },
  {
    number: "06",
    icon: PackageCheck,
    name: "TIAKI",
    image: "/images/portfolio/tiaki.jpeg",
    technologies: ["Meat Industry", "Traceability", "Supply Chain AI"],
    statusType: "platform",
    url: "https://github.com/sazwarriyadhs/tiaki",
  },
];

export default function HomePage() {
  const { locale, messages, t } = useLanguage();

  if (!messages) {
    return (
      <main className="min-h-screen bg-white" aria-label="NUSA DHIPA">
        <div className="container py-20 text-center">
          <Image
            src="/branding/nusa-dhipa-ai-agritech-logo.png"
            alt="NUSA DHIPA"
            width={220}
            height={90}
            priority
            className="mx-auto"
          />
        </div>
      </main>
    );
  }

  const rtl = isRtl(locale);

  const localizedSolutions = solutions.map((item, index) => ({
    ...item,
    title: messages.solutionItems[index]?.[0] ?? "",
    description: messages.solutionItems[index]?.[1] ?? "",
  }));

  const localizedProjects = projects.map((project, index) => ({
    ...project,
    category: messages.projectItems[index]?.[0] ?? "",
    headline: messages.projectItems[index]?.[1] ?? "",
    description: messages.projectItems[index]?.[2] ?? "",
    status: messages.projectItems[index]?.[3] ?? "",
  }));

  return (
    <main
      lang={locale}
      dir={rtl ? "rtl" : "ltr"}
      className="overflow-hidden bg-white"
    >
      {/* HEADER */}
      <header className="site-header">
        <div className="container nav-inner">
          <a href="#home" className="brand">
            <Image
              src="/branding/nusa-dhipa-ai-agritech-logo.png"
              alt="NUSA DHIPA"
              width={220}
              height={90}
              priority
              className="brand-logo"
            />
          </a>

          <nav className="desktop-nav">
            <a href="#home">{messages.nav[0]}</a>
            <a href="#solutions">{messages.nav[1]}</a>
            <a href="#platforms">{messages.nav[2]}</a>
            <a href="#portfolio">{messages.nav[3]}</a>
            <a href="#research">{messages.nav[4]}</a>
            <a href="#about">{messages.nav[5]}</a>
          </nav>

          <div className="header-language">
            <LanguageSwitcher />
          </div>

          <a href="#contact" className="nav-contact">
            {messages.nav[6]} <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-glow" />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {t("eyebrow")}
            </div>

            <h1>
              {t("heroTitle")}{" "}
              <span>{t("heroAccent")}</span>
            </h1>

            <p className="hero-description">{t("heroDesc")}</p>

            <div className="hero-actions">
              <a href="#solutions" className="button-primary">
                {t("explore")} <ArrowRight size={18} />
              </a>

              <a href="#about" className="button-secondary">
                {t("discover")}
              </a>
            </div>

            <div className="hero-caption">
              <span>{t("heroCaption")}</span>
              <span className="caption-line" />
              <span>{t("country")}</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-main">
              <div className="visual-topline">
                <span>
                  <span className="live-dot" /> {t("intelligence")}
                </span>
                <ScanLine size={20} />
              </div>

              <div className="visual-center">
                <div className="visual-icon">
                  <BrainCircuit size={58} />
                </div>

                <span className="visual-kicker">{t("powered")}</span>

                <h2>{t("intelligenceTitle")}</h2>

                <p>{t("intelligenceDesc")}</p>
              </div>

              <div className="visual-bottom">
                <div>
                  <Sprout size={19} />
                  <span>{t("agriculture")}</span>
                </div>

                <div>
                  <Activity size={19} />
                  <span>{t("livestock")}</span>
                </div>

                <div>
                  <BarChart3 size={19} />
                  <span>{t("analytics")}</span>
                </div>
              </div>
            </div>

            <div className="floating-card floating-top">
              <Leaf size={18} />
              <div>
                <strong>{t("smartAgriculture")}</strong>
                <span>{t("cultivation")}</span>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <Cpu size={18} />
              <div>
                <strong>{t("aiIot")}</strong>
                <span>{t("connectedFarm")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-line" />
      </section>

      {/* INTRO */}
      <section className="intro-strip">
        <div className="container intro-grid">
          <p>{t("intro1")}</p>
          <p>{t("intro2")}</p>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="section solutions-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="section-label">{t("what")}</div>

              <h2>
                {t("solutionTitle")}
                <br />
                <span>{t("solutionAccent")}</span>
              </h2>
            </div>

            <p>{t("solutionIntro")}</p>
          </div>

          <div className="solutions-grid">
            {localizedSolutions.map((item) => {
              const Icon = item.icon;

              return (
                <article className="solution-card" key={item.number}>
                  <div className="card-top">
                    <div className="solution-icon">
                      <Icon size={25} />
                    </div>
                    <span>{item.number}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="tag-list">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a href="#contact" className="card-link">
                    {t("exploreSolution")} <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS & PLATFORMS */}
      <section id="platforms" className="platform-section">
        <div className="container platform-grid">
          <div className="platform-visual">
            <div className="platform-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
                <small>NUSA DHIPA / DIGITAL ECOSYSTEM</small>
              </div>

              <div className="window-content">
                <div className="window-heading">
                  <span>{t("platformTitle")}</span>
                  <BrainCircuit size={24} />
                </div>

                <div className="ecosystem-node node-one">
                  <Sprout />
                  <span>{t("agriculture")}</span>
                </div>

                <div className="ecosystem-node node-two">
                  <Tractor />
                  <span>{t("livestock")}</span>
                </div>

                <div className="ecosystem-core">
                  <BrainCircuit size={36} />
                  <b>AI CORE</b>
                </div>

                <div className="ecosystem-node node-three">
                  <Database />
                  <span>{t("analytics")}</span>
                </div>

                <div className="ecosystem-node node-four">
                  <Network />
                  <span>{t("platformLabel")}</span>
                </div>

                <div className="window-footer">
                  {t("intelligence")} • {t("platformLabel")}
                </div>
              </div>
            </div>
          </div>

          <div className="platform-copy">
            <div className="section-label">{t("platformLabel")}</div>

            <h2>
              {t("platformTitle")}{" "}
              <span>{t("platformAccent")}</span>
            </h2>

            <p>{t("platformDesc")}</p>

            <ul>
              {messages.platformFeatures.map((feature, index) => {
                const icons = [
                  ScanLine,
                  Database,
                  BarChart3,
                  Cpu,
                ];
                const Icon = icons[index] ?? ScanLine;

                return (
                  <li key={feature}>
                    <span>
                      <Icon size={17} />
                    </span>
                    {feature}
                  </li>
                );
              })}
            </ul>

            <a href="#portfolio" className="text-link">
              {t("portfolioTitle")} <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY PORTFOLIO */}
      <section id="portfolio" className="section portfolio-section">
        <div className="container">
          <div className="portfolio-heading">
            <div>
              <div className="section-label">
                {t("portfolioLabel")}
              </div>

              <h2>
                {t("portfolioTitle")}
                <br />
                <span>{t("portfolioAccent")}</span>
              </h2>
            </div>

            <div className="portfolio-intro">
              <p>{t("portfolioDesc")}</p>

              <a
                href="https://github.com/sazwarriyadhs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {t("github")} <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="portfolio-grid">
            {localizedProjects.map((project) => {
              const Icon = project.icon;

              return (
                <article
                  className="portfolio-card"
                  key={project.number}
                >
                  <div className="portfolio-image">
                    <Image
                      src={project.image}
                      alt={`${project.name} technology platform`}
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className="portfolio-cover"
                    />

                    <div className="portfolio-image-overlay" />

                    <span className="portfolio-image-number">
                      {project.number}
                    </span>
                  </div>

                  <div className="portfolio-card-top">
                    <div className="portfolio-icon">
                      <Icon size={25} />
                    </div>

                    <span className="portfolio-number">
                      {project.number}
                    </span>
                  </div>

                  <div className="portfolio-category">
                    {project.category}
                  </div>

                  <h3>{project.name}</h3>
                  <h4>{project.headline}</h4>

                  <p className="portfolio-description">
                    {project.description}
                  </p>

                  <div className="portfolio-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="portfolio-card-footer">
                    <span
                      className={`project-status status-${project.statusType}`}
                    >
                      <span className="status-dot" />
                      {project.status}
                    </span>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                      className="portfolio-link"
                    >
                      <ArrowUpRight size={19} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="portfolio-disclaimer">
            <ShieldCheck size={18} />
            <p>{t("disclaimer")}</p>
          </div>
        </div>
      </section>

      {/* RESEARCH & INNOVATION */}
      <section id="research" className="section research-section">
        <div className="container research-grid">
          <div>
            <div className="section-label">{t("researchLabel")}</div>

            <h2>
              {t("researchTitle")}
              <br />
              <span>{t("researchAccent")}</span>
            </h2>

            <p>{t("researchDesc")}</p>

            <a href="#contact" className="button-primary">
              {t("connect")} <ArrowRight size={17} />
            </a>
          </div>

          <div className="research-list">
            {messages.researchItems.map((area, index) => (
              <div className="research-item" key={area}>
                <span>0{index + 1}</span>
                <strong>{area}</strong>
                <ArrowUpRight size={18} />
              </div>
            ))}

            <div className="research-note">
              <Microscope size={20} />
              <span>{t("researchNote")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">
        <div className="container about-content">
          <div className="section-label">{t("aboutLabel")}</div>

          <h2>
            {t("aboutTitle")}
            <br />
            <span>{t("aboutAccent")}</span>
          </h2>

          <p>{t("aboutDesc")}</p>

          <div className="company-attribution">
            <span>{t("attribution")}</span>
            <strong>PT DIGI MEDIA KOMUNIKA</strong>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="container contact-grid">
          <div>
            <div className="section-label">{t("contactLabel")}</div>

            <h2>
              {t("contactTitle")}{" "}
              <span>{t("contactAccent")}</span>
            </h2>

            <p>{t("contactDesc")}</p>
          </div>

          <div className="contact-panel">
            <div>
              <Mail size={20} />
              <span>PT DIGI MEDIA KOMUNIKA</span>
            </div>

            <div>
              <MapPin size={20} />
              <span>{t("country")}</span>
            </div>

            <a
              href="mailto:info@nusadhipa.shop"
              className="button-primary"
            >
              {t("contactTeam")} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <Image
            src="/branding/nusa-dhipa-ai-agritech-logo.png"
            alt="NUSA DHIPA"
            width={170}
            height={70}
            className="footer-logo"
          />

          <p>{t("heroCaption")}</p>

          <span>
            © {new Date().getFullYear()} NUSA DHIPA. {t("footer")}
          </span>
        </div>
      </footer>
    </main>
  );
}
