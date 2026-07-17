'use client';

import { useState } from 'react';
import { Activity, BarChart3, Building2, Cpu, Globe2, Mail, MapPin, Menu, Radio, ShieldCheck, X } from 'lucide-react';
import { content, contact, navItems, products, technologies, type Lang } from '@/data/siteContent';

export default function Home() {
  const [lang, setLang] = useState<Lang>('zh');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="site-shell">
      <header className="navbar">
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Home">
            <span className="brand-mark"><Radio size={21} /></span>
            <span>
              <strong>{t.brand}</strong>
              <small>{lang === 'zh' ? '瑞玛思特测控科技' : 'Test & Measurement Technology'}</small>
            </span>
          </button>

          <nav className="desktop-nav">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)}>{item.label[lang]}</button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="lang-btn" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}>
              {lang === 'zh' ? 'EN' : '中文'}
            </button>
            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-nav">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)}>{item.label[lang]}</button>
            ))}
          </div>
        )}
      </header>

      <section id="home" className="hero section">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.tagline}</p>
            <h1>{t.heroTitle}</h1>
            <p className="hero-text">{t.heroText}</p>
            <div className="hero-buttons">
              <button className="primary" onClick={() => scrollTo('products')}>{t.primaryCta}</button>
              <button className="secondary" onClick={() => scrollTo('contact')}>{t.secondaryCta}</button>
            </div>
          </div>
          <div className="hero-card" aria-label="Technology dashboard visual">
            <div className="dashboard-top">
              <span>{lang === 'zh' ? '智能测控平台' : 'Intelligent Test Platform'}</span>
              <b>{lang === 'zh' ? '运行中' : 'Online'}</b>
            </div>
            <div className="signal-card"><Activity /><span>Signal Integrity</span><strong>98.7%</strong></div>
            <div className="bar-lines">
              {[82, 94, 68, 88].map((v, i) => <div key={i}><span style={{ width: `${v}%` }} /></div>)}
            </div>
            <div className="mini-grid">
              {t.stats.map(([num, label]) => <div key={num}><strong>{num}</strong><span>{label}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section container two-col">
        <div>
          <p className="kicker"><Building2 size={18} /> {lang === 'zh' ? '公司概览' : 'Company Overview'}</p>
          <h2>{t.aboutTitle}</h2>
        </div>
        <p className="large-text">{t.aboutText}</p>
      </section>

      <section id="technology" className="section soft-bg">
        <div className="container">
          <div className="section-heading">
            <p className="kicker"><Cpu size={18} /> Technology</p>
            <h2>{t.techTitle}</h2>
            <p>{t.techSubtitle}</p>
          </div>
          <div className="card-grid four">
            {technologies[lang].map((item) => (
              <article className="info-card" key={item.title}>
                <ShieldCheck />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="section container">
        <div className="section-heading left">
          <p className="kicker"><BarChart3 size={18} /> Solutions</p>
          <h2>{t.productsTitle}</h2>
        </div>
        <div className="card-grid three">
          {products[lang].map((item) => (
            <article className="solution-card" key={item.title}>
              <div className="icon-circle"><Radio /></div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="ir" className="section soft-bg">
        <div className="container ir-box">
          <div>
            <p className="kicker"><Globe2 size={18} /> IR</p>
            <h2>{t.irTitle}</h2>
          </div>
          <p>{t.irText}</p>
        </div>
      </section>

      <section id="contact" className="section container contact-section">
        <div className="section-heading left">
          <p className="kicker"><Mail size={18} /> Contact</p>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
        </div>
        <div className="contact-grid">
          <div className="contact-card"><Mail /><strong>Email</strong><span>{contact.email}</span></div>
          <div className="contact-card"><Radio /><strong>Phone</strong><span>{contact.phone}</span></div>
          <div className="contact-card"><MapPin /><strong>{lang === 'zh' ? '地址' : 'Address'}</strong><span>{lang === 'zh' ? contact.addressZh : contact.addressEn}</span></div>
        </div>
      </section>

      <footer className="footer"><div className="container">{t.footer}</div></footer>
    </main>
  );
}
