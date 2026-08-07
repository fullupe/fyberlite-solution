import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Cable,
  Check,
  ChevronRight,
  Code2,
  Compass,
  Menu,
  MessageSquareText,
  Monitor,
  Network,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import networkImage from "@/assets/fyberlite-network.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FYBERLITE I.T SOLUTIONS | Digital Infrastructure" },
      {
        name: "description",
        content:
          "Reliable software, automation, networking, and IT infrastructure for ambitious businesses in Tema, Accra, and beyond.",
      },
      { property: "og:title", content: "FYBERLITE I.T SOLUTIONS | Digital Infrastructure" },
      {
        property: "og:description",
        content:
          "End-to-end technology and IT infrastructure from a trusted team based in Community 5, Tema.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Service = {
  number: string;
  title: string;
  label: string;
  description: string;
  icon: typeof Code2;
};

const services: Service[] = [
  {
    number: "01",
    title: "Web Development",
    label: "Software & App Development",
    description:
      "Turn your business goals into fast, secure, and easy-to-use web experiences. We build purposeful websites and platforms that make your brand easier to find, trust, and choose.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Mobile Apps",
    label: "Software & App Development",
    description:
      "Put your most important customer and business workflows in the palm of your audience’s hand. Our mobile products are designed for useful everyday experiences, not novelty features.",
    icon: Smartphone,
  },
  {
    number: "03",
    title: "Desktop Applications",
    label: "Software & App Development",
    description:
      "We create focused desktop tools for teams that need speed, accuracy, and dependable access to their core operations. Every application is shaped around your processes and working environment.",
    icon: Monitor,
  },
  {
    number: "04",
    title: "Business Automation",
    label: "Intelligent Automation & AI",
    description:
      "Remove repetitive work from your day and give your team more time for decisions that matter. We connect systems and automate practical workflows with clarity, control, and measurable impact.",
    icon: Workflow,
  },
  {
    number: "05",
    title: "Custom AI Chatbots",
    label: "Intelligent Automation & AI",
    description:
      "Give customers and staff an intelligent first point of contact that speaks to your business. Our custom chatbots are grounded in your information and built to be genuinely helpful.",
    icon: Bot,
  },
  {
    number: "06",
    title: "IT Consulting",
    label: "IT Consulting & Advisory",
    description:
      "Make confident technology decisions with an experienced partner at the table. We turn technical complexity into a clear, prioritized roadmap that supports your business direction.",
    icon: Compass,
  },
  {
    number: "07",
    title: "Data Center Solutions",
    label: "Infrastructure & Network Engineering",
    description:
      "Build the dependable foundation your systems need to perform. From planning to implementation, we help you create data center environments that are organized, resilient, and ready to grow.",
    icon: ServerCog,
  },
  {
    number: "08",
    title: "Networking & Cabling",
    label: "Infrastructure & Network Engineering",
    description:
      "Keep your physical and digital infrastructure connected, tidy, and dependable. We provide networking, structured cabling, and ongoing maintenance for workplaces that cannot afford avoidable downtime.",
    icon: Cable,
  },
];

