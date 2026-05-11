import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

  :root {
    --agri-green: #2E7D32;
    --agri-green-light: #43A047;
    --agri-green-dark: #1B5E20;
    --agri-yellow: #FBC02D;
    --agri-yellow-light: #FDD835;
    --agri-white: #FFFFFF;
    --agri-black: #121212;
    --agri-gray: #F5F5F0;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--agri-white);
    color: var(--agri-black);
    overflow-x: hidden;
  }

  .app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  /* ── HEADER ── */
  .header {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(46,125,50,0.15);
    padding: 0 6%;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
  }

  .logo-mark {
    width: 36px;
    height: 36px;
    background: var(--agri-green);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
  }

  .logo-text {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--agri-green);
    letter-spacing: -0.5px;
  }

  .nav {
    display: flex;
    align-items: center;
    gap: 32px;
  }

  .nav-link {
    font-size: 0.9rem;
    font-weight: 500;
    color: rgba(18,18,18,0.6);
    text-decoration: none;
    transition: color 0.2s;
    cursor: pointer;
  }

  .nav-link:hover { color: var(--agri-green); }

  .btn-primary {
    background: var(--agri-yellow);
    color: var(--agri-black);
    padding: 10px 22px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.3px;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    text-transform: uppercase;
  }

  .btn-primary:hover {
    background: var(--agri-yellow-light);
    transform: translateY(-1px);
  }

  /* ── HERO ── */
  .hero {
    position: relative;
    min-height: calc(100vh - 72px);
    display: flex;
    align-items: center;
    overflow: hidden;
    background: var(--agri-white);
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(46,125,50,0.06) 1.5px, transparent 1.5px);
    background-size: 28px 28px;
    pointer-events: none;
  }

  .hero-blob {
    position: absolute;
    right: -100px;
    top: 50%;
    transform: translateY(-50%);
    width: 600px;
    height: 600px;
    border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%;
    background: linear-gradient(135deg, rgba(46,125,50,0.08) 0%, rgba(251,192,45,0.1) 100%);
    pointer-events: none;
  }

  .hero-inner {
    position: relative;
    width: 100%;
    padding: 80px 6%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }

  .hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(46,125,50,0.08);
    color: var(--agri-green-dark);
    padding: 6px 14px;
    border-radius: 100px;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.5px;
    margin-bottom: 24px;
    border: 1px solid rgba(46,125,50,0.2);
  }

  .hero-tag::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--agri-green);
    border-radius: 50%;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-size: 3.8rem;
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -2px;
    color: var(--agri-black);
    margin-bottom: 24px;
  }

  .hero-title .accent {
    color: var(--agri-green);
    position: relative;
    display: inline-block;
  }

  .hero-title .accent::after {
    content: '';
    position: absolute;
    bottom: 4px;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--agri-yellow);
    border-radius: 2px;
    transform: scaleX(0);
    transform-origin: left;
    animation: underlineIn 0.8s 0.4s forwards;
  }

  @keyframes underlineIn {
    to { transform: scaleX(1); }
  }

  .hero-desc {
    font-size: 1.1rem;
    color: rgba(18,18,18,0.6);
    line-height: 1.7;
    max-width: 460px;
    margin-bottom: 40px;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }

  .btn-hero {
    background: var(--agri-green);
    color: var(--agri-white);
    padding: 16px 36px;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    border: 2px solid var(--agri-green);
    cursor: pointer;
    transition: all 0.25s;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .btn-hero:hover {
    background: var(--agri-green-dark);
    border-color: var(--agri-green-dark);
    transform: translateY(-2px);
    box-shadow: 0 12px 32px rgba(46,125,50,0.25);
  }

  .btn-ghost {
    background: transparent;
    color: var(--agri-black);
    font-size: 0.95rem;
    font-weight: 500;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0;
    opacity: 0.6;
    transition: opacity 0.2s;
  }

  .btn-ghost:hover { opacity: 1; }

  .hero-stats {
    display: flex;
    gap: 32px;
    margin-top: 48px;
    padding-top: 32px;
    border-top: 1px solid rgba(0,0,0,0.08);
  }

  .stat-item { }

  .stat-number {
    font-family: 'Syne', sans-serif;
    font-size: 1.8rem;
    font-weight: 800;
    color: var(--agri-green);
    line-height: 1;
  }

  .stat-label {
    font-size: 0.8rem;
    color: rgba(18,18,18,0.5);
    margin-top: 4px;
    font-weight: 500;
  }

  /* ── HERO VISUAL SIDE ── */
  .hero-visual {
    position: relative;
  }

  .dashboard-card {
    background: var(--agri-black);
    border-radius: 20px;
    padding: 28px;
    color: var(--agri-white);
    position: relative;
    overflow: hidden;
  }

  .dashboard-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--agri-green), var(--agri-yellow));
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .card-title-sm {
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.5);
  }

  .card-badge {
    background: rgba(251,192,45,0.15);
    color: var(--agri-yellow);
    padding: 3px 10px;
    border-radius: 100px;
    font-size: 0.75rem;
    font-weight: 600;
  }

  .sensor-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 20px;
  }

  .sensor-item {
    background: rgba(255,255,255,0.05);
    border-radius: 12px;
    padding: 16px;
    border: 1px solid rgba(255,255,255,0.08);
  }

  .sensor-label {
    font-size: 0.72rem;
    color: rgba(255,255,255,0.4);
    font-weight: 500;
    margin-bottom: 6px;
    letter-spacing: 0.5px;
  }

  .sensor-value {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 700;
    color: var(--agri-white);
    line-height: 1;
  }

  .sensor-value span {
    font-size: 0.85rem;
    font-weight: 400;
    color: rgba(255,255,255,0.4);
    margin-left: 2px;
  }

  .sensor-bar {
    height: 3px;
    background: rgba(255,255,255,0.08);
    border-radius: 2px;
    margin-top: 10px;
    overflow: hidden;
  }

  .sensor-bar-fill {
    height: 100%;
    border-radius: 2px;
    transition: width 1s ease;
  }

  .alert-row {
    background: rgba(46,125,50,0.12);
    border: 1px solid rgba(46,125,50,0.25);
    border-radius: 10px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .alert-dot {
    width: 8px;
    height: 8px;
    background: var(--agri-green-light);
    border-radius: 50%;
    flex-shrink: 0;
    animation: pulse 2s infinite;
  }

  .alert-text {
    font-size: 0.82rem;
    color: rgba(255,255,255,0.7);
  }

  .floating-chip {
    position: absolute;
    background: var(--agri-white);
    border-radius: 12px;
    padding: 12px 16px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.12);
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--agri-black);
    animation: floatUp 3s ease-in-out infinite;
  }

  .chip-1 {
    top: -20px;
    right: 20px;
    animation-delay: 0s;
  }

  .chip-2 {
    bottom: -16px;
    left: -24px;
    animation-delay: 1.5s;
  }

  .chip-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
  }

  @keyframes floatUp {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  /* ── FEATURES ── */
  .features {
    background: var(--agri-black);
    padding: 100px 6%;
  }

  .section-eyebrow {
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--agri-yellow);
    margin-bottom: 16px;
  }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: 2.6rem;
    font-weight: 800;
    color: var(--agri-white);
    letter-spacing: -1px;
    line-height: 1.15;
    max-width: 500px;
    margin-bottom: 60px;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .feature-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 40px 32px;
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
    cursor: default;
  }

  .feature-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--agri-yellow);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  .feature-card:hover {
    background: rgba(255,255,255,0.06);
    border-color: rgba(46,125,50,0.4);
    transform: translateY(-6px);
  }

  .feature-card:hover::before {
    transform: scaleX(1);
  }

  .feature-icon-wrap {
    width: 56px;
    height: 56px;
    background: rgba(255,255,255,0.06);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    margin-bottom: 24px;
    border: 1px solid rgba(255,255,255,0.08);
    transition: background 0.3s;
  }

  .feature-card:hover .feature-icon-wrap {
    background: rgba(46,125,50,0.2);
    border-color: rgba(46,125,50,0.3);
  }

  .feature-name {
    font-family: 'Syne', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--agri-white);
    margin-bottom: 14px;
    letter-spacing: -0.3px;
  }

  .feature-desc {
    font-size: 0.92rem;
    color: rgba(255,255,255,0.5);
    line-height: 1.7;
  }

  .feature-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 24px;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--agri-green-light);
    cursor: pointer;
    transition: gap 0.2s;
  }

  .feature-link:hover { gap: 10px; }

  /* ── HOW IT WORKS ── */
  .how-it-works {
    padding: 100px 6%;
    background: var(--agri-gray);
  }

  .section-header { margin-bottom: 60px; }

  .section-eyebrow-dark {
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--agri-green);
    margin-bottom: 16px;
  }

  .section-title-dark {
    font-family: 'Syne', sans-serif;
    font-size: 2.4rem;
    font-weight: 800;
    color: var(--agri-black);
    letter-spacing: -1px;
    line-height: 1.15;
  }

  .steps-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
    position: relative;
  }

  .steps-grid::before {
    content: '';
    position: absolute;
    top: 28px;
    left: 8%;
    right: 8%;
    height: 2px;
    background: linear-gradient(90deg, var(--agri-green), var(--agri-yellow));
    z-index: 0;
  }

  .step-item {
    text-align: center;
    padding: 0 20px;
    position: relative;
    z-index: 1;
  }

  .step-number {
    width: 56px;
    height: 56px;
    background: var(--agri-white);
    border: 3px solid var(--agri-green);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--agri-green);
    margin: 0 auto 24px;
  }

  .step-item:nth-child(2) .step-number { border-color: var(--agri-green-light); color: var(--agri-green-light); }
  .step-item:nth-child(3) .step-number { border-color: #FBC02D; color: #E5AC00; }
  .step-item:nth-child(4) .step-number { border-color: var(--agri-green-dark); color: var(--agri-green-dark); }

  .step-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: var(--agri-black);
    margin-bottom: 10px;
  }

  .step-desc {
    font-size: 0.85rem;
    color: rgba(18,18,18,0.55);
    line-height: 1.6;
  }

  /* ── CTA BANNER ── */
  .cta-banner {
    background: var(--agri-green);
    padding: 80px 6%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    flex-wrap: wrap;
    position: relative;
    overflow: hidden;
  }

  .cta-banner::before {
    content: '';
    position: absolute;
    right: -60px;
    top: -60px;
    width: 300px;
    height: 300px;
    background: rgba(255,255,255,0.05);
    border-radius: 50%;
    pointer-events: none;
  }

  .cta-banner::after {
    content: '';
    position: absolute;
    left: -40px;
    bottom: -80px;
    width: 260px;
    height: 260px;
    background: rgba(0,0,0,0.08);
    border-radius: 50%;
    pointer-events: none;
  }

  .cta-content { position: relative; z-index: 1; }

  .cta-title {
    font-family: 'Syne', sans-serif;
    font-size: 2.2rem;
    font-weight: 800;
    color: var(--agri-white);
    letter-spacing: -0.8px;
    margin-bottom: 12px;
  }

  .cta-sub {
    font-size: 1rem;
    color: rgba(255,255,255,0.75);
  }

  .btn-cta {
    background: var(--agri-yellow);
    color: var(--agri-black);
    padding: 18px 40px;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 700;
    border: none;
    cursor: pointer;
    transition: all 0.25s;
    white-space: nowrap;
    position: relative;
    z-index: 1;
  }

  .btn-cta:hover {
    background: var(--agri-yellow-light);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  }

  /* ── FOOTER ── */
  .footer {
    background: var(--agri-black);
    padding: 48px 6% 28px;
  }

  .footer-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 40px;
    padding-bottom: 40px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    flex-wrap: wrap;
  }

  .footer-brand { max-width: 280px; }

  .footer-logo {
    font-family: 'Syne', sans-serif;
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--agri-green-light);
    margin-bottom: 12px;
  }

  .footer-tagline {
    font-size: 0.85rem;
    color: rgba(255,255,255,0.4);
    line-height: 1.6;
  }

  .footer-links {
    display: flex;
    gap: 60px;
    flex-wrap: wrap;
  }

  .footer-col h4 {
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.3);
    margin-bottom: 16px;
  }

  .footer-col ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer-col li {
    font-size: 0.88rem;
    color: rgba(255,255,255,0.5);
    cursor: pointer;
    transition: color 0.2s;
  }

  .footer-col li:hover { color: var(--agri-white); }

  .footer-bottom {
    padding-top: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  .footer-copy {
    font-size: 0.82rem;
    color: rgba(255,255,255,0.25);
  }

  .footer-badges {
    display: flex;
    gap: 8px;
  }

  .footer-badge {
    font-size: 0.72rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.3);
    letter-spacing: 0.5px;
  }

  @media (max-width: 768px) {
    .hero-inner { grid-template-columns: 1fr; }
    .hero-title { font-size: 2.6rem; }
    .hero-visual { display: none; }
    .features-grid { grid-template-columns: 1fr; }
    .steps-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
    .steps-grid::before { display: none; }
    .nav { display: none; }
  }
