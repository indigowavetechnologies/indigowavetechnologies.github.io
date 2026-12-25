import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  HeartPulse,
  Wallet,
  GraduationCap,
  Vote,
  Truck,
  Building2,
  Home,
  Globe2,
  Layers3,
  ShieldCheck,
  Sparkles,
  Users,
  Mail,
  MapPin,
  Check,
  Copy,
  CheckCircle2,
} from 'lucide-react';

type SectorId =
  | 'all'
  | 'healthcare'
  | 'finance'
  | 'education'
  | 'civic'
  | 'mobility'
  | 'enterprise'
  | 'property';

interface Solution {
  number: string;
  title: string;
  tag: string;
  sector: Exclude<SectorId, 'all'>;
  description: string;
  products: string[];
  icon: typeof HeartPulse;
  tone: string;
}

interface Product {
  name: string;
  category: string;
  sector: Exclude<SectorId, 'all'>;
  description: string;
  summary: string;
  highlights: string[];
  interestOption: string;
  mark: string;
  color: string;
}

const sectorTabs: { id: SectorId; label: string }[] = [
  { id: 'all', label: 'All platforms' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'finance', label: 'Finance' },
  { id: 'education', label: 'Education' },
  { id: 'civic', label: 'Civic & Elections' },
  { id: 'mobility', label: 'Mobility & Commerce' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'property', label: 'Property & Estate' },
];

const solutions: Solution[] = [
  {
    number: '01',
    title: 'HealthTech & Community Care',
    tag: 'HEALTHCARE',
    sector: 'healthcare',
    description:
      'Connected healthcare experiences that help providers deliver better care and bring essential health services closer to communities.',
    products: ['HealthSense', 'Patient portals', 'Community health systems'],
    icon: HeartPulse,
    tone: 'lavender',
  },
  {
    number: '02',
    title: 'Financial & Cooperative Technology',
    tag: 'FINANCIAL INCLUSION',
    sector: 'finance',
    description:
      'Digital infrastructure that helps cooperative societies manage members, savings, contributions, loans and everyday operations.',
    products: ['Coopora.Africa', 'Digital savings', 'Cooperative management'],
    icon: Wallet,
    tone: 'mint',
  },
  {
    number: '03',
    title: 'Education Technology',
    tag: 'EDUCATION',
    sector: 'education',
    description:
      'Practical school management tools connecting administrators, teachers, students and parents through one digital experience.',
    products: ['School Portal', 'Student information', 'Parent engagement'],
    icon: GraduationCap,
    tone: 'peach',
  },
  {
    number: '04',
    title: 'Civic & Election Technology',
    tag: 'CIVIC INNOVATION',
    sector: 'civic',
    description:
      'Transparent, accountable digital tools for election observation, field reporting, incident management and evidence-led operations.',
    products: ['VoteGuard', 'Election monitoring', 'Results & evidence management'],
    icon: Vote,
    tone: 'blue',
  },
  {
    number: '05',
    title: 'Mobility, Commerce & Digital Experiences',
    tag: 'CONNECTED EXPERIENCES',
    sector: 'mobility',
    description:
      'Technology that makes movement, discovery, buying and selling simpler for people, communities and businesses.',
    products: ['WakaWithUs', 'WhatzSell', 'Mobility solutions'],
    icon: Truck,
    tone: 'yellow',
  },
  {
    number: '06',
    title: 'Enterprise & Workforce Technology',
    tag: 'BUSINESS OPERATIONS',
    sector: 'enterprise',
    description:
      'Integrated tools that help organisations manage people, streamline workflows and operate with greater clarity and control.',
    products: ['HR management', 'Payroll solutions', 'Business automation'],
    icon: Building2,
    tone: 'rose',
  },
  {
    number: '07',
    title: 'Property & Estate Management',
    tag: 'PROPTECH & ESTATES',
    sector: 'property',
    description:
      'Connected digital operations for residential estates, commercial properties, tenants, maintenance requests and service-charge administration.',
    products: ['Estate & facility ops', 'Tenant & lease portals', 'Service charge billing'],
    icon: Home,
    tone: 'indigo',
  },
];

