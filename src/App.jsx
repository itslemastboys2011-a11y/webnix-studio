import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu, X, ArrowUpRight, Code2, ShoppingBag,
  LayoutDashboard, Gamepad2, Sparkles, ShieldCheck,
  Zap, Globe, Check, ChevronRight
} from 'lucide-react';

const services = [
  { icon: Code2, title: 'Business Websites', desc: 'Professional websites that establish your brand and build customer trust.' },
  { icon: ShoppingBag, title: 'E-Commerce', desc: 'Modern online stores with product displays and shopping experiences.' },
  { icon: LayoutDashboard, title: 'Admin Dashboards', desc: 'Powerful dashboard interfaces for managing your digital business.' },
  { icon: Gamepad2, title: 'Gaming Websites', desc: 'Premium gaming, community and esports website experiences.' },
  { icon: Sparkles, title: 'UI / UX Design', desc: 'Beautiful interfaces designed around your visitors and customers.' },
  { icon: ShieldCheck, title: 'Website Maintenance', desc: 'Updates, improvements, bug fixes and ongoing website support.' }
];

const projects = [
  { name: 'NEXORA', type: 'BUSINESS WEBSITE', desc: 'A futuristic digital business experience.' },
  { name: 'LUXORA', type: 'E-COMMERCE CONCEPT', desc: 'An elegant luxury shopping experience.' },
  { name: 'VOID ARENA', type: 'GAMING CONCEPT', desc: 'A bold gaming community platform.' }
];

const plans = [
  { name: 'Starter', price: '₹999', desc: 'For individuals and small projects.', features: ['Modern landing page', 'Responsive design', 'Basic animations', 'Contact section'] },
  { name: 'Professional', price: '₹2,499', desc: 'For growing brands and businesses.', features: ['Multi-section website', 'Premium UI design', 'Advanced animations', 'Contact integration', 'Basic SEO setup'], popular: true },
  { name: 'Business', price: '₹4,999', desc: 'For businesses needing more features.', features: ['Custom website design', 'Multiple pages', 'Advanced UI / UX', 'Dashboard interface concept', 'Priority support'] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="container">
        <nav className="navbar">
          <a className="logo" href="#home">WEBNIX<span> STUDIO.</span></a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#pricing">Pricing</a>
          </div>

          <a className="btn nav-cta" href="#contact">Let's Talk <ArrowUpRight size={17} /></a>

          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-links">
            {['Home', 'Services', 'Portfolio', 'Pricing', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section className="hero container" id="home">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="eyebrow"><Zap size={13} /> DIGITAL EXPERIENCES, REDEFINED</div>
            <h1>Your Vision.<br /><span className="gradient-text">Our Creation.</span></h1>
            <p>We transform ambitious ideas into powerful digital experiences. Discover modern design, creative development and technology built around your vision.</p>
            <div className="hero-actions">
              <a className="btn" href="#portfolio">Explore Our Work <ArrowUpRight size={17} /></a>
              <a className="btn btn-outline" href="#services">Discover Services</a>
            </div>
          </motion.div>
        </section>

        <section className="section container" id="services">
          <div className="section-heading">
            <div className="eyebrow">WHAT WE CREATE</div>
            <h2>Everything Digital.<br /><span className="gradient-text">Made Exceptional.</span></h2>
            <p>Creative solutions to help your ideas stand out.</p>
          </div>

          <div className="cards">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.article className="card" key={service.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <div className="card-icon"><Icon size={23} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="section container" id="portfolio">
          <div className="section-heading">
            <div className="eyebrow">SELECTED CONCEPTS</div>
            <h2>Ideas Into <span className="gradient-text">Experiences.</span></h2>
            <p>Explore our creative website concepts. These are demonstration projects, not client work.</p>
          </div>

          <div className="cards">
            {projects.map((project, i) => (
              <motion.article className="card portfolio-card" key={project.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="demo-label">DEMO CONCEPT / 0{i + 1}</div>
                <h3>{project.name}</h3>
                <p>{project.type} — {project.desc}</p>
                <div style={{ marginTop: 20, color: '#c084fc', fontSize: 13 }}>Concept Preview <ChevronRight size={15} style={{ verticalAlign: 'middle' }} /></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section container" id="pricing">
          <div className="section-heading">
            <div className="eyebrow">SIMPLE PRICING</div>
            <h2>Choose Your <span className="gradient-text">Plan.</span></h2>
            <p>Starting prices for selected website projects. Final quotes depend on requirements.</p>
          </div>

          <div className="cards">
            {plans.map((plan) => (
              <article className="card price-card" key={plan.name} style={plan.popular ? { borderColor: '#a855f7' } : {}}>
                {plan.popular && <div className="demo-label">POPULAR CHOICE</div>}
                <h3>{plan.name}</h3>
                <p>{plan.desc}</p>
                <div className="price">{plan.price}<small> / starting price</small></div>
                <ul>{plan.features.map(feature => <li key={feature}><Check size={14} style={{ verticalAlign: 'middle' }} /> {feature}</li>)}</ul>
                <a className={`btn ${plan.popular ? '' : 'btn-outline'}`} href="#contact">Discuss Project <ArrowUpRight size={16} /></a>
              </article>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: '#9992a9', fontSize: 12, marginTop: 25 }}>Domain, hosting, paid services and ongoing maintenance may cost extra. Confirm the final scope before ordering.</p>
        </section>

        <section className="section container" id="contact">
          <div className="contact-box">
            <div className="eyebrow">HAVE AN IDEA?</div>
            <h2>Let's Build Something <span className="gradient-text">Amazing.</span></h2>
            <p>Your next digital experience starts with a conversation.</p>
            <a className="btn" href="https://discord.com/" target="_blank" rel="noreferrer">Contact Our Team <ArrowUpRight size={17} /></a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <a className="logo" href="#home">WEBNIX<span> STUDIO.</span></a>
          <p>Your Vision. Our Creation. © {new Date().getFullYear()} WEBNIX STUDIO.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