`;

const features = [
  {
    icon: "🌱",
    name: "IoT Farm Sensors",
    desc: "Monitor real-time soil moisture, temperature, and nutrient data right from your fields directly to your device. Alerts when action is needed.",
    link: "Explore sensors"
  },
  {
    icon: "🤖",
    name: "AI Plant Doctor",
    desc: "Upload crop images for instant disease detection and get smart, AI-based planting recommendations tailored to your region and soil type.",
    link: "Try it free"
  },
  {
    icon: "🔗",
    name: "Blockchain Market",
    desc: "Sell directly to agricultural buyers using secure smart contracts for instant, transparent payments. No middlemen, full traceability.",
    link: "View marketplace"
  }
];

const steps = [
  { n: "01", title: "Register Farm", desc: "Set up your farmer profile with field locations and crop details in minutes." },
  { n: "02", title: "Connect Sensors", desc: "Deploy IoT sensors across your field to stream live soil and weather data." },
  { n: "03", title: "Get AI Insights", desc: "Receive actionable recommendations to optimise yield and reduce waste." },
  { n: "04", title: "Sell & Get Paid", desc: "List produce on the blockchain marketplace and receive instant payments." }
];

export default function App() {
  const [moisture, setMoisture] = useState(67);
  const [temp, setTemp] = useState(24);

  useEffect(() => {
    const interval = setInterval(() => {
      setMoisture(prev => Math.min(90, Math.max(40, prev + (Math.random() - 0.5) * 4)));
      setTemp(prev => Math.min(35, Math.max(18, prev + (Math.random() - 0.5) * 1)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* HEADER */}
        <header className="header">
          <div className="logo">
            <div className="logo-mark">🌿</div>
            <span className="logo-text">AgriChain AI</span>
          </div>
          <nav className="nav">
            <span className="nav-link">Features</span>
            <span className="nav-link">How it works</span>
            <span className="nav-link">Marketplace</span>
            <span className="nav-link">About</span>
          </nav>
          <button className="btn-primary">Farmer Portal</button>
        </header>

        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-blob" />
          <div className="hero-inner">
            <div className="hero-left">
              <div className="hero-tag">🇿🇦 Built for South African Farmers</div>
              <h1 className="hero-title">
                Smart Agriculture<br />
                for <span className="accent">South Africa</span>
              </h1>
              <p className="hero-desc">
                Empowering small-scale farmers with AI-driven insights and fair blockchain markets. Join the digital farming revolution and take control of your harvest.
              </p>
              <div className="hero-actions">
                <button className="btn-hero">
                  Access Prototype →
                </button>
                <button className="btn-ghost">
                  ▶ Watch Demo
                </button>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">2,400+</div>
                  <div className="stat-label">Farmers onboarded</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">98%</div>
                  <div className="stat-label">Disease accuracy</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">R1.2M</div>
                  <div className="stat-label">Payments processed</div>
                </div>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="hero-visual">
              <div className="floating-chip chip-1" style={{fontSize:'0.82rem'}}>
                <div className="chip-icon" style={{background:'rgba(46,125,50,0.1)'}}>🌾</div>
                <div>
                  <div style={{fontWeight:700,color:'#121212',fontSize:'0.82rem'}}>Yield forecast</div>
                  <div style={{color:'#2E7D32',fontWeight:700}}>+18% this season</div>
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <span className="card-title-sm">Farm Dashboard</span>
                  <span className="card-badge">● Live</span>
                </div>
                <div className="sensor-grid">
                  <div className="sensor-item">
                    <div className="sensor-label">Soil Moisture</div>
                    <div className="sensor-value">{Math.round(moisture)}<span>%</span></div>
                    <div className="sensor-bar">
                      <div className="sensor-bar-fill" style={{width:`${moisture}%`,background:'#43A047'}} />
                    </div>
                  </div>
                  <div className="sensor-item">
                    <div className="sensor-label">Temperature</div>
                    <div className="sensor-value">{temp.toFixed(1)}<span>°C</span></div>
                    <div className="sensor-bar">
                      <div className="sensor-bar-fill" style={{width:`${(temp/40)*100}%`,background:'#FBC02D'}} />
                    </div>
                  </div>
                  <div className="sensor-item">
                    <div className="sensor-label">Nutrient NPK</div>
                    <div className="sensor-value">82<span>%</span></div>
                    <div className="sensor-bar">
                      <div className="sensor-bar-fill" style={{width:'82%',background:'#43A047'}} />
                    </div>
                  </div>
                  <div className="sensor-item">
                    <div className="sensor-label">Rainfall</div>
                    <div className="sensor-value">14<span>mm</span></div>
                    <div className="sensor-bar">
                      <div className="sensor-bar-fill" style={{width:'35%',background:'#4FC3F7'}} />
                    </div>
                  </div>
                </div>
                <div className="alert-row">
                  <div className="alert-dot" />
                  <div className="alert-text">AI recommends irrigation in Field 3 within 6 hours</div>
                </div>
              </div>

              <div className="floating-chip chip-2" style={{fontSize:'0.82rem'}}>
                <div className="chip-icon" style={{background:'rgba(251,192,45,0.15)'}}>💰</div>
                <div>
                  <div style={{fontWeight:700,color:'#121212',fontSize:'0.82rem'}}>Payment received</div>
                  <div style={{color:'#E5AC00',fontWeight:700}}>R4,200 via blockchain</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features">
          <p className="section-eyebrow">Platform Features</p>
          <h2 className="section-title">Everything a farmer needs, in one place</h2>
          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.name}>
                <div className="feature-icon-wrap">{f.icon}</div>
                <h3 className="feature-name">{f.name}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-link">{f.link} →</div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-it-works">
          <div className="section-header">
            <p className="section-eyebrow-dark">How it works</p>
            <h2 className="section-title-dark">Up and running in four steps</h2>
          </div>
          <div className="steps-grid">
            {steps.map((s) => (
              <div className="step-item" key={s.n}>
                <div className="step-number">{s.n}</div>
                <h4 className="step-title">{s.title}</h4>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="cta-banner">
          <div className="cta-content">
            <h2 className="cta-title">Ready to grow smarter?</h2>
            <p className="cta-sub">Join thousands of South African farmers already using AgriChain AI.</p>
          </div>
          <button className="btn-cta">Access Prototype →</button>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">AgriChain AI</div>
              <p className="footer-tagline">Empowering small-scale farmers across South Africa with intelligent tools and fair digital markets.</p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Product</h4>
                <ul>
                  <li>IoT Sensors</li>
                  <li>AI Plant Doctor</li>
                  <li>Blockchain Market</li>
                  <li>Analytics</li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                <ul>
                  <li>About</li>
                  <li>Careers</li>
                  <li>Press</li>
                  <li>Contact</li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Support</h4>
                <ul>
                  <li>Documentation</li>
                  <li>Help Centre</li>
                  <li>Community</li>
                  <li>Status</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">© 2026 Innovation Lab — AgriChain AI. All rights reserved.</p>
            <div className="footer-badges">
              <span className="footer-badge">Privacy</span>
              <span className="footer-badge">Terms</span>
              <span className="footer-badge">Cookies</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}