const products: Product[] = [
  {
    name: 'HealthSense',
    category: 'Healthcare technology',
    sector: 'healthcare',
    description: 'Digital healthcare management and patient engagement.',
    summary:
      'HealthSense streamlines clinical workflows, patient records and care coordination so providers can focus on timely, reliable care.',
    highlights: [
      'Unified patient records and appointment coordination',
      'Provider dashboards built for fast everyday clinic use',
      'Connected follow-ups and patient communication',
    ],
    interestOption: 'Healthcare technology',
    mark: 'H',
    color: 'product-purple',
  },
  {
    name: 'Coopora.Africa',
    category: 'Cooperative technology',
    sector: 'finance',
    description: 'Modern digital tools for cooperative societies.',
    summary:
      'Coopora.Africa equips cooperative societies with transparent member records, contributions tracking, loan workflows and financial reporting.',
    highlights: [
      'Member onboarding, dues and savings tracking',
      'Structured loan requests, approvals and repayments',
      'Clear audit trails for trustees and members',
    ],
    interestOption: 'Cooperative technology',
    mark: 'C',
    color: 'product-green',
  },
  {
    name: 'VoteGuard',
    category: 'Election technology',
    sector: 'civic',
    description: 'Election operations, monitoring and evidence management.',
    summary:
      'VoteGuard supports election observers and civic teams with structured field reporting, real-time incident escalation and verifiable records.',
    highlights: [
      'Mobile-ready polling unit checklists and field reports',
      'Timestamped incident tracking and escalation workflows',
      'Centralised results and evidence collation',
    ],
    interestOption: 'Election and civic technology',
    mark: 'V',
    color: 'product-blue',
  },
  {
    name: 'WakaWithUs',
    category: 'Mobility & travel',
    sector: 'mobility',
    description: 'Connected mobility experiences that bring journeys together.',
    summary:
      'WakaWithUs connects travellers and transport operators through predictable route discovery, coordination and everyday trip planning.',
    highlights: [
      'Route visibility and streamlined trip coordination',
      'Designed around real urban and intercity travel patterns',
      'Built for reliability in low-bandwidth conditions',
    ],
    interestOption: 'Mobility and commerce',
    mark: 'W',
    color: 'product-orange',
  },
  {
    name: 'WhatzSell',
    category: 'Digital commerce',
    sector: 'mobility',
    description: 'Digital tools for commerce, discovery and selling.',
    summary:
      'WhatzSell helps merchants and growing businesses showcase products, manage enquiries and turn everyday conversations into completed sales.',
    highlights: [
      'Simple product discovery and shareable storefronts',
      'Lightweight order and customer enquiry management',
      'Built for social-first African commerce',
    ],
    interestOption: 'Mobility and commerce',
    mark: 'WS',
    color: 'product-pink',
  },
  {
    name: 'School Portal',
    category: 'Education technology',
    sector: 'education',
    description: 'Connected school administration and learning operations.',
    summary:
      'School Portal brings attendance, academic records, fee administration and parent communication into one dependable workspace.',
    highlights: [
      'Student information, grading and report generation',
      'Direct parent updates and fee status visibility',
      'Role-based access for administrators and teachers',
    ],
    interestOption: 'Education technology',
    mark: 'S',
    color: 'product-yellow',
  },
  {
    name: 'HR Solutions',
    category: 'Enterprise technology',
    sector: 'enterprise',
    description: 'Workforce, people operations and organisational tools.',
    summary:
      'HR Solutions gives growing organisations clear visibility across employee records, leave management, payroll preparation and internal workflows.',
    highlights: [
      'Centralised staff directory and onboarding records',
      'Leave, attendance and approval workflows',
      'Payroll-ready summaries and operational clarity',
    ],
    interestOption: 'HR and enterprise solutions',
    mark: 'HR',
    color: 'product-slate',
  },
  {
    name: 'Community Health',
    category: 'Public health technology',
    sector: 'healthcare',
    description: 'Technology supporting frontline and community health services.',
    summary:
      'Community Health empowers outreach teams and clinics with structured field capture, referrals and community care follow-through.',
    highlights: [
      'Field-friendly data capture for outreach workers',
      'Care referral tracking between community and clinic',
      'Actionable visibility for public health programmes',
    ],
    interestOption: 'Healthcare technology',
    mark: 'CH',
    color: 'product-teal',
  },
  {
    name: 'Property & Estate',
    category: 'Property & estate management',
    sector: 'property',
    description: 'Digital operations for estates, residential units and commercial properties.',
    summary:
      'Property & Estate helps property managers, estate associations and landlords oversee units, leases, service charges, visitor access and maintenance in one place.',
    highlights: [
      'Centralised property, unit, lease and resident directory',
      'Automated service-charge invoicing, dues and payment tracking',
      'Maintenance ticketing, facility logs and estate communication',
    ],
    interestOption: 'Property & estate management',
    mark: 'PE',
    color: 'product-indigo',
  },
];

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'ecosystem', label: 'Our products' },
  { id: 'approach', label: 'Our approach' },
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="IndigoWave Technologies home">
      <span className="brand-symbol" aria-hidden="true">
        <img src="/logo.png" alt="" className="brand-symbol-img" />
      </span>
      <span className="brand-copy">
        <strong>indigowave</strong>
        <small>TECHNOLOGIES LTD.</small>
      </span>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedSector, setSelectedSector] = useState<SectorId>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [interest, setInterest] = useState('');
  const [formStatus, setFormStatus] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'solutions', 'ecosystem', 'approach', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setActiveProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!activeProduct) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeProduct]);

  const filteredProducts =
    selectedSector === 'all'
      ? products
      : products.filter((p) => p.sector === selectedSector);

  const handleSolutionExplore = (sector: Exclude<SectorId, 'all'>) => {
    setSelectedSector(sector);
    const el = document.getElementById('ecosystem');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDiscussProduct = (product: Product) => {
    setInterest(product.interestOption);
    setActiveProduct(null);
    setFormStatus('');
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@indigowave.africa');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = 'mailto:hello@indigowave.africa';
    }
  };

  const submitContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Website enquiry: ${data.get('interest')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nOrganisation: ${data.get('organisation')}\nArea of interest: ${data.get('interest')}\n\n${data.get('message')}`
    );
    window.location.href = `mailto:hello@indigowave.africa?subject=${subject}&body=${body}`;
    setFormStatus('Your email app should open with your enquiry ready to send.');
  };

  return (
    <div className="site-shell">
      <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
        <div className="container nav-wrap">
          <Brand />
          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                className={activeSection === item.id ? 'is-active' : ''}
              >
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let's talk <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      {menuOpen && (
        <div className="nav-backdrop" onClick={closeMenu} aria-hidden="true" />
      )}

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow glow-one" aria-hidden="true" />
          <div className="hero-glow glow-two" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow light">
                <span className="eyebrow-dot" />
                AFRICAN TECHNOLOGY. REAL-WORLD IMPACT.
              </div>
              <h1>
                Technology for
                <br />
                <em>a connected</em> Africa.
              </h1>
              <p className="hero-lede">
                We build digital platforms that help people thrive, businesses grow and
                essential services work better.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#solutions">
                  Explore our solutions <ArrowUpRight size={17} />
                </a>
                <a className="text-link light-link" href="#about">
                  Discover IndigoWave <ArrowRight size={17} />
                </a>
              </div>
              <div className="hero-footnote">
                <Globe2 size={16} />
                <span>Built with African realities in mind. Designed for lasting impact.</span>
              </div>
            </div>

            <div
              className="hero-art"
              aria-label="Abstract IndigoWave digital network illustration"
            >
              <svg
                className="hero-network-lines"
                viewBox="0 0 520 460"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="260"
                  cy="230"
                  rx="215"
                  ry="135"
                  stroke="rgba(149,160,255,0.22)"
                  strokeWidth="1"
                  transform="rotate(-24 260 230)"
                />
                <ellipse
                  cx="260"
                  cy="230"
                  rx="235"
                  ry="148"
                  stroke="rgba(149,160,255,0.16)"
                  strokeWidth="1"
                  transform="rotate(32 260 230)"
                />
                <circle
                  cx="260"
                  cy="230"
                  r="158"
                  stroke="rgba(149,160,255,0.18)"
                  strokeWidth="1"
                  strokeDasharray="5 7"
                />
                <path
                  d="M260 230 L118 96 M260 230 L404 148 M260 230 L112 342 M260 230 L398 372"
                  stroke="url(#pulseGrad)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <defs>
                  <linearGradient id="pulseGrad" x1="112" y1="96" x2="404" y2="372">
                    <stop offset="0%" stopColor="#8794ff" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#5ecad6" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#8794ff" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="orbit-core">
                <div className="core-mark" aria-hidden="true">
                  <span />
                </div>
                <small>
                  CONNECTED
                  <br />
                  POSSIBILITIES
                </small>
              </div>

              <a
                href="#solutions"
                onClick={() => setSelectedSector('healthcare')}
                className="float-card card-health"
              >
                <span className="float-icon">
                  <HeartPulse size={18} />
                </span>
                <span>
                  <b>HealthTech</b>
                  <small>Better connected care</small>
                </span>
              </a>

              <a
                href="#solutions"
                onClick={() => setSelectedSector('finance')}
                className="float-card card-finance"
              >
                <span className="float-icon">
                  <Wallet size={18} />
                </span>
                <span>
                  <b>FinTech</b>
                  <small>Inclusive finance</small>
                </span>
              </a>

              <a
                href="#solutions"
                onClick={() => setSelectedSector('civic')}
                className="float-card card-civic"
              >
                <span className="float-icon">
                  <Vote size={18} />
                </span>
                <span>
                  <b>CivicTech</b>
                  <small>Stronger accountability</small>
                </span>
              </a>

              <a
                href="#solutions"
                onClick={() => setSelectedSector('mobility')}
                className="float-card card-mobility"
              >
                <span className="float-icon">
                  <Truck size={18} />
                </span>
                <span>
                  <b>Mobility</b>
                  <small>Seamless movement</small>
                </span>
              </a>

              <div className="art-caption">
                IDEAS INTO
                <br />
                <strong>REAL-WORLD IMPACT</strong>
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>OUR FOCUS</span>
            <div className="focus-pillars">
              People <i /> Businesses <i /> Institutions <i /> Communities
            </div>
            <a className="scroll-note" href="#about">
              SCROLL TO EXPLORE ↓
            </a>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="container intro-layout">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" /> WHO WE ARE
              </div>
              <h2>
                We turn complex challenges into <em>meaningful technology.</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                IndigoWave Technologies Ltd. is a digital solutions company building
                platforms across healthcare, financial inclusion, education, civic
                innovation, commerce, mobility and enterprise operations.
              </p>
              <p>
                We bring together technology, practical thinking and a deep understanding
                of the environments our solutions serve — creating products designed to
                make a measurable difference.
              </p>
              <a className="text-link" href="#approach">
                What guides our work <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="container value-strip">
            <div className="value-item">
              <span>01</span>
              <div>
                <b>Purpose-led innovation</b>
                <small>Technology shaped around real needs.</small>
              </div>
            </div>
            <div className="value-item">
              <span>02</span>
              <div>
                <b>Connected ecosystems</b>
                <small>People, processes and information in sync.</small>
              </div>
            </div>
            <div className="value-item">
              <span>03</span>
              <div>
                <b>Built to scale</b>
                <small>Flexible platforms for growing ambitions.</small>
              </div>
            </div>
          </div>
        </section>

        <section className="solutions-section section-pad" id="solutions">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" /> WHAT WE DO
                </div>
                <h2>
                  Technology across
                  <br />
                  <em>the things that matter.</em>
                </h2>
              </div>
              <p>
                From essential services to everyday experiences, our solutions help
                organisations move forward with confidence.
              </p>
            </div>

            <div className="solution-grid">
              {solutions.map((s) => {
                const Icon = s.icon;
                return (
                  <article className="solution-card" key={s.number}>
                    <div className="solution-top">
                      <span className="solution-number">
                        {s.number} / {String(solutions.length).padStart(2, '0')}
                      </span>
                      <span className={`solution-icon ${s.tone}`}>
                        <Icon size={21} />
                      </span>
                    </div>
                    <div className="solution-tag">{s.tag}</div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <div className="solution-footer">
                      <div className="product-chips">
                        {s.products.map((p) => (
                          <span key={p}>{p}</span>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="card-arrow"
                        onClick={() => handleSolutionExplore(s.sector)}
                        aria-label={`View ${s.title} products in ecosystem`}
                        title="Filter matching products"
                      >
                        <ArrowUpRight size={18} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="ecosystem-section section-pad" id="ecosystem">
          <div className="container">
            <div className="section-heading ecosystem-heading">
              <div>
                <div className="eyebrow light">
                  <span className="eyebrow-dot" /> OUR DIGITAL ECOSYSTEM
                </div>
                <h2>
                  Distinct products.
                  <br />
                  <em>One shared ambition.</em>
                </h2>
              </div>
              <p>
                Each product has its own purpose and identity, backed by the innovation
                and technology capabilities of IndigoWave.
              </p>
            </div>

            <div
              className="sector-filter"
              role="tablist"
              aria-label="Filter products by sector"
            >
              {sectorTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedSector === tab.id}
                  className={`filter-pill ${selectedSector === tab.id ? 'active' : ''}`}
                  onClick={() => setSelectedSector(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.map((p) => (
                <button
                  type="button"
                  className="product-card"
                  key={p.name}
                  onClick={() => setActiveProduct(p)}
                >
                  <div className="product-card-top">
                    <div className={`product-mark ${p.color}`}>{p.mark}</div>
                    <span className="product-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div className="product-info">
                    <span>{p.category}</span>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                  </div>
                  <span className="product-more">View overview →</span>
                </button>
              ))}
            </div>

            <div className="ecosystem-note">
              <Layers3 size={18} />
              <span>
                Independent product experiences, united by one technology vision. Select
                any platform to view highlights.
              </span>
            </div>
          </div>
        </section>

        <section className="approach-section section-pad" id="approach">
          <div className="container approach-layout">
            <div className="approach-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> HOW WE THINK
              </div>
              <h2>
                Local understanding.
                <br />
                <em>Big-picture thinking.</em>
              </h2>
              <p>
                Great technology starts with understanding the people and systems it is
                meant to serve. We combine practical insight with thoughtful engineering
                to create solutions that are useful today and ready for tomorrow.
              </p>
              <a className="text-link" href="#contact">
                Build with us <ArrowRight size={17} />
              </a>
            </div>

            <div className="approach-points">
              <div className="approach-point">
                <span className="approach-icon">
                  <ShieldCheck size={20} />
                </span>
                <div>
                  <h3>Trust by design</h3>
                  <p>
                    We value reliability, security and responsible technology at every
                    stage.
                  </p>
                </div>
              </div>
              <div className="approach-point">
                <span className="approach-icon">
                  <Sparkles size={20} />
                </span>
                <div>
                  <h3>Innovation with purpose</h3>
                  <p>
                    We focus on solving meaningful problems, not adding complexity.
                  </p>
                </div>
              </div>
              <div className="approach-point">
                <span className="approach-icon">
                  <Users size={20} />
                </span>
                <div>
                  <h3>People at the centre</h3>
                  <p>
                    We design around the people who use, deliver and benefit from our
                    solutions.
                  </p>
                </div>
              </div>
              <div className="approach-point">
                <span className="approach-icon">
                  <Globe2 size={20} />
                </span>
                <div>
                  <h3>Made to make a difference</h3>
                  <p>
                    We build with the ambition to create lasting value across Africa and
                    beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container cta-inner">
            <div className="cta-orb" aria-hidden="true" />
            <div className="eyebrow light">
              <span className="eyebrow-dot" /> THE NEXT STEP STARTS HERE
            </div>
            <h2>
              Have a challenge
              <br />
              worth <em>solving?</em>
            </h2>
            <p>
              Let's explore how the right technology can move your organisation forward.
            </p>
            <a className="button button-white" href="#contact">
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> GET IN TOUCH
              </div>
              <h2>
                Let's make
                <br />
                <em>progress together.</em>
              </h2>
              <p>
                Tell us what you're working on, what you want to improve or where you see
                an opportunity. We'd love to hear from you.
              </p>

              <div className="contact-cards">
                <div className="contact-detail">
                  <span className="contact-icon">
                    <Mail size={18} />
                  </span>
                  <div className="contact-meta">
                    <small>EMAIL</small>
                    <a href="mailto:hello@indigowave.africa">
                      hello@indigowave.africa
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-detail">
                  <span className="contact-icon">
                    <MapPin size={18} />
                  </span>
                  <div className="contact-meta">
                    <small>LOCATION</small>
                    <b>Nigeria · Serving Africa</b>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-row">
                <label>
                  Your name
                  <input name="name" placeholder="Full name" required />
                </label>
                <label>
                  Work email
                  <input
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                  />
                </label>
              </div>
              <label>
                Organisation <span className="optional">(optional)</span>
                <input
                  name="organisation"
                  placeholder="Company or institution"
                />
              </label>
              <label>
                What would you like to discuss?
                <select
                  name="interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select an area
                  </option>
                  <option value="Healthcare technology">Healthcare technology</option>
                  <option value="Cooperative technology">Cooperative technology</option>
                  <option value="Education technology">Education technology</option>
                  <option value="Election and civic technology">
                    Election and civic technology
                  </option>
                  <option value="Mobility and commerce">Mobility and commerce</option>
                  <option value="HR and enterprise solutions">
                    HR and enterprise solutions
                  </option>
                  <option value="Property & estate management">
                    Property &amp; estate management
                  </option>
                  <option value="Partnership or investment">
                    Partnership or investment
                  </option>
                  <option value="Something else">Something else</option>
                </select>
              </label>
              <label>
                Tell us a little about it
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Share a few details about your project or enquiry..."
                  required
                />
              </label>
              <button className="button button-primary form-submit" type="submit">
                Send an enquiry <ArrowUpRight size={17} />
              </button>
              {formStatus && (
                <p className="form-status" role="status">
                  {formStatus}
                </p>
              )}
              <small className="form-note">
                This form opens your default email application with the details filled
                in.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Brand />
            <p>
              Technology for a connected Africa.
              <br />
              Building digital solutions with purpose.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <b>EXPLORE</b>
              <a href="#about">About us</a>
              <a href="#solutions">Solutions</a>
              <a href="#ecosystem">Our products</a>
              <a href="#approach">Our approach</a>
            </div>
            <div>
              <b>CONNECT</b>
              <a href="#contact">Contact</a>
              <a href="mailto:hello@indigowave.africa">Email us</a>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} IndigoWave Technologies Ltd. All rights
            reserved.
          </span>
          <span>Built for possibility. Designed for impact.</span>
        </div>
      </footer>

      {activeProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProduct(null)}
          role="presentation"
        >
          <div
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-title-group">
                <div className={`product-mark ${activeProduct.color}`}>
                  {activeProduct.mark}
                </div>
                <div>
                  <span className="modal-category">{activeProduct.category}</span>
                  <h3 id="modal-product-title">{activeProduct.name}</h3>
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product overview"
              >
                <X size={19} />
              </button>
            </div>
            <p className="modal-summary">{activeProduct.summary}</p>
            <div className="modal-highlights">
              <h4>Key capabilities</h4>
              <ul>
                {activeProduct.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => handleDiscussProduct(activeProduct)}
              >
                Discuss {activeProduct.name} <ArrowUpRight size={17} />
              </button>
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setActiveProduct(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