const reasons = [
  "Tema-based, close to your operation",
  "One partner for software and infrastructure",
  "Solutions built around your real priorities",
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="site-container header-inner">
          <a className="brand" href="#top" aria-label="FYBERLITE I.T SOLUTIONS home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-name">FYBERLITE <em>I.T SOLUTIONS</em></span>
          </a>

          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#approach" onClick={closeMenu}>Our approach</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>

          <Button asChild className="header-cta">
            <a href="#contact">Book a consultation <ArrowUpRight /></a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <img className="hero-image" src={networkImage} alt="Organized fiber optic cabling in a data center rack" width={1920} height={1200} />
        <div className="hero-vignette" />
        <div className="site-container hero-content">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> Technology, engineered for progress</p>
            <h1 id="hero-title">Build what’s next.<br /><span>Run it reliably.</span></h1>
            <p className="hero-subtitle">End-to-end digital solutions and IT infrastructure for businesses ready to work smarter, scale confidently, and stay connected.</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="signal-button">
                <a href="#contact">Start a conversation <ArrowUpRight /></a>
              </Button>
              <a className="text-link light-link" href="#services">Explore our services <ArrowDown /></a>
            </div>
          </div>
          <div className="hero-aside">
            <p className="hero-aside-label">Based in Tema. Built for beyond.</p>
            <p>From software to server rooms, we make technology work harder for your business.</p>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true"><span>Scroll to explore</span><span className="scroll-rule" /></div>
      </section>

      <section className="trust-bar" aria-label="Why choose FYBERLITE">
        <div className="site-container trust-grid">
          <div className="trust-intro"><span className="status-dot" /> Why FYBERLITE</div>
          {reasons.map((reason, index) => (
            <div className="trust-item" key={reason}><span>0{index + 1}</span>{reason}</div>
          ))}
        </div>
      </section>

      <section className="services-section section-pad" id="services" aria-labelledby="services-title">
        <div className="site-container">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> What we do</p>
              <h2 id="services-title">Technology that<br /><span>moves business forward.</span></h2>
            </div>
            <p className="heading-note">One capable team across the digital and physical systems your business depends on.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-top"><span className="service-number">{service.number}</span><Icon aria-hidden="true" /></div>
                  <p className="service-label">{service.label}</p>
                  <h3>{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <span className="service-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="approach-section" id="approach" aria-labelledby="approach-title">
        <div className="site-container approach-grid">
          <div className="approach-art" aria-hidden="true">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><Sparkles /></div>
            <span className="art-label label-one">CONNECT</span><span className="art-label label-two">AUTOMATE</span><span className="art-label label-three">GROW</span>
          </div>
          <div className="approach-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Our approach</p>
            <h2 id="approach-title">Less friction.<br /><span>More momentum.</span></h2>
            <p className="large-copy">The best technology is the kind that quietly makes everything else work better. We start with your priorities, map the right solution, and stay close through delivery and beyond.</p>
            <div className="approach-list">
              <div><span className="check-icon"><Check /></span><p><strong>Listen first.</strong> We understand your operation before recommending a solution.</p></div>
              <div><span className="check-icon"><Check /></span><p><strong>Build with purpose.</strong> We choose the right level of technology for the job, without unnecessary complexity.</p></div>
              <div><span className="check-icon"><Check /></span><p><strong>Stay accountable.</strong> We are here for the handover, the maintenance, and what comes next.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="about" aria-labelledby="about-title">
        <div className="site-container about-grid">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> About FYBERLITE</p>
            <h2 id="about-title">A local partner<br /><span>with a wider view.</span></h2>
          </div>
          <div className="about-copy">
            <p className="large-copy">FYBERLITE I.T SOLUTIONS is a full-service technology and IT infrastructure company based in Community 5, Tema. We help ambitious businesses turn technology from an overhead into an advantage.</p>
            <p>Our technical capability spans the complete picture: building software people want to use, automating the work that slows teams down, and engineering the networks and data environments that keep operations moving. You get the depth of a specialist and the clarity of one accountable partner.</p>
            <a className="text-link dark-link" href="#contact">Talk to our team <ChevronRight /></a>
          </div>
        </div>
      </section>

      <section className="authority-section" aria-labelledby="authority-title">
        <div className="site-container authority-grid">
          <div className="authority-main">
            <p className="eyebrow"><span className="eyebrow-line" /> Close to the work</p>
            <h2 id="authority-title">From Tema to<br /><span>everywhere you operate.</span></h2>
          </div>
          <div className="authority-copy">
            <p>Businesses in Tema, Greater Accra, and beyond trust FYBERLITE because we understand that digital transformation is never only digital.</p>
            <p>It is the app your customer uses, the automation your team relies on, the network your facility cannot lose, and the data center that keeps your operation ready. We bring those pieces together with practical local knowledge, responsive support, and an end-to-end view.</p>
            <div className="authority-proof"><ShieldCheck /><span>Digital systems + physical infrastructure<br /><strong>One reliable technology partner</strong></span></div>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
        <div className="site-container contact-grid">
          <div className="contact-intro">
            <p className="eyebrow"><span className="eyebrow-line" /> Let’s make it work</p>
            <h2 id="contact-title">Ready for a<br /><span>better way forward?</span></h2>
            <p>Book a free initial IT consultation. Tell us what you are building, improving, or trying to solve, and we’ll help you see the next step clearly.</p>
            <div className="contact-address"><span className="address-pin"><Network /></span><div><span>Find us</span><strong>Community 5, Tema Metropolitan<br />Greater Accra Region, Ghana <br/> Tel: +233 24 2261 979</strong></div></div>
          </div>
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="form-success" role="status"><span className="success-icon"><Check /></span><h3>Your message is on its way.</h3><p>Thank you for reaching out. The FYBERLITE team will be in touch to arrange your free initial consultation.</p><Button type="button" variant="outline" onClick={() => setSubmitted(false)}>Send another message</Button></div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-heading"><span>01 / Start here</span><p>Tell us a little about your needs.</p></div>
                <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
                <label>Work email<input name="email" type="email" placeholder="you@company.com" required /></label>
                <label>What can we help with?<textarea name="message" placeholder="A new website, network maintenance, a process to automate..." rows={4} required /></label>
                <Button type="submit" size="lg" className="signal-button form-submit">Request a free consultation <ArrowUpRight /></Button>
                <p className="form-note"><MessageSquareText /> No hard sell. Just a useful first conversation.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-container footer-top">
          <a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true"><span /></span><span className="brand-name">FYBERLITE <em>I.T SOLUTIONS</em></span></a>
          <p>Technology, engineered for progress.</p>
          <a className="footer-back" href="#top">Back to top <ArrowUpRight /></a>
        </div>
        <div className="site-container footer-bottom"><span>© {new Date().getFullYear()} FYBERLITE I.T SOLUTIONS</span><span>Community 5 · Tema · Ghana</span><span>Software · Automation · Infrastructure</span></div>
      </footer>
    </main>
  );
}
