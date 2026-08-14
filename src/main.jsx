import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe2,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MousePointer2,
  MoveRight,
  Plus,
  Quote,
  Sparkles,
  X,
} from 'lucide-react';
import './styles.css';

const services = [
  {
    number: '01',
    title: 'Brand Strategy',
    text: 'We turn insight into a clear position, powerful story and practical roadmap that gives every decision direction.',
    tags: ['Research', 'Positioning', 'Architecture', 'Naming'],
  },
  {
    number: '02',
    title: 'Brand Identity',
    text: 'Distinctive visual and verbal systems made to be recognised, remembered and used with confidence everywhere.',
    tags: ['Visual identity', 'Tone of voice', 'Guidelines', 'Motion'],
  },
  {
    number: '03',
    title: 'Brand Experience',
    text: 'We bring brands to life across the moments that matter — digital products, packaging, spaces and campaigns.',
    tags: ['Digital', 'Packaging', 'Campaigns', 'Environments'],
  },
  {
    number: '04',
    title: 'Brand Growth',
    text: 'An ongoing creative partnership to help your brand stay relevant, consistent and culturally sharp as you scale.',
    tags: ['Creative direction', 'Content', 'Activation', 'Stewardship'],
  },
];

const projects = [
  {
    index: '01',
    title: 'Kijani Botanics',
    category: 'Strategy · Identity · Packaging',
    image: '/images/case-kijani.jpg',
    tone: 'green',
  },
  {
    index: '02',
    title: 'Soko Street',
    category: 'Naming · Identity · Experience',
    image: '/images/case-soko.jpg',
    tone: 'orange',
  },
  {
    index: '03',
    title: 'Nuru Finance',
    category: 'Strategy · Digital · Campaign',
    image: '/images/case-nuru.jpg',
    tone: 'blue',
  },
];

