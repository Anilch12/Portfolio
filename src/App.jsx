import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Braces,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Download,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  MessageSquareMore,
  MonitorSmartphone,
  Route,
  Send,
  ServerCog,
  ShieldCheck,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import portfolioData from './data/portfolio.json';

const iconMap = {
  monitor: MonitorSmartphone,
  blocks: Blocks,
  route: Route,
  zap: Zap,
  braces: Braces,
  chart: BarChart3,
  workflow: Workflow,
  server: ServerCog,
  globe: Globe2,
  shield: ShieldCheck,
};

const {
  site,
  navigation,
  hero: heroContent,
  about: aboutContent,
  expertise: expertiseContent,
  work: workContent,
  experience: experienceContent,
  contact: contactContent,
  footer: footerContent,
  ui,
} = portfolioData;

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />;
}

function Brand({ onClick }) {
  const [brandName, brandSuffix] = site.brand.split('.');
  return (
    <a className="brand" href="#home" onClick={onClick} aria-label={ui.backToHome}>
      <span className="brand-mark">{brandName.charAt(0)}</span>
      <span>{brandName}<span className="brand-dot">.</span>{brandSuffix}</span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-shell">
        <Brand onClick={() => setOpen(false)} />

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? ui.closeNavigation : ui.openNavigation}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label={ui.mainNavigation}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
            {ui.navCta} <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function SectionHeading({ kicker, title, text, align = 'start' }) {
  return (
    <div className={`section-heading text-${align}`} data-reveal>
      <span className="eyebrow"><span />{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="container position-relative">
        <div className="row align-items-center gx-xl-5 gy-5 min-vh-100 hero-row">
          <div className="col-lg-7 col-xl-7 hero-copy">
            <div className="hero-kicker" data-reveal>
              <span>{heroContent.kickerName}</span>
              <i />
              {heroContent.kickerRole}
            </div>
            <h1 data-reveal>
              {heroContent.title}
              <span className="gradient-line">{heroContent.titleAccent}</span>
            </h1>
            <p className="hero-intro" data-reveal>{heroContent.description}</p>
            <div className="hero-actions" data-reveal>
              <a className="button button-primary" href={heroContent.primaryAction.href}>
                {heroContent.primaryAction.label} <ArrowRight size={18} />
              </a>
              <a className="button button-secondary" href={site.resumePath} download>
                <Download size={18} /> {heroContent.secondaryAction.label}
              </a>
            </div>
            <div className="hero-stack" data-reveal aria-label={expertiseContent.toolkit.title}>
              {heroContent.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <div className="hero-metrics" data-reveal>
              {heroContent.metrics.map((metric) => (
                <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
              ))}
            </div>
          </div>

          <div className="col-lg-5 col-xl-5" data-reveal>
            <div className="profile-showcase">
              <div className="profile-backdrop" aria-hidden="true" />
              <div className="profile-card">
                <div className="profile-card-head">
                  <span>{heroContent.profile.label}</span>
                  <span className="profile-status"><i /> {heroContent.profile.status}</span>
                </div>
                <div className="profile-photo">
                  <img src={heroContent.profile.image} alt={heroContent.profile.imageAlt} />
                  <div className="profile-photo-overlay" />
                  <div className="profile-role">
                    <small>{heroContent.profile.currentLabel}</small>
                    <strong>{heroContent.profile.role}</strong>
                    <span>{heroContent.profile.company}</span>
                  </div>
                </div>
                <div className="profile-card-foot">
                  <div><span>{heroContent.profile.locationLabel}</span><strong>{heroContent.profile.location}</strong></div>
                  <div><span>{heroContent.profile.focusLabel}</span><strong>{heroContent.profile.focus}</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <a href="#about" className="scroll-cue" aria-label={ui.scrollToAbout}>
          <span>{heroContent.scrollLabel}</span><ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="about-watermark" aria-hidden="true">{aboutContent.watermark}</div>
      <div className="container">
        <div className="row g-5 align-items-start about-intro-row">
          <div className="col-lg-5">
            <div className="about-heading" data-reveal>
              <span className="eyebrow"><span />{aboutContent.kicker}</span>
              <h2>{aboutContent.title}<br /><em>{aboutContent.titleAccent}</em></h2>
              <p>{aboutContent.summary}</p>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="about-narrative" data-reveal>
              <p className="about-lead">
                {aboutContent.lead}
                <span> {aboutContent.leadAccent}</span>
              </p>
              <div className="about-story-grid">
                {aboutContent.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 about-details-row">
          <div className="col-12" data-reveal>
            <div className="about-principles">
              <div className="principles-header">
                <span>{aboutContent.principlesTitle}</span>
                <small>{aboutContent.principlesLabel}</small>
              </div>
              <div className="principles-grid">
                {aboutContent.principles.map((principle) => (
                  <div key={principle.number}>
                    <span>{principle.number}</span><strong>{principle.title}</strong><p>{principle.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section expertise-section" id="expertise">
      <div className="container">
        <div className="row g-4 align-items-end expertise-header">
          <div className="col-lg-6">
            <SectionHeading
              kicker={expertiseContent.kicker}
              title={expertiseContent.title}
            />
          </div>
          <div className="col-lg-5 offset-lg-1" data-reveal>
            <div className="expertise-intro">
              <p>{expertiseContent.intro}</p>
            </div>
          </div>
        </div>

        <div className="capability-grid">
          {expertiseContent.capabilities.map((capability, i) => {
            const Icon = iconMap[capability.icon];
            return (
              <article className="capability-card" key={capability.title} data-reveal style={{ '--delay': `${i * 70}ms` }}>
                <div className="capability-top">
                  <span>{capability.number}</span>
                  <div><Icon size={22} /></div>
                </div>
                <div className="capability-copy">
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </div>
                <div className="capability-tags">
                  {capability.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            );
          })}
        </div>

        <div className="toolkit-section" data-reveal>
          <div className="toolkit-heading">
            <div>
              <span className="eyebrow"><span />{expertiseContent.toolkit.kicker}</span>
              <h3>{expertiseContent.toolkit.title}</h3>
            </div>
            <p>{expertiseContent.toolkit.description}</p>
          </div>
          <div className="toolkit-grid">
            {expertiseContent.toolkit.groups.map((group) => {
              const Icon = iconMap[group.icon];
              return (
                <div className="toolkit-group" key={group.label}>
                  <div className="toolkit-group-title"><Icon size={18} />{group.label}</div>
                  <div className="toolkit-pills">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ variant, label, visual }) {
  if (variant === 'transit') {
    return (
      <div className="project-visual visual-transit">
        <div className="visual-chrome"><i /><i /><i /><span>{label}</span></div>
        <div className="dashboard-shell">
          <div className="dash-sidebar"><b>{visual.sidebarLabel}</b><i /><i /><i /><i /></div>
          <div className="dash-main">
            <div className="dash-head"><span>{visual.title}</span><small>{visual.period}</small></div>
            <div className="dash-stats"><i /><i /><i /></div>
            <div className="dash-chart"><span /><span /><span /><span /><span /><span /></div>
            <div className="dash-foot"><i /><i /></div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'aero') {
    return (
      <div className="project-visual visual-aero">
        <div className="visual-chrome"><i /><i /><i /><span>{label}</span></div>
        <div className="aero-shell">
          <div className="aero-head"><b>{visual.title}</b><small>{visual.status} <i /></small></div>
          <div className="aero-grid">
            <div className="aero-gauge"><span>{visual.gaugeValue}<small>{visual.gaugeUnit}</small></span></div>
            <div className="aero-bars"><i /><i /><i /><i /><i /></div>
            <div className="aero-list"><span /><span /><span /></div>
          </div>
          <div className="aero-timeline"><i /><i /><i /><i /><i /><i /></div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-suite">
      <div className="visual-chrome"><i /><i /><i /><span>{label}</span></div>
      <div className="suite-shell">
        {visual.cards.map((card) => {
          const Icon = iconMap[card.icon];
          return <div className={`suite-card ${card.className}`} key={card.label}><Icon size={25} /><span>{card.label}</span><i /></div>;
        })}
        <div className="suite-orbit" />
      </div>
    </div>
  );
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="row g-4 align-items-end work-header">
          <div className="col-lg-7">
            <SectionHeading
              kicker={workContent.kicker}
              title={workContent.title}
            />
          </div>
          <div className="col-lg-5" data-reveal>
            <div className="work-intro">
              <p>{workContent.intro}</p>
              <span className="confidential-note"><ShieldCheck size={16} /> {workContent.visualNote}</span>
            </div>
          </div>
        </div>

        <div className="projects-stack">
          {workContent.projects.map((project) => (
            <article className="project-card" key={project.title} data-reveal>
              <ProjectVisual variant={project.variant} label={project.visualLabel} visual={project.visual} />
              <div className="project-copy">
                <span className="project-number">{workContent.projectLabel} / {project.index}</span>
                <div>
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="impact-list">
                    {project.impact.map((item) => <li key={item}><Check size={15} />{item}</li>)}
                  </ul>
                </div>
                <div className="project-tech">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="row g-4 align-items-end experience-header">
          <div className="col-lg-7">
            <SectionHeading kicker={experienceContent.kicker} title={experienceContent.title} />
          </div>
          <div className="col-lg-5" data-reveal>
            <div className="experience-intro">
              <p>{experienceContent.intro}</p>
              <div><span>{experienceContent.companyPeriod}</span><strong>{experienceContent.company}</strong></div>
            </div>
          </div>
        </div>

        <div className="experience-list">
          {experienceContent.items.map((item, i) => (
            <article className="experience-row" key={item.title} data-reveal style={{ '--delay': `${i * 60}ms` }}>
              <span className="experience-period"><CalendarDays size={15} />{item.period}</span>
              <div className="experience-role">
                <h3>{item.title}</h3>
                <span><BriefcaseBusiness size={14} />{item.company}</span>
              </div>
              <p>{item.summary}</p>
              <div className="experience-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>

        <div className="education-strip" data-reveal>
          <div><GraduationCap size={21} /><span>{experienceContent.education.label}</span></div>
          <strong>{experienceContent.education.degree}</strong>
          <span>{experienceContent.education.institution}</span>
          <small>{experienceContent.education.period}</small>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const submit = (event) => {
    event.preventDefault();
    const formData = new FormData(formRef.current);
    const subject = encodeURIComponent(`${contactContent.form.subjectPrefix} ${formData.get('name')}`);
    const body = encodeURIComponent(
      `${contactContent.form.nameLabel}: ${formData.get('name')}\n${contactContent.form.emailLabel}: ${formData.get('email')}\n\n${formData.get('message')}`,
    );
    setSent(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-glow" />
      <div className="container position-relative">
        <div className="contact-header text-center" data-reveal>
          <span className="eyebrow"><span />{contactContent.kicker}</span>
          <h2>{contactContent.title}</h2>
          <p>{contactContent.description}</p>
        </div>

        <div className="contact-panel">
          <div className="row g-0">
            <div className="col-lg-4 contact-details" data-reveal>
              <span className="contact-availability"><i />{contactContent.availability}</span>
              <div>
                <small>{contactContent.directLabel}</small>
                <h3>{contactContent.directTitle}</h3>
                <p>{contactContent.responseTime}</p>
              </div>
              <a className="contact-email" href={`mailto:${site.email}`}>
                <span><Mail size={21} /></span>
                <div><small>{contactContent.emailLabel}</small><strong>{site.email}</strong></div>
                <ArrowUpRight size={20} />
              </a>
              <div className="contact-location"><MapPin size={17} />{site.location}</div>
            </div>
            <div className="col-lg-8" data-reveal>
              <form className="contact-form" ref={formRef} onSubmit={submit}>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label htmlFor="name">{contactContent.form.nameLabel}</label>
                    <input id="name" name="name" type="text" placeholder={contactContent.form.namePlaceholder} required />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email">{contactContent.form.emailLabel}</label>
                    <input id="email" name="email" type="email" placeholder={contactContent.form.emailPlaceholder} required />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message">{contactContent.form.messageLabel}</label>
                    <textarea id="message" name="message" rows="5" placeholder={contactContent.form.messagePlaceholder} required />
                  </div>
                  <div className="col-12 form-action">
                    <button className="button button-primary" type="submit">
                      {sent ? <><Check size={18} /> {contactContent.form.submittingLabel}</> : <>{contactContent.form.submitLabel} <Send size={17} /></>}
                    </button>
                    <span><MessageSquareMore size={16} /> {contactContent.form.responseNote}</span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Brand />
          <p>{footerContent.tagline}</p>
          <a className="back-top" href="#home">{footerContent.backToTop} <ArrowDown size={16} /></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {footerContent.copyrightSuffix}</span>
          <div>
            <a href={`mailto:${site.email}`} aria-label={ui.emailAnil}><Mail size={18} /></a>
            <a href={site.resumePath} download aria-label={ui.downloadResume}><Download size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">{ui.skipToContent}</a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
