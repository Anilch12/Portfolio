import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  AudioLines,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Download,
  GraduationCap,
  Layers3,
  MapPin,
  Menu,
  Pause,
  Play,
  Search,
  ShoppingBag,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import data from "./data/portfolio.json";

const { site, hero, work, about, toolkit, experience, contact } = data;
const toolkitIcons = {
  code: Code2,
  layers: Layers3,
  chart: BarChart3,
  terminal: Terminal,
};

function useMotionPreference() {
  const [motion, setMotion] = useState(() => {
    try {
      const saved = localStorage.getItem("anil-motion");
      if (saved !== null) return saved === "on";
    } catch {
      /* Browser storage is optional. */
    }
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = (event) => setMotion(!event.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const toggle = () =>
    setMotion((previous) => {
      const next = !previous;
      try {
        localStorage.setItem("anil-motion", next ? "on" : "off");
      } catch {
        /* Optional. */
      }
      return next;
    });
  return [motion, toggle];
}

function usePageEffects(motion) {
  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!motion) {
      targets.forEach((target) => target.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [motion]);

  useEffect(() => {
    if (CSS.supports("animation-timeline", "scroll()")) return;
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maximum =
          document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty(
          "--scroll-progress",
          maximum > 0 ? window.scrollY / maximum : 0,
        );
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
}

function InteractiveSurface({ children, className = "", ...props }) {
  const surface = useRef(null);
  const frame = useRef(null);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function onMove(event) {
    if (
      event.pointerType !== "mouse" ||
      document.documentElement.dataset.motion === "off"
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!surface.current) return;
      surface.current.style.setProperty("--pointer-x", x * 100 + "%");
      surface.current.style.setProperty("--pointer-y", y * 100 + "%");
      surface.current.style.setProperty("--rotate-x", (0.5 - y) * 7 + "deg");
      surface.current.style.setProperty("--rotate-y", (x - 0.5) * 9 + "deg");
    });
  }
  function onLeave() {
    cancelAnimationFrame(frame.current);
    surface.current.style.setProperty("--rotate-x", "0deg");
    surface.current.style.setProperty("--rotate-y", "0deg");
  }
  return (
    <div
      ref={surface}
      className={"interactive-surface " + className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...props}
    >
      {children}
    </div>
  );
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Anil Ch, home">
      <span className="brand-symbol">
        a<span>.</span>
      </span>
      <span>
        anil<span className="brand-suffix">.ch</span>
      </span>
    </a>
  );
}

function Header({ motion, toggleMotion }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive("#" + entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    function close(event) {
      if (event.type === "keydown" && event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      } else if (
        event.type === "pointerdown" &&
        !headerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [menuOpen]);
  return (
    <header className="site-header" ref={headerRef}>
      <div className="page-width nav-inner">
        <Brand />
        <nav
          className={"main-nav " + (menuOpen ? "is-open" : "")}
          id="main-navigation"
          aria-label="Main navigation"
        >
          {data.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? "active" : ""}
              aria-current={active === item.href ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mobile-contact"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's talk <ArrowUpRight size={18} />
          </a>
        </nav>
        <div className="nav-actions">
          <button
            className="motion-toggle icon-button"
            type="button"
            onClick={toggleMotion}
            aria-label={motion ? "Pause animations" : "Enable animations"}
            title={motion ? "Pause animations" : "Enable animations"}
            aria-pressed={!motion}
          >
            {motion ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <a
            className="resume-button"
            href={site.resumePath}
            download="Anil_Ch_Frontend_Resume.pdf"
          >
            Résumé <Download size={15} />
          </a>
          <button
            ref={toggleRef}
            className="menu-toggle icon-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Star({ className = "" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={"star " + className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M50 0 58 30 79 9 70 39 100 35 75 53 96 73 66 69 68 100 50 76 32 100 34 69 4 73 25 53 0 35 30 39 21 9 42 30Z" />
    </svg>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="page-width">
        <div className="hero-topline">
          <span>
            <i className="status-dot" />
            {hero.eyebrow}
          </span>
          <span className="hero-location">
            <MapPin size={13} />
            {site.location}
          </span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-greeting entrance" style={{ "--delay": "60ms" }}>
              {hero.greeting}{" "}
              <span className="wave" aria-hidden="true">
                ✳
              </span>
            </p>
            <h1 aria-label={hero.headline.join(" ")}>
              {hero.headline.map((line, index) => (
                <span
                  className={"headline-line line-" + index}
                  aria-hidden="true"
                  key={line}
                >
                  <span style={{ "--delay": 140 + index * 110 + "ms" }}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p
              className="hero-description entrance"
              style={{ "--delay": "480ms" }}
            >
              {hero.description}
            </p>
            <div
              className="hero-actions entrance"
              style={{ "--delay": "560ms" }}
            >
              <a className="button button-lime" href="#work">
                {hero.primaryAction}
                <ArrowUpRight size={20} />
              </a>
              <a className="text-link" href="#contact">
                {hero.secondaryAction}
                <ArrowRight size={18} />
              </a>
            </div>
            <div
              className="hero-intro-note entrance"
              style={{ "--delay": "650ms" }}
            >
              <span className="mini-avatars" aria-hidden="true">
                <Atom size={17} />
                <Code2 size={17} />
                <Layers3 size={16} />
              </span>
              <span>
                React.js & TypeScript.
                <br />
                <strong>Ideas into interfaces.</strong>
              </span>
            </div>
          </div>
          <InteractiveSurface
            className="portrait-stage entrance"
            style={{ "--delay": "240ms" }}
          >
            <div className="portrait-orbit orbit-outer" aria-hidden="true" />
            <div className="portrait-orbit orbit-inner" aria-hidden="true" />
            <span className="portrait-coordinate" aria-hidden="true">
              17.3850° N / 78.4867° E
            </span>
            <div className="portrait-frame">
              <div className="portrait-image">
                <img
                  src={site.portrait}
                  alt="Anil Ch, frontend developer"
                  fetchPriority="high"
                  width="1121"
                  height="1600"
                />
              </div>
              <div className="portrait-shade" />
              <div className="portrait-caption">
                <span>ANIL CH</span>
                <span>
                  FRONTEND DEVELOPER <ArrowUpRight size={15} />
                </span>
              </div>
              <span className="portrait-corner corner-one" />
              <span className="portrait-corner corner-two" />
            </div>
            <div className="floating-tech react-tech">
              <Atom size={24} />
              <div>
                <strong>React.js</strong>
                <small>Built to be interactive</small>
              </div>
            </div>
            <div className="floating-tech typescript-tech">
              <span className="ts-symbol">TS</span>
              <span>
                Type-safe.
                <br />
                <strong>Detail-obsessed.</strong>
              </span>
            </div>
            <Star className="portrait-star" />
            <div className="availability">
              <i className="status-dot" />
              {hero.availability}
            </div>
            <span className="portrait-index" aria-hidden="true">
              [ A LITTLE CODE. A LOT OF CARE. ]
            </span>
          </InteractiveSurface>
        </div>
        <div className="hero-bottom">
          <div className="hero-metrics">
            {hero.metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
          <a className="scroll-cue" href="#work">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-circle">
              <ArrowDown size={17} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div
      className="marquee"
      aria-label={"Specialties: " + data.marquee.join(", ")}
    >
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {data.marquee.map((item) => (
              <span key={item}>
                {item}
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="section-label">
      <span />
      {children}
    </p>
  );
}

function TransitPreview() {
  return (
    <div className="product-window transit-window">
      <div className="window-bar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>transdash / agency workspace</span>
        <span className="window-live">
          <i />
          Connected
        </span>
      </div>
      <div className="transit-layout">
        <aside className="mock-sidebar">
          <div className="mock-logo">
            <span>t.</span>TransDASH
          </div>
          <span className="mock-nav selected">
            <BarChart3 />
            Overview
          </span>
          <span className="mock-nav">
            <Layers3 />
            Submissions
          </span>
          <span className="mock-nav">
            <AudioLines />
            Reconciliation
          </span>
          <span className="mock-nav">
            <Download />
            Reports
          </span>
          <span className="sidebar-footer">
            AGENCY WORKSPACE <ArrowUpRight size={12} />
          </span>
        </aside>
        <div className="mock-dashboard">
          <div className="mock-page-title">
            <div>
              <small>YOUR WORKSPACE, AT A GLANCE</small>
              <h4>
                Agency overview <span>↗</span>
              </h4>
            </div>
            <span className="mock-chip">
              Quarterly report <ChevronRight size={9} />
            </span>
          </div>
          <div className="mock-stats">
            <div>
              <span>Connected agencies</span>
              <strong>
                12<span>+</span>
              </strong>
              <small>
                <i />
                One connected workflow
              </small>
            </div>
            <div>
              <span>Reporting workflow</span>
              <strong className="stat-text">
                In sync <Check size={15} />
              </strong>
              <small>Submission to reconciliation</small>
            </div>
          </div>
          <div className="mock-chart">
            <div className="mock-chart-heading">
              <strong>Performance overview</strong>
              <span>
                <i />
                Reporting activity
              </span>
            </div>
            <div className="chart-body">
              <div className="chart-labels">
                <span>High</span>
                <span>Mid</span>
                <span>Low</span>
              </div>
              <div className="chart-plot">
                <div className="chart-grid" />
                <svg viewBox="0 0 500 120" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c9f66f" stopOpacity=".3" />
                      <stop offset="100%" stopColor="#c9f66f" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 105 C30 105 40 70 70 78 S110 100 145 59 S190 90 225 48 S275 68 310 35 S355 65 390 22 S450 35 500 5 L500 120 L0 120Z"
                    fill="url(#chart-fill)"
                  />
                  <path
                    className="chart-line"
                    d="M0 105 C30 105 40 70 70 78 S110 100 145 59 S190 90 225 48 S275 68 310 35 S355 65 390 22 S450 35 500 5"
                    fill="none"
                    stroke="#c9f66f"
                    strokeWidth="2.5"
                  />
                </svg>
                <div className="chart-months">
                  {["JAN", "FEB", "MAR", "APR", "MAY", "JUN"].map((month) => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mock-table">
            <div>
              <span>Reporting workflow</span>
              <span>Status</span>
              <span>Action</span>
            </div>
            <div>
              <span>
                <i className="table-dot" />
                Quarterly submission
              </span>
              <span className="table-status">Ready for review</span>
              <ArrowUpRight size={11} />
            </div>
            <div>
              <span>
                <i className="table-dot purple" />
                Data reconciliation
              </span>
              <span className="table-status neutral">In progress</span>
              <ArrowUpRight size={11} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AeroPreview() {
  return (
    <div className="product-window aero-window">
      <div className="window-bar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>aeronex / operations</span>
        <span>↗</span>
      </div>
      <div className="aero-content">
        <div className="aero-heading">
          <span className="aero-logo">
            <Layers3 size={17} />
            aeronex
          </span>
          <span className="mock-chip">WORKSPACE</span>
        </div>
        <div className="aero-title">
          <h4>
            Good work.
            <br />
            In motion.
          </h4>
          <div className="aero-rings">
            <span>
              <Check size={22} />
            </span>
          </div>
        </div>
        <div className="aero-schedule">
          <div>
            <strong>Production schedule</strong>
            <span>
              This week <ChevronRight size={10} />
            </span>
          </div>
          <div className="calendar-days">
            {["MON", "TUE", "WED", "THU", "FRI"].map((day, index) => (
              <div key={day}>
                <span>{day}</span>
                <strong>{12 + index}</strong>
              </div>
            ))}
          </div>
          <div className="calendar-events">
            <span>Assembly planning</span>
            <span>Quality review</span>
            <span>Team sync</span>
          </div>
        </div>
        <div className="aero-foot">
          <span>
            <i />
            All systems connected
          </span>
          <span>
            Let's get things done. <ArrowUpRight size={10} />
          </span>
        </div>
      </div>
    </div>
  );
}

function CommercePreview() {
  return (
    <div className="product-window commerce-window">
      <div className="window-bar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>storefront / collection</span>
        <span>↗</span>
      </div>
      <div className="commerce-content">
        <div className="store-nav">
          <strong>
            everyday<span>®</span>
          </strong>
          <span>Shop&nbsp;&nbsp; Collection&nbsp;&nbsp; About</span>
          <ShoppingBag size={14} />
        </div>
        <div className="store-heading">
          <span>LESS, BUT BETTER.</span>
          <h4>Find your everyday.</h4>
          <div className="store-search">
            <Search size={11} />
            <span>Find something good</span>
            <ArrowRight size={11} />
          </div>
        </div>
        <div className="store-products">
          <div>
            <div className="product-art art-headphones">
              <div className="headphones">
                <i />
                <i />
              </div>
              <span>01 / SOUND</span>
            </div>
            <strong>Stay in your rhythm</strong>
            <small>Everyday essentials</small>
          </div>
          <div>
            <div className="product-art art-lamp">
              <div className="desk-lamp">
                <i />
                <b />
              </div>
              <span>02 / SPACE</span>
            </div>
            <strong>A brighter little corner</strong>
            <small>Made for your space</small>
          </div>
        </div>
      </div>
    </div>
  );
}

const previews = {
  transdash: TransitPreview,
  aeronex: AeroPreview,
  commerce: CommercePreview,
};

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);
  function dismissBackdrop(event) {
    if (event.target !== dialogRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      onClose();
  }
  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={onClose}
      onClick={dismissBackdrop}
    >
      {project && (
        <div className="dialog-content">
          <div className="dialog-top">
            <SectionLabel>{"PROJECT " + project.number}</SectionLabel>
            <button
              type="button"
              className="icon-button"
              onClick={onClose}
              aria-label="Close project details"
              autoFocus
            >
              <X size={21} />
            </button>
          </div>
          <p className="project-category">{project.category}</p>
          <h2 id="project-dialog-title">{project.name}</h2>
          <p className="dialog-summary">{project.summary}</p>
          <div className="dialog-meta">
            <div>
              <small>MY ROLE</small>
              <span>{project.role}</span>
            </div>
            <div>
              <small>COMPANY</small>
              <span>{project.company}</span>
            </div>
          </div>
          <h3>What I worked on</h3>
          <ul className="project-contributions">
            {project.details.map((detail) => (
              <li key={detail}>
                <Check size={17} />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            className="button button-lime"
            href={site.resumePath}
            download="Anil_Ch_Frontend_Resume.pdf"
          >
            Get the full résumé
            <Download size={17} />
          </a>
        </div>
      )}
    </dialog>
  );
}

function Work() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="work" className="work-section section-space">
      <div className="page-width">
        <div className="section-heading" data-reveal>
          <div>
            <SectionLabel>{work.eyebrow}</SectionLabel>
            <h2>
              {work.title}
              <span className="lime-text">↗</span>
            </h2>
          </div>
          <p>{work.description}</p>
        </div>
        <div className="projects-grid">
          {work.projects.map((project) => {
            const Preview = previews[project.id];
            return (
              <article
                className={"project-card project-" + project.id}
                key={project.id}
                data-reveal
              >
                <button
                  className={"project-preview preview-" + project.accent}
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={"View " + project.name + " project details"}
                >
                  <div className="preview-grid" />
                  <div className="preview-topline">
                    <span>
                      {project.number} / {project.category}
                    </span>
                    <span>INTERFACE CONCEPT</span>
                  </div>
                  <div className="preview-scene" aria-hidden="true">
                    <Preview />
                  </div>
                  <span className="preview-open">
                    <span>Explore project</span>
                    <ArrowUpRight size={19} />
                  </span>
                </button>
                <div className="project-info">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                      >
                        {project.name}
                        <ArrowUpRight size={25} />
                      </button>
                    </h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="work-note">
          <span />
          {work.note}
        </p>
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section section-space">
      <div className="page-width about-layout">
        <div className="about-visual" data-reveal>
          <div className="about-photo">
            <img
              src={site.portrait}
              alt="Portrait of Anil Ch"
              loading="lazy"
              width="1121"
              height="1600"
            />
            <span className="photo-sticker">
              Curious by nature.
              <br />
              Developer by craft.
              <Sparkles size={22} />
            </span>
          </div>
          <div className="about-photo-caption">
            <span>{about.photoCaption}</span>
            <span className="signature">Anil.</span>
          </div>
          <Star className="about-star" />
        </div>
        <div className="about-copy" data-reveal>
          <SectionLabel>{about.eyebrow}</SectionLabel>
          <h2>
            {about.title}
            <br />
            <span className="muted-heading">{about.titleAccent}</span>
          </h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="about-principles">
            {about.principles.map((principle) => (
              <span key={principle}>
                <Check size={15} />
                {principle}
              </span>
            ))}
          </div>
          <a
            className="text-link"
            href={site.resumePath}
            download="Anil_Ch_Frontend_Resume.pdf"
          >
            A little more about me
            <Download size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section id="expertise" className="toolkit-section section-space">
      <div className="page-width">
        <div className="section-heading" data-reveal>
          <div>
            <SectionLabel>{toolkit.eyebrow}</SectionLabel>
            <h2>
              {toolkit.title}
              <br />
              <span className="muted-heading">{toolkit.titleAccent}</span>
            </h2>
          </div>
          <p>{toolkit.description}</p>
        </div>
        <div className="toolkit-grid">
          {toolkit.groups.map((group, index) => {
            const Icon = toolkitIcons[group.icon];
            return (
              <InteractiveSurface
                className="tool-card"
                data-reveal
                key={group.name}
                style={{ "--delay": (index % 2) * 90 + "ms" }}
              >
                <div className="tool-card-top">
                  <span className="tool-icon">
                    <Icon size={23} />
                  </span>
                  <span>{group.number} /</span>
                </div>
                <h3>{group.name}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </InteractiveSurface>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="experience-section section-space">
      <div className="page-width">
        <div className="section-heading" data-reveal>
          <div>
            <SectionLabel>{experience.eyebrow}</SectionLabel>
            <h2>{experience.title}</h2>
          </div>
          <a
            className="text-link"
            href={site.resumePath}
            download="Anil_Ch_Frontend_Resume.pdf"
          >
            Full résumé
            <Download size={17} />
          </a>
        </div>
        <div className="experience-card" data-reveal>
          <div className="experience-date">
            <span className="experience-icon">
              <BriefcaseBusiness size={23} />
            </span>
            <span>{experience.period}</span>
            <small>NEARLY FOUR YEARS OF BUILDING</small>
          </div>
          <div className="experience-copy">
            <div className="experience-title">
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.company}</p>
              </div>
              <ArrowUpRight size={26} />
            </div>
            <p>{experience.description}</p>
            <ul>
              {experience.highlights.map((highlight) => (
                <li key={highlight}>
                  <span />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="education-row" data-reveal>
          <GraduationCap size={25} />
          <div>
            <span>{experience.education.degree}</span>
            <small>{experience.education.school}</small>
          </div>
          <span className="education-year">
            CLASS OF {experience.education.year}
          </span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyStatus(""), 3500);
  }
  return (
    <section id="contact" className="contact-section section-space">
      <div className="page-width">
        <div className="contact-top" data-reveal>
          <SectionLabel>{contact.eyebrow}</SectionLabel>
          <span className="contact-status">
            <i className="status-dot" />
            {hero.availability}
          </span>
        </div>
        <div className="contact-main" data-reveal>
          <h2>
            {contact.title}
            <br />
            <span>{contact.titleAccent}</span>
          </h2>
          <a
            href={"mailto:" + site.email}
            className="contact-arrow"
            aria-label="Email Anil"
          >
            <ArrowUpRight />
          </a>
        </div>
        <div className="contact-bottom" data-reveal>
          <p>{contact.description}</p>
          <div className="email-block">
            <span>{contact.emailLabel}</span>
            <div>
              <a href={"mailto:" + site.email}>{site.email}</a>
              <button
                className="icon-button copy-email"
                type="button"
                onClick={copyEmail}
                aria-label={
                  copyStatus === "copied"
                    ? contact.copiedLabel
                    : contact.copyLabel
                }
                title={contact.copyLabel}
              >
                {copyStatus === "copied" ? (
                  <Check size={18} />
                ) : (
                  <Copy size={18} />
                )}
              </button>
            </div>
            <small className="copy-feedback" role="status">
              {copyStatus === "copied"
                ? "Email address copied."
                : copyStatus === "error"
                  ? "Please select and copy the email address above."
                  : ""}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <Brand />
        <p>
          © {new Date().getFullYear()} {site.name}
          <span>{data.footer.tagline}</span>
        </p>
        <a href="#home" className="back-to-top">
          {data.footer.backToTop}
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [motion, toggleMotion] = useMotionPreference();
  usePageEffects(motion);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <Header motion={motion} toggleMotion={toggleMotion} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Toolkit />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