function Mark({ light = false }) {
  return (
    <a href="#top" className={`brand-mark ${light ? 'brand-mark--light' : ''}`} aria-label="Brandsworks home">
      <svg viewBox="0 0 44 38" role="img" aria-hidden="true">
        <path d="M3 4h15.7c7.2 0 10.4 3.2 10.4 8 0 2.8-1.5 5.3-4.2 6.6 4.2 1 6.3 3.7 6.3 7.4 0 5.5-4 8-11.5 8H3V4Zm8.2 6v6.2h6.3c2.2 0 3.4-1 3.4-3.1 0-2-1.2-3.1-3.4-3.1h-6.3Zm0 12v6h7.4c2.6 0 3.9-1 3.9-3 0-2-1.3-3-3.9-3h-7.4Z" />
        <path d="m27.5 4 4.8 20.6L37 4h7l-8.2 30h-7L20.4 4h7.1Z" opacity=".36" />
      </svg>
      <span>BRANDS<br />WORKS</span>
    </a>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.unobserve(node);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` }}>
      {children}
    </div>
  );
}

function ContactModal({ open, onClose }) {
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState('');

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('modal-open');
    const closeOnEscape = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open, onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={onClose} role="presentation">
      <section className="contact-modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <button className="modal-close" onClick={onClose} aria-label="Close contact form"><X size={24} /></button>
        {!sent ? (
          <>
            <div className="modal-heading">
              <span className="eyebrow">Start a project</span>
              <h2 id="contact-title">Let’s make your brand <em>matter.</em></h2>
              <p>Tell us a little about the opportunity. We’ll get back to you within two working days.</p>
            </div>
            <form onSubmit={handleSubmit} className="contact-form">
              <label>
                <span>Your name</span>
                <input type="text" name="name" placeholder="Jane Wanjiku" required autoFocus />
              </label>
              <label>
                <span>Work email</span>
                <input type="email" name="email" placeholder="jane@company.co.ke" required />
              </label>
              <label className="full-field">
                <span>What can we help with?</span>
                <textarea name="project" rows="3" placeholder="A new identity, a brand refresh, a launch…" required />
              </label>
              <fieldset className="full-field budget-field">
                <legend>Indicative budget (KES)</legend>
                <div className="budget-options">
                  {['250k–500k', '500k–1m', '1m–3m', '3m+'].map((item) => (
                    <button type="button" className={budget === item ? 'active' : ''} onClick={() => setBudget(item)} key={item}>{item}</button>
                  ))}
                </div>
              </fieldset>
              <button className="submit-button full-field" type="submit">
                Send enquiry <ArrowUpRight size={19} />
              </button>
            </form>
          </>
        ) : (
          <div className="success-message">
            <span className="success-icon"><Check /></span>
            <span className="eyebrow">Message received</span>
            <h2>Asante!</h2>
            <p>Your brief is the start of something good. Our team will be in touch within two working days.</p>
            <button className="text-link" onClick={onClose}>Back to the studio <ArrowRight size={18} /></button>
          </div>
        )}
      </section>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [openService, setOpenService] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site-shell" id="top">
      <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} />
      <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="navbar" aria-label="Main navigation">
          <Mark />
          <div className="nav-links">
            <button onClick={() => scrollTo('#work')}>Work</button>
            <button onClick={() => scrollTo('#expertise')}>Expertise</button>
            <button onClick={() => scrollTo('#studio')}>Studio</button>
          </div>
          <button className="nav-contact" onClick={() => setContactOpen(true)}>
            Start a project <ArrowUpRight size={17} />
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
        </nav>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top"><Mark light /><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button></div>
        <div className="mobile-links">
          {['Work', 'Expertise', 'Studio'].map((label, index) => (
            <button key={label} onClick={() => scrollTo(`#${label.toLowerCase()}`)}><span>0{index + 1}</span>{label}<ArrowUpRight /></button>
          ))}
        </div>
        <button className="mobile-cta" onClick={() => { setMenuOpen(false); setContactOpen(true); }}>Start a project <ArrowRight /></button>
        <p>Nairobi, Kenya · Working across Africa</p>
      </div>

      <main>
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker"><span /> Independent brand consultancy · Nairobi</p>
              <h1>
                <span>Brands that</span>
                <span className="hero-serif">move <em>people.</em></span>
              </h1>
              <div className="hero-bottom">
                <p>We turn bold ambition into brands people believe in, buy into and bring into culture.</p>
                <button className="circle-link" onClick={() => scrollTo('#work')} aria-label="See our work">
                  <ArrowDown size={24} />
                </button>
              </div>
            </div>
            <div
              className="hero-visual"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setHeroTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 8, y: ((e.clientY - r.top) / r.height - 0.5) * 8 });
              }}
              onMouseLeave={() => setHeroTilt({ x: 0, y: 0 })}
            >
              <div className="hero-image-wrap" style={{ transform: `scale(1.025) translate(${heroTilt.x}px, ${heroTilt.y}px)` }}>
                <img src="/images/hero-studio.jpg" alt="Kenyan creative director reviewing branding materials in a Nairobi studio" />
              </div>
              <div className="hero-sticker">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <defs><path id="ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs>
                  <text><textPath href="#ring">STRATEGY · IDENTITY · EXPERIENCE · </textPath></text>
                </svg>
                <Sparkles size={25} />
              </div>
              <div className="image-note"><span>254</span><p>Ideas made<br />in Kenya</p></div>
            </div>
          </div>
        </section>

        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((set) => (
              <div className="marquee-set" key={set}>
                <span>Build belief</span><i>✦</i><span>Shape culture</span><i>✦</i><span>Move business</span><i>✦</i><span>Made in Nairobi</span><i>✦</i>
              </div>
            ))}
          </div>
        </div>

        <section className="manifesto section-pad" id="studio">
          <div className="section-tag"><span>01</span> What we believe</div>
          <Reveal className="manifesto-copy">
            <p className="lead">Africa’s next iconic brands won’t be built by following old formulas.</p>
            <p className="statement">They’ll be built by people with the courage to be <em>unmistakably themselves.</em></p>
          </Reveal>
          <div className="manifesto-aside">
            <Reveal delay={100}>
              <p>Brandsworks is an independent Nairobi consultancy blending rigorous strategy, brave creativity and local cultural fluency. We create brands made to travel — from Kenya to the world.</p>
              <a href="#expertise" className="underline-link">How we work <MoveRight size={18} /></a>
            </Reveal>
          </div>
          <div className="manifesto-symbol" aria-hidden="true">BW<span>↗</span></div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-head">
            <div className="section-tag section-tag--light"><span>02</span> Selected work</div>
            <Reveal><h2>Made to <em>stand out.</em></h2></Reveal>
            <p>A few brands we’ve helped find their edge.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal className={`project-reveal project-${index + 1}`} delay={index * 90} key={project.title}>
                <article className={`project-card project-card--${project.tone}`}>
                  <div className="project-image">
                    <img src={project.image} alt={`${project.title} brand identity case study`} />
                    <span className="view-project"><ArrowUpRight /></span>
                    <span className="project-index">{project.index}</span>
                  </div>
                  <div className="project-meta">
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="work-footer">
            <p>Every challenge is different.<br />The ambition shouldn’t be.</p>
            <button className="outline-button" onClick={() => setContactOpen(true)}>Create something brilliant <ArrowUpRight /></button>
          </Reveal>
        </section>

        <section className="services section-pad" id="expertise">
          <div className="services-heading">
            <div className="section-tag"><span>03</span> What we do</div>
            <Reveal><h2>From first thought<br />to <em>full impact.</em></h2></Reveal>
            <p>We connect every part of your brand, so it works harder as one living system.</p>
          </div>
          <div className="services-list">
            {services.map((service, index) => {
              const isOpen = openService === index;
              return (
                <article className={`service-item ${isOpen ? 'is-open' : ''}`} key={service.title}>
                  <button onClick={() => setOpenService(isOpen ? -1 : index)} aria-expanded={isOpen}>
                    <span className="service-num">{service.number}</span>
                    <span className="service-title">{service.title}</span>
                    <span className="service-icon">{isOpen ? <X /> : <Plus />}</span>
                  </button>
                  <div className="service-content">
                    <div>
                      <p>{service.text}</p>
                      <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="impact">
          <div className="impact-pattern" aria-hidden="true">
            <span>W</span><span>W</span><span>W</span><span>W</span>
          </div>
          <div className="impact-inner section-pad">
            <div className="section-tag section-tag--light"><span>04</span> Small studio, big energy</div>
            <div className="impact-copy">
              <Reveal><h2>Local insight.<br /><em>World-class</em> craft.</h2></Reveal>
              <p>We bring senior thinkers and makers around each challenge — then work as one team with yours.</p>
            </div>
            <div className="stats-grid">
              <Reveal className="stat"><strong>12+</strong><span>Years turning ambition<br />into advantage</span></Reveal>
              <Reveal className="stat" delay={80}><strong>45</strong><span>Brands built and<br />reimagined</span></Reveal>
              <Reveal className="stat" delay={160}><strong>08</strong><span>African markets<br />reached</span></Reveal>
              <Reveal className="stat" delay={240}><strong>01</strong><span>Senior team from<br />brief to launch</span></Reveal>
            </div>
          </div>
        </section>

        <section className="testimonial section-pad">
          <Quote className="quote-icon" />
          <Reveal>
            <blockquote>“Brandsworks didn’t just give us a new look. They gave our whole team a <em>new conviction</em> about where we could go.”</blockquote>
          </Reveal>
          <div className="testimonial-person">
            <span className="avatar">AM</span>
            <div><strong>Amina Mwende</strong><small>Founder, Kijani Botanics</small></div>
          </div>
        </section>

        <section className="journal section-pad">
          <div className="journal-head">
            <div><div className="section-tag"><span>05</span> Thinking out loud</div><h2>Ideas with <em>a pulse.</em></h2></div>
            <a href="mailto:hello@brandsworks.co.ke?subject=Subscribe%20to%20Fieldnotes" className="underline-link">Get our fieldnotes <ArrowUpRight size={18} /></a>
          </div>
          <div className="journal-grid">
            <a href="#contact" onClick={(e) => { e.preventDefault(); setContactOpen(true); }} className="journal-feature">
              <div className="journal-art journal-art--orange"><div className="pulse-lines" /><span>FIELD<br />NOTE / 01</span><MousePointer2 /></div>
              <div><small>Perspective · 6 min</small><h3>Stop trying to look global. Start being unmistakably local.</h3><span className="read-more">Read note <ArrowUpRight /></span></div>
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); setContactOpen(true); }} className="journal-feature">
              <div className="journal-art journal-art--blue"><span className="big-letter">B</span><span>FIELD<br />NOTE / 02</span><Globe2 /></div>
              <div><small>Brand building · 4 min</small><h3>Why distinctive beats different when culture moves fast.</h3><span className="read-more">Read note <ArrowUpRight /></span></div>
            </a>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-orbit" aria-hidden="true"><span>NAIROBI</span><span>KENYA</span><span>AFRICA</span></div>
          <p>Have an ambition worth building?</p>
          <h2>Let’s make it<br /><em>unmissable.</em></h2>
          <button onClick={() => setContactOpen(true)}>Start a conversation <ArrowUpRight /></button>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <div className="footer-brand"><Mark light /><p>Brands with clarity.<br />Ideas with courage.</p></div>
          <div className="footer-col"><span>Visit</span><p>Nairobi, Kenya<br />Working across Africa</p><a href="https://maps.google.com/?q=Nairobi%2C+Kenya" target="_blank" rel="noreferrer">Open in Maps <ArrowUpRight size={14} /></a></div>
          <div className="footer-col"><span>Talk</span><a href="mailto:hello@brandsworks.co.ke">hello@brandsworks.co.ke</a><button onClick={() => setContactOpen(true)}>New business enquiry <ArrowUpRight size={14} /></button></div>
          <div className="footer-col"><span>Follow</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Brandsworks Consult Ltd.</span><span>Made with purpose in Nairobi <i>●</i></span><button onClick={() => scrollTo('#top')}>Back to top <ArrowDown size={14} /></button></div>
      </footer>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
