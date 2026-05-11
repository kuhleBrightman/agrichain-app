import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

:root {
  --green: #2E7D32;
  --green-l: #43A047;
  --green-d: #1B5E20;
  --yellow: #FBC02D;
  --yellow-l: #FDD835;
  --white: #FFFFFF;
  --black: #121212;
  --gray: #F5F5F0;
  --gray2: #EBEBЕ5;
  --muted: rgba(18,18,18,0.55);
  --border: rgba(0,0,0,0.08);
  --card-dark: rgba(255,255,255,0.04);
  --border-dark: rgba(255,255,255,0.09);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--white);
  color: var(--black);
  overflow-x: hidden;
  line-height: 1.6;
}

/* SCROLLBAR */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(46,125,50,0.3); border-radius: 3px; }

/* TYPOGRAPHY */
.syne { font-family: 'Syne', sans-serif; }

/* SHARED BUTTONS */
.btn-green {
  background: var(--green);
  color: var(--white);
  border: 2px solid var(--green);
  padding: 14px 32px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.22s;
  display: inline-flex; align-items: center; gap: 8px;
}
.btn-green:hover { background: var(--green-d); border-color: var(--green-d); transform: translateY(-2px); box-shadow: 0 10px 28px rgba(46,125,50,0.22); }

.btn-yellow {
  background: var(--yellow);
  color: var(--black);
  border: none;
  padding: 14px 32px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.22s;
}
.btn-yellow:hover { background: var(--yellow-l); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.15); }

.btn-ghost-dark {
  background: transparent;
  color: rgba(255,255,255,0.55);
  border: 1px solid rgba(255,255,255,0.15);
  padding: 13px 28px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.22s;
}
.btn-ghost-dark:hover { color: var(--white); border-color: rgba(255,255,255,0.4); }

/* NAV */
.nav-bar {
  position: sticky; top: 0; z-index: 200;
  background: rgba(255,255,255,0.93);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(46,125,50,0.12);
  padding: 0 6%;
  height: 68px;
  display: flex; align-items: center; justify-content: space-between;
}
.nav-logo {
  display: flex; align-items: center; gap: 10px;
  cursor: pointer;
  text-decoration: none;
}
.nav-logo-mark {
  width: 34px; height: 34px;
  background: var(--green);
  border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font-size: 17px;
}
.nav-logo-text {
  font-family: 'Syne', sans-serif;
  font-size: 1.35rem; font-weight: 800;
  color: var(--green); letter-spacing: -0.5px;
}
.nav-links {
  display: flex; align-items: center; gap: 28px;
}
.nav-link {
  font-size: 0.88rem; font-weight: 500;
  color: rgba(18,18,18,0.55);
  cursor: pointer;
  transition: color 0.18s;
  border: none; background: none;
}
.nav-link:hover, .nav-link.active { color: var(--green); }
.nav-link.active { font-weight: 600; }
.nav-cta {
  background: var(--yellow);
  color: var(--black);
  padding: 9px 20px;
  border-radius: 8px;
  font-size: 0.82rem; font-weight: 700;
  border: none; cursor: pointer;
  text-transform: uppercase; letter-spacing: 0.4px;
  transition: all 0.2s;
}
.nav-cta:hover { background: var(--yellow-l); }

/* SECTION LABELS */
.eyebrow-green { font-size: 0.75rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--green); margin-bottom: 14px; }
.eyebrow-yellow { font-size: 0.75rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--yellow); margin-bottom: 14px; }
.section-h { font-family: 'Syne', sans-serif; font-weight: 800; letter-spacing: -1px; line-height: 1.12; }

/* FOOTER */
.footer {
  background: var(--black);
  padding: 56px 6% 28px;
}
.footer-top {
  display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; flex-wrap: wrap;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
}
.footer-brand-logo { font-family: 'Syne', sans-serif; font-size: 1.25rem; font-weight: 800; color: var(--green-l); margin-bottom: 10px; }
.footer-tagline { font-size: 0.83rem; color: rgba(255,255,255,0.38); line-height: 1.65; max-width: 260px; }
.footer-cols { display: flex; gap: 56px; flex-wrap: wrap; }
.footer-col h4 { font-size: 0.73rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(255,255,255,0.28); margin-bottom: 14px; }
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 9px; }
.footer-col li { font-size: 0.86rem; color: rgba(255,255,255,0.45); cursor: pointer; transition: color 0.18s; }
.footer-col li:hover { color: var(--white); }
.footer-bottom { padding-top: 22px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
.footer-copy { font-size: 0.8rem; color: rgba(255,255,255,0.22); }
.footer-badges { display: flex; gap: 7px; }
.footer-badge { font-size: 0.7rem; font-weight: 600; padding: 3px 9px; border-radius: 5px; border: 1px solid rgba(255,255,255,0.09); color: rgba(255,255,255,0.28); }

/* ANIMATIONS */
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
@keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes underlineIn { to{transform:scaleX(1)} }
@keyframes spin { to{transform:rotate(360deg)} }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
`;

/* ─────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────── */
function NavBar({ page, setPage }) {
  return (
    <nav className="nav-bar">
      <div className="nav-logo" onClick={() => setPage("home")}>
        <div className="nav-logo-mark">🌿</div>
        <span className="nav-logo-text">AgriChain AI</span>
      </div>
      <div className="nav-links">
        {[["home","Home"],["about","How It Works"],["portal","Farmer Portal"]].map(([id,label]) => (
          <button key={id} className={`nav-link${page===id?" active":""}`} onClick={() => setPage(id)}>{label}</button>
        ))}
      </div>
      <button className="nav-cta" onClick={() => setPage("portal")}>Farmer Portal</button>
    </nav>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand-logo">AgriChain AI</div>
          <p className="footer-tagline">Empowering small-scale farmers across South Africa with intelligent tools and fair digital markets.</p>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li onClick={() => setPage("portal")}>IoT Sensors</li>
              <li onClick={() => setPage("portal")}>AI Plant Doctor</li>
              <li onClick={() => setPage("portal")}>Blockchain Market</li>
              <li onClick={() => setPage("portal")}>Analytics</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li onClick={() => setPage("about")}>About</li>
              <li>Careers</li><li>Press</li><li>Contact</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul><li>Documentation</li><li>Help Centre</li><li>Community</li><li>Status</li></ul>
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
  );
}

/* ─────────────────────────────────────────
   HOME PAGE
───────────────────────────────────────── */
const HOME_CSS = `
.hero {
  position: relative; min-height: calc(100vh - 68px);
  display: flex; align-items: center; overflow: hidden;
  background: var(--white);
}
.hero-bg {
  position: absolute; inset: 0;
  background-image: radial-gradient(rgba(46,125,50,0.065) 1.5px, transparent 1.5px);
  background-size: 28px 28px; pointer-events: none;
}
.hero-blob {
  position: absolute; right: -80px; top: 50%; transform: translateY(-50%);
  width: 560px; height: 560px;
  border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%;
  background: linear-gradient(135deg,rgba(46,125,50,0.07),rgba(251,192,45,0.09));
  pointer-events: none;
}
.hero-inner {
  position: relative; width: 100%; padding: 80px 6%;
  display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
}
.hero-tag {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(46,125,50,0.08); color: var(--green-d);
  padding: 6px 14px; border-radius: 100px;
  font-size: 0.78rem; font-weight: 600; letter-spacing: 0.5px;
  margin-bottom: 22px; border: 1px solid rgba(46,125,50,0.18);
}
.hero-tag::before {
  content:''; width:6px; height:6px; background:var(--green); border-radius:50%;
  animation: pulse 2s infinite;
}
.hero-title {
  font-family:'Syne',sans-serif; font-size: 3.7rem; font-weight:800;
  line-height:1.05; letter-spacing:-2px; color:var(--black); margin-bottom:22px;
  animation: fadeUp 0.7s both;
}
.hero-title .accent { color:var(--green); position:relative; display:inline-block; }
.hero-title .accent::after {
  content:''; position:absolute; bottom:3px; left:0; right:0; height:4px;
  background:var(--yellow); border-radius:2px;
  transform:scaleX(0); transform-origin:left; animation:underlineIn 0.8s 0.5s forwards;
}
.hero-desc { font-size:1.05rem; color:var(--muted); line-height:1.75; max-width:450px; margin-bottom:36px; }
.hero-actions { display:flex; align-items:center; gap:18px; flex-wrap:wrap; }
.hero-stats {
  display:flex; gap:30px; margin-top:44px; padding-top:28px;
  border-top:1px solid var(--border);
}
.stat-num { font-family:'Syne',sans-serif; font-size:1.75rem; font-weight:800; color:var(--green); line-height:1; }
.stat-lbl { font-size:0.78rem; color:rgba(18,18,18,0.45); margin-top:3px; font-weight:500; }

/* DASHBOARD CARD */
.dash-card {
  background:var(--black); border-radius:20px; padding:26px; color:var(--white);
  position:relative; overflow:hidden;
  animation: fadeUp 0.8s 0.2s both;
}
.dash-card::before {
  content:''; position:absolute; top:0;left:0;right:0; height:3px;
  background:linear-gradient(90deg,var(--green),var(--yellow));
}
.dash-hdr { display:flex; justify-content:space-between; align-items:center; margin-bottom:22px; }
.dash-title-sm { font-size:0.76rem; font-weight:600; letter-spacing:1px; text-transform:uppercase; color:rgba(255,255,255,0.45); }
.live-badge { background:rgba(251,192,45,0.14); color:var(--yellow); padding:3px 10px; border-radius:100px; font-size:0.73rem; font-weight:600; }
.sensor-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px; }
.sensor-item { background:rgba(255,255,255,0.05); border-radius:11px; padding:14px; border:1px solid rgba(255,255,255,0.07); }
.sensor-lbl { font-size:0.7rem; color:rgba(255,255,255,0.38); font-weight:500; margin-bottom:5px; letter-spacing:0.5px; }
.sensor-val { font-family:'Syne',sans-serif; font-size:1.55rem; font-weight:700; color:var(--white); line-height:1; }
.sensor-val span { font-size:0.8rem; font-weight:400; color:rgba(255,255,255,0.38); margin-left:2px; }
.sensor-bar { height:3px; background:rgba(255,255,255,0.07); border-radius:2px; margin-top:9px; overflow:hidden; }
.sensor-bar-fill { height:100%; border-radius:2px; transition:width 1.2s ease; }
.alert-row {
  background:rgba(46,125,50,0.11); border:1px solid rgba(46,125,50,0.22);
  border-radius:9px; padding:11px 13px; display:flex; align-items:center; gap:9px;
}
.alert-dot { width:7px; height:7px; background:var(--green-l); border-radius:50%; flex-shrink:0; animation:pulse 2s infinite; }
.alert-txt { font-size:0.8rem; color:rgba(255,255,255,0.65); }
.float-chip {
  position:absolute; background:var(--white); border-radius:11px; padding:11px 15px;
  box-shadow:0 8px 28px rgba(0,0,0,0.11); display:flex; align-items:center; gap:9px;
  font-size:0.8rem; font-weight:600; color:var(--black);
}
.chip-icon { width:30px; height:30px; border-radius:7px; display:flex; align-items:center; justify-content:center; font-size:15px; }

/* FEATURES */
.features-sec { background:var(--black); padding:90px 6%; }
.features-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; margin-top:50px; }
.feat-card {
  background:var(--card-dark); border:1px solid var(--border-dark); border-radius:18px;
  padding:36px 28px; position:relative; overflow:hidden;
  transition:all 0.28s; cursor:default;
}
.feat-card::before {
  content:''; position:absolute; top:0;left:0;right:0; height:2px;
  background:var(--yellow); transform:scaleX(0); transform-origin:left; transition:transform 0.28s;
}
.feat-card:hover { background:rgba(255,255,255,0.06); border-color:rgba(46,125,50,0.35); transform:translateY(-6px); }
.feat-card:hover::before { transform:scaleX(1); }
.feat-icon-wrap {
  width:52px; height:52px; background:rgba(255,255,255,0.06); border-radius:13px;
  display:flex; align-items:center; justify-content:center; font-size:24px;
  margin-bottom:22px; border:1px solid rgba(255,255,255,0.07); transition:background 0.28s;
}
.feat-card:hover .feat-icon-wrap { background:rgba(46,125,50,0.18); border-color:rgba(46,125,50,0.28); }
.feat-name { font-family:'Syne',sans-serif; font-size:1.2rem; font-weight:700; color:var(--white); margin-bottom:12px; letter-spacing:-0.3px; }
.feat-desc { font-size:0.88rem; color:rgba(255,255,255,0.48); line-height:1.7; }
.feat-link { display:inline-flex; align-items:center; gap:5px; margin-top:20px; font-size:0.82rem; font-weight:600; color:var(--green-l); cursor:pointer; transition:gap 0.2s; }
.feat-link:hover { gap:10px; }

/* CTA BAND */
.cta-band {
  background:var(--green); padding:72px 6%;
  display:flex; align-items:center; justify-content:space-between; gap:40px; flex-wrap:wrap;
  position:relative; overflow:hidden;
}
.cta-band::before { content:''; position:absolute; right:-50px; top:-60px; width:280px; height:280px; background:rgba(255,255,255,0.05); border-radius:50%; pointer-events:none; }
.cta-band::after { content:''; position:absolute; left:-40px; bottom:-70px; width:240px; height:240px; background:rgba(0,0,0,0.07); border-radius:50%; pointer-events:none; }
.cta-band-content { position:relative; z-index:1; }
.cta-band-title { font-family:'Syne',sans-serif; font-size:2.1rem; font-weight:800; color:var(--white); letter-spacing:-0.7px; margin-bottom:10px; }
.cta-band-sub { font-size:0.97rem; color:rgba(255,255,255,0.72); }
`;

function HomePage({ setPage }) {
  const [moisture, setMoisture] = useState(67);
  const [temp, setTemp] = useState(24.3);

  useEffect(() => {
    const t = setInterval(() => {
      setMoisture(p => Math.min(90, Math.max(40, p + (Math.random()-0.5)*3)));
      setTemp(p => Math.min(34, Math.max(18, p + (Math.random()-0.5)*0.8)));
    }, 2200);
    return () => clearInterval(t);
  }, []);

  const features = [
    { icon:"🌱", name:"IoT Farm Sensors", desc:"Monitor real-time soil moisture, temperature, and nutrient data right from your fields. Instant alerts when action is needed.", link:"Explore sensors" },
    { icon:"🤖", name:"AI Plant Doctor", desc:"Upload crop images for instant disease detection and AI-based planting recommendations tailored to your region and soil.", link:"Try it free" },
    { icon:"🔗", name:"Blockchain Market", desc:"Sell directly to agricultural buyers using secure smart contracts for instant, transparent payments. No middlemen.", link:"View marketplace" },
  ];

  return (
    <>
      <style>{HOME_CSS}</style>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"/>
        <div className="hero-blob"/>
        <div className="hero-inner">
          <div>
            <div className="hero-tag">🇿🇦 Built for South African Farmers</div>
            <h1 className="hero-title">Smart Agriculture<br/>for <span className="accent">South Africa</span></h1>
            <p className="hero-desc">Empowering small-scale farmers with AI-driven insights and fair blockchain markets. Join the digital farming revolution and take full control of your harvest.</p>
            <div className="hero-actions">
              <button className="btn-green" onClick={() => setPage("portal")}>Access Prototype →</button>
              <button className="btn-ghost-dark" style={{color:"rgba(18,18,18,0.55)",border:"1px solid rgba(0,0,0,0.12)"}} onClick={() => setPage("about")}>▶ How it works</button>
            </div>
            <div className="hero-stats">
              {[["2,400+","Farmers onboarded"],["98%","Disease accuracy"],["R1.2M","Payments processed"]].map(([n,l]) => (
                <div key={l}><div className="stat-num">{n}</div><div className="stat-lbl">{l}</div></div>
              ))}
            </div>
          </div>

          {/* Live dashboard visual */}
          <div style={{position:"relative"}}>
            <div className="float-chip" style={{top:"-18px",right:"16px",animation:"float 3s ease-in-out infinite"}}>
              <div className="chip-icon" style={{background:"rgba(46,125,50,0.1)"}}>🌾</div>
              <div><div style={{fontWeight:700,fontSize:"0.8rem"}}>Yield forecast</div><div style={{color:"var(--green)",fontWeight:700}}>+18% this season</div></div>
            </div>

            <div className="dash-card">
              <div className="dash-hdr">
                <span className="dash-title-sm">Farm Dashboard</span>
                <span className="live-badge">● Live</span>
              </div>
              <div className="sensor-grid">
                {[
                  ["Soil Moisture", Math.round(moisture), "%", `${moisture}%`, "#43A047"],
                  ["Temperature", temp.toFixed(1), "°C", `${(temp/40)*100}%`, "#FBC02D"],
                  ["Nutrient NPK", "82", "%", "82%", "#43A047"],
                  ["Rainfall", "14", "mm", "35%", "#4FC3F7"],
                ].map(([lbl,val,unit,pct,clr]) => (
                  <div className="sensor-item" key={lbl}>
                    <div className="sensor-lbl">{lbl}</div>
                    <div className="sensor-val">{val}<span>{unit}</span></div>
                    <div className="sensor-bar"><div className="sensor-bar-fill" style={{width:pct,background:clr}}/></div>
                  </div>
                ))}
              </div>
              <div className="alert-row">
                <div className="alert-dot"/>
                <div className="alert-txt">AI recommends irrigation in Field 3 within 6 hours</div>
              </div>
            </div>

            <div className="float-chip" style={{bottom:"-14px",left:"-20px",animation:"float 3s 1.5s ease-in-out infinite"}}>
              <div className="chip-icon" style={{background:"rgba(251,192,45,0.14)"}}>💰</div>
              <div><div style={{fontWeight:700,fontSize:"0.8rem"}}>Payment received</div><div style={{color:"#E5AC00",fontWeight:700}}>R4,200 via blockchain</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-sec">
        <p className="eyebrow-yellow">Platform Features</p>
        <h2 className="section-h" style={{fontSize:"2.5rem",color:"var(--white)",maxWidth:"480px"}}>Everything a farmer needs, in one place</h2>
        <div className="features-grid">
          {features.map(f => (
            <div className="feat-card" key={f.name}>
              <div className="feat-icon-wrap">{f.icon}</div>
              <h3 className="feat-name">{f.name}</h3>
              <p className="feat-desc">{f.desc}</p>
              <div className="feat-link" onClick={() => setPage("portal")}>{f.link} →</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="cta-band-content">
          <h2 className="cta-band-title">Ready to grow smarter?</h2>
          <p className="cta-band-sub">Join thousands of South African farmers already using AgriChain AI.</p>
        </div>
        <button className="btn-yellow" onClick={() => setPage("portal")}>Access Prototype →</button>
      </section>
    </>
  );
}

/* ─────────────────────────────────────────
   HOW IT WORKS / ABOUT PAGE
───────────────────────────────────────── */
const ABOUT_CSS = `
.about-hero {
  background: var(--black); padding: 96px 6% 80px;
  position: relative; overflow: hidden;
}
.about-hero::before {
  content:''; position:absolute; inset:0;
  background-image: radial-gradient(rgba(46,125,50,0.12) 1.5px, transparent 1.5px);
  background-size: 28px 28px; pointer-events:none;
}
.about-hero-inner { position:relative; z-index:1; max-width: 680px; }
.about-hero-title { font-family:'Syne',sans-serif; font-size:3.5rem; font-weight:800; letter-spacing:-2px; color:var(--white); line-height:1.08; margin-bottom:22px; }
.about-hero-title .y { color:var(--yellow); }
.about-hero-desc { font-size:1.05rem; color:rgba(255,255,255,0.55); line-height:1.75; max-width:520px; margin-bottom:36px; }

/* MISSION STRIP */
.mission-strip {
  background:var(--yellow); padding:36px 6%;
  display:flex; gap:60px; align-items:center; flex-wrap:wrap;
}
.mission-stat { text-align:center; }
.mission-stat-n { font-family:'Syne',sans-serif; font-size:2.2rem; font-weight:800; color:var(--black); }
.mission-stat-l { font-size:0.82rem; font-weight:600; color:rgba(18,18,18,0.6); margin-top:3px; }

/* STEPS */
.steps-section { padding:90px 6%; background:var(--white); }
.steps-list { display:flex; flex-direction:column; gap:0; margin-top:56px; }
.step-row {
  display:grid; grid-template-columns:80px 3px 1fr; gap:0 28px;
  padding-bottom:52px; position:relative;
}
.step-row:last-child { padding-bottom:0; }
.step-num-col { display:flex; flex-direction:column; align-items:center; }
.step-num-circle {
  width:56px; height:56px; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  font-family:'Syne',sans-serif; font-size:1.05rem; font-weight:800;
  flex-shrink:0; border:2px solid;
}
.step-line { flex:1; width:2px; margin-top:8px; }
.step-content { padding-top:10px; padding-bottom:0; }
.step-title { font-family:'Syne',sans-serif; font-size:1.3rem; font-weight:700; color:var(--black); margin-bottom:10px; letter-spacing:-0.3px; }
.step-desc { font-size:0.92rem; color:var(--muted); line-height:1.72; max-width:560px; }
.step-detail {
  margin-top:16px; background:var(--gray); border-radius:12px; padding:16px 20px;
  display:inline-flex; align-items:center; gap:10px;
  font-size:0.82rem; font-weight:600; color:var(--green-d);
  border:1px solid rgba(46,125,50,0.12);
}

/* TEAM / VALUES */
.values-section { padding:90px 6%; background:var(--gray); }
.values-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; margin-top:50px; }
.value-card {
  background:var(--white); border-radius:16px; padding:32px 26px;
  border:1px solid rgba(0,0,0,0.06); transition:transform 0.22s;
}
.value-card:hover { transform:translateY(-4px); }
.value-icon { font-size:2rem; margin-bottom:16px; }
.value-title { font-family:'Syne',sans-serif; font-size:1.1rem; font-weight:700; color:var(--black); margin-bottom:10px; }
.value-desc { font-size:0.88rem; color:var(--muted); line-height:1.68; }

/* TECH STACK */
.tech-section { padding:90px 6%; background:var(--black); }
.tech-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-top:50px; }
.tech-card {
  background:var(--card-dark); border:1px solid var(--border-dark); border-radius:14px;
  padding:24px 20px; text-align:center; transition:all 0.22s;
}
.tech-card:hover { background:rgba(255,255,255,0.07); border-color:rgba(46,125,50,0.3); }
.tech-icon { font-size:2rem; margin-bottom:12px; }
.tech-name { font-family:'Syne',sans-serif; font-size:0.95rem; font-weight:700; color:var(--white); margin-bottom:6px; }
.tech-desc { font-size:0.78rem; color:rgba(255,255,255,0.42); }

/* PARTNER */
.partner-section { padding:72px 6%; background:var(--green); text-align:center; }
.partner-title { font-family:'Syne',sans-serif; font-size:2rem; font-weight:800; color:var(--white); letter-spacing:-0.6px; margin-bottom:12px; }
.partner-sub { font-size:0.97rem; color:rgba(255,255,255,0.7); margin-bottom:32px; }
`;

const STEPS = [
  { n:"01", title:"Register your farm", desc:"Create your farmer profile in under 5 minutes. Add your farm location, total hectares, crop types, and soil data. Our onboarding wizard guides you every step of the way.", detail:"⚡ Takes less than 5 minutes", c:"var(--green)", bg:"rgba(46,125,50,0.08)", line:"rgba(46,125,50,0.2)" },
  { n:"02", title:"Deploy IoT sensors", desc:"Order our plug-and-play sensor kit. Stake sensors in your field and they instantly begin streaming soil moisture, pH, temperature, and nutrient data to your dashboard.", detail:"📦 Delivered within 3 working days", c:"var(--green-l)", bg:"rgba(67,160,71,0.08)", line:"rgba(67,160,71,0.18)" },
  { n:"03", title:"Receive AI-powered insights", desc:"Our machine learning models analyse your sensor data alongside satellite imagery and regional weather forecasts to generate daily crop health reports and actionable recommendations.", detail:"🧠 Powered by computer vision + LLMs", c:"#E5AC00", bg:"rgba(251,192,45,0.1)", line:"rgba(251,192,45,0.22)" },
  { n:"04", title:"Sell on the blockchain marketplace", desc:"List your produce directly to vetted buyers. Smart contracts automatically release payment upon delivery confirmation — no bank delays, no middlemen, full price transparency.", detail:"🔗 Payments settle in under 2 minutes", c:"var(--green-d)", bg:"rgba(27,94,32,0.07)", line:"rgba(27,94,32,0.18)" },
];

const VALUES = [
  { icon:"🌍", title:"Farmer-first design", desc:"Every feature is co-designed with smallholder farmers in KwaZulu-Natal, Limpopo, and the Western Cape. We solve real problems, not hypothetical ones." },
  { icon:"🔒", title:"Trust & transparency", desc:"Blockchain records every transaction. Farmers and buyers alike can trace produce from seed to sale. No hidden fees, ever." },
  { icon:"⚡", title:"Accessible technology", desc:"Our platform works on entry-level Android phones with limited data. SMS fallback ensures farmers are never cut off from their data." },
];

const TECH = [
  { icon:"📡", name:"LoRaWAN IoT", desc:"Long-range, low-power sensor network" },
  { icon:"🤖", name:"Computer Vision", desc:"Crop disease detection AI" },
  { icon:"⛓️", name:"Ethereum L2", desc:"Fast, low-cost smart contracts" },
  { icon:"🛰️", name:"Satellite Data", desc:"NDVI & soil health mapping" },
];

function AboutPage({ setPage }) {
  return (
    <>
      <style>{ABOUT_CSS}</style>

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <p className="eyebrow-yellow">How It Works & Our Mission</p>
          <h1 className="about-hero-title">Agriculture that <span className="y">works for</span> the farmer</h1>
          <p className="about-hero-desc">AgriChain AI was built in South Africa, for South Africa. We believe that access to precision agriculture technology should not be reserved for large commercial farms. Here's how we make that possible.</p>
          <div style={{display:"flex",gap:"14px",flexWrap:"wrap"}}>
            <button className="btn-yellow" onClick={() => setPage("portal")}>Try the platform</button>
            <button className="btn-ghost-dark" style={{cursor:"default"}}>Watch 2-min overview ▶</button>
          </div>
        </div>
      </section>

      {/* MISSION STRIP */}
      <section className="mission-strip">
        {[["2,400+","Registered farmers"],["9","Provinces covered"],["98%","AI disease accuracy"],["R1.2M","Payments processed"]].map(([n,l]) => (
          <div className="mission-stat" key={l}>
            <div className="mission-stat-n">{n}</div>
            <div className="mission-stat-l">{l}</div>
          </div>
        ))}
        <div style={{marginLeft:"auto",maxWidth:"360px"}}>
          <p style={{fontSize:"0.88rem",fontWeight:600,color:"rgba(18,18,18,0.65)",lineHeight:1.6}}>
            "We want every smallholder farmer in South Africa to have access to the same technology that large commercial farms take for granted."
          </p>
          <p style={{fontSize:"0.8rem",color:"rgba(18,18,18,0.45)",marginTop:"8px",fontWeight:600}}>— AgriChain AI founding team, Durban 2024</p>
        </div>
      </section>

      {/* STEPS */}
      <section className="steps-section">
        <p className="eyebrow-green">The Process</p>
        <h2 className="section-h" style={{fontSize:"2.4rem",maxWidth:"460px"}}>Four steps from signup<br/>to first harvest insight</h2>
        <div className="steps-list">
          {STEPS.map((s, i) => (
            <div className="step-row" key={s.n}>
              <div className="step-num-col">
                <div className="step-num-circle" style={{borderColor:s.c,color:s.c,background:s.bg}}>{s.n}</div>
                {i < STEPS.length-1 && <div className="step-line" style={{background:s.line}}/>}
              </div>
              <div/>
              <div className="step-content">
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
                <div className="step-detail">{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        <p className="eyebrow-green">Our Values</p>
        <h2 className="section-h" style={{fontSize:"2.3rem",maxWidth:"440px"}}>Principles that guide everything we build</h2>
        <div className="values-grid">
          {VALUES.map(v => (
            <div className="value-card" key={v.title}>
              <div className="value-icon">{v.icon}</div>
              <h3 className="value-title">{v.title}</h3>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section className="tech-section">
        <p className="eyebrow-yellow">The Technology</p>
        <h2 className="section-h" style={{fontSize:"2.3rem",color:"var(--white)",maxWidth:"440px"}}>Built on proven, open infrastructure</h2>
        <div className="tech-grid">
          {TECH.map(t => (
            <div className="tech-card" key={t.name}>
              <div className="tech-icon">{t.icon}</div>
              <div className="tech-name">{t.name}</div>
              <div className="tech-desc">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PARTNER CTA */}
      <section className="partner-section">
        <h2 className="partner-title">Want to partner with us?</h2>
        <p className="partner-sub">We work with NGOs, agricultural co-operatives, and government bodies across South Africa.</p>
        <button className="btn-yellow">Get in touch →</button>
      </section>
    </>
  );
}

/* ─────────────────────────────────────────
   FARMER PORTAL (DASHBOARD)
───────────────────────────────────────── */
const PORTAL_CSS = `
.portal-layout { display:flex; min-height:calc(100vh - 68px); }

/* SIDEBAR */
.sidebar {
  width:240px; flex-shrink:0;
  background:var(--black);
  border-right:1px solid rgba(255,255,255,0.06);
  display:flex; flex-direction:column;
  padding:24px 0;
  position:sticky; top:68px; height:calc(100vh - 68px); overflow-y:auto;
}
.sidebar-section { padding:0 16px; margin-bottom:24px; }
.sidebar-label { font-size:0.68rem; font-weight:700; letter-spacing:1.8px; text-transform:uppercase; color:rgba(255,255,255,0.25); margin-bottom:8px; padding:0 8px; }
.sidebar-item {
  display:flex; align-items:center; gap:10px;
  padding:10px 12px; border-radius:9px;
  font-size:0.87rem; font-weight:500; color:rgba(255,255,255,0.5);
  cursor:pointer; transition:all 0.18s; margin-bottom:2px; border:none; background:none; width:100%; text-align:left;
}
.sidebar-item:hover { background:rgba(255,255,255,0.05); color:rgba(255,255,255,0.85); }
.sidebar-item.active { background:rgba(46,125,50,0.18); color:var(--green-l); font-weight:600; }
.sidebar-icon { font-size:1rem; width:20px; text-align:center; }
.sidebar-farmer {
  margin-top:auto; padding:16px; border-top:1px solid rgba(255,255,255,0.06);
}
.farmer-avatar {
  width:38px; height:38px; border-radius:50%; background:var(--green); display:flex; align-items:center; justify-content:center;
  font-family:'Syne',sans-serif; font-size:0.9rem; font-weight:700; color:var(--white); flex-shrink:0;
}
.farmer-info { flex:1; overflow:hidden; }
.farmer-name { font-size:0.86rem; font-weight:600; color:var(--white); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.farmer-role { font-size:0.73rem; color:rgba(255,255,255,0.35); }

/* MAIN */
.portal-main { flex:1; background:var(--gray); padding:32px 36px; overflow-y:auto; }
.portal-topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:28px; }
.portal-greeting { font-family:'Syne',sans-serif; font-size:1.6rem; font-weight:800; color:var(--black); letter-spacing:-0.5px; }
.portal-date { font-size:0.82rem; color:var(--muted); margin-top:3px; }
.portal-actions { display:flex; gap:10px; }
.port-btn { padding:9px 18px; border-radius:8px; font-size:0.83rem; font-weight:600; cursor:pointer; border:none; transition:all 0.18s; }
.port-btn-outline { background:var(--white); color:var(--black); border:1px solid rgba(0,0,0,0.1); }
.port-btn-outline:hover { border-color:var(--green); color:var(--green); }
.port-btn-solid { background:var(--green); color:var(--white); }
.port-btn-solid:hover { background:var(--green-d); }

/* METRIC CARDS */
.metric-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:24px; }
.metric-card {
  background:var(--white); border-radius:14px; padding:22px 20px;
  border:1px solid rgba(0,0,0,0.06); position:relative; overflow:hidden;
}
.metric-card::before { content:''; position:absolute; top:0;left:0;right:0; height:3px; }
.metric-card.green::before { background:var(--green); }
.metric-card.yellow::before { background:var(--yellow); }
.metric-card.black::before { background:var(--black); }
.metric-card.lightg::before { background:var(--green-l); }
.metric-icon { font-size:1.4rem; margin-bottom:10px; }
.metric-label { font-size:0.75rem; font-weight:600; color:var(--muted); margin-bottom:5px; }
.metric-value { font-family:'Syne',sans-serif; font-size:1.8rem; font-weight:800; color:var(--black); line-height:1; }
.metric-change { font-size:0.75rem; font-weight:600; margin-top:6px; }
.metric-change.up { color:var(--green); }
.metric-change.down { color:#D32F2F; }

/* CONTENT GRID */
.content-grid { display:grid; grid-template-columns:2fr 1fr; gap:20px; margin-bottom:20px; }
.widget {
  background:var(--white); border-radius:14px; padding:24px;
  border:1px solid rgba(0,0,0,0.06);
}
.widget-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
.widget-title { font-family:'Syne',sans-serif; font-size:1rem; font-weight:700; color:var(--black); }
.widget-badge { font-size:0.72rem; font-weight:600; padding:3px 9px; border-radius:6px; }
.badge-green { background:rgba(46,125,50,0.1); color:var(--green-d); }
.badge-yellow { background:rgba(251,192,45,0.15); color:#8A6800; }

/* SENSOR TABLE */
.sensor-table { width:100%; border-collapse:collapse; }
.sensor-table th { font-size:0.72rem; font-weight:700; color:var(--muted); text-align:left; padding:0 0 12px; letter-spacing:0.5px; text-transform:uppercase; }
.sensor-table td { padding:10px 0; border-top:1px solid rgba(0,0,0,0.05); font-size:0.85rem; color:var(--black); }
.sensor-table td:last-child { text-align:right; }
.status-dot { display:inline-block; width:7px; height:7px; border-radius:50%; margin-right:6px; }

/* CHART BARS */
.chart-bars { display:flex; align-items:flex-end; gap:8px; height:100px; }
.chart-bar-wrap { flex:1; display:flex; flex-direction:column; align-items:center; gap:5px; }
.chart-bar { width:100%; border-radius:4px 4px 0 0; transition:height 1s ease; }
.chart-bar-lbl { font-size:0.68rem; color:var(--muted); }

/* ACTIVITY FEED */
.activity-list { display:flex; flex-direction:column; gap:0; }
.activity-item { display:flex; gap:12px; padding:12px 0; border-bottom:1px solid rgba(0,0,0,0.05); }
.activity-item:last-child { border-bottom:none; }
.activity-dot-col { display:flex; flex-direction:column; align-items:center; padding-top:4px; }
.activity-dot2 { width:8px; height:8px; border-radius:50%; flex-shrink:0; }
.activity-line2 { width:1px; flex:1; margin-top:5px; background:rgba(0,0,0,0.08); }
.activity-body { flex:1; }
.activity-msg { font-size:0.84rem; color:var(--black); line-height:1.5; }
.activity-time { font-size:0.73rem; color:var(--muted); margin-top:2px; }

/* MARKET ROW */
.market-row { display:flex; align-items:center; justify-content:space-between; padding:12px 0; border-bottom:1px solid rgba(0,0,0,0.05); }
.market-row:last-child { border-bottom:none; }
.market-crop { font-size:0.88rem; font-weight:600; color:var(--black); }
.market-price { font-family:'Syne',sans-serif; font-size:1rem; font-weight:700; color:var(--green-d); }
.market-trend { font-size:0.75rem; font-weight:600; }
.market-trend.up { color:var(--green); }
.market-trend.dn { color:#D32F2F; }

/* AI DOCTOR WIDGET */
.ai-upload {
  border:2px dashed rgba(46,125,50,0.25); border-radius:12px;
  padding:32px; text-align:center; cursor:pointer;
  transition:all 0.22s; background:rgba(46,125,50,0.03);
}
.ai-upload:hover { border-color:var(--green); background:rgba(46,125,50,0.06); }
.ai-upload-icon { font-size:2.5rem; margin-bottom:10px; }
.ai-upload-txt { font-size:0.88rem; font-weight:600; color:var(--green); margin-bottom:4px; }
.ai-upload-sub { font-size:0.78rem; color:var(--muted); }
.ai-result { background:rgba(46,125,50,0.07); border:1px solid rgba(46,125,50,0.2); border-radius:10px; padding:14px 16px; margin-top:12px; }
.ai-result-title { font-size:0.82rem; font-weight:700; color:var(--green-d); margin-bottom:4px; }
.ai-result-txt { font-size:0.8rem; color:var(--muted); line-height:1.6; }

/* TABS */
.tab-bar { display:flex; gap:4px; background:rgba(0,0,0,0.05); border-radius:9px; padding:4px; margin-bottom:20px; width:fit-content; }
.tab-btn { padding:7px 18px; border-radius:7px; font-size:0.83rem; font-weight:600; cursor:pointer; border:none; background:transparent; color:var(--muted); transition:all 0.18s; }
.tab-btn.active { background:var(--white); color:var(--black); box-shadow:0 1px 4px rgba(0,0,0,0.1); }
`;

const SENSOR_ROWS = [
  { field:"Field 1 – Maize", moisture:72, temp:23.4, ph:6.8, status:"optimal" },
  { field:"Field 2 – Tomatoes", moisture:55, temp:26.1, ph:6.2, status:"warning" },
  { field:"Field 3 – Beans", moisture:38, temp:24.8, ph:7.1, status:"alert" },
  { field:"Field 4 – Sorghum", moisture:81, temp:22.6, ph:6.5, status:"optimal" },
];

const ACTIVITY = [
  { msg:"AI detected early signs of powdery mildew in Field 2. Recommend fungicide application.", time:"2 hours ago", color:"#FBC02D" },
  { msg:"Soil moisture in Field 3 dropped below 40% threshold. Irrigation triggered.", time:"5 hours ago", color:"#2E7D32" },
  { msg:"New buyer offer received: 500kg maize at R3.20/kg via Blockchain Market.", time:"8 hours ago", color:"#43A047" },
  { msg:"Weekly crop health report generated. Download in Reports.", time:"1 day ago", color:"rgba(18,18,18,0.25)" },
  { msg:"IoT sensor battery low in Field 1, Node 3. Estimated 4 days remaining.", time:"2 days ago", color:"#D32F2F" },
];

const MARKET_PRICES = [
  { crop:"🌽 Maize", price:"R3.20/kg", trend:"+4.2%", dir:"up" },
  { crop:"🍅 Tomatoes", price:"R8.50/kg", trend:"-1.1%", dir:"dn" },
  { crop:"🫘 Dry Beans", price:"R12.00/kg", trend:"+7.8%", dir:"up" },
  { crop:"🌾 Sorghum", price:"R2.90/kg", trend:"+2.3%", dir:"up" },
  { crop:"🥔 Potatoes", price:"R5.10/kg", trend:"-0.5%", dir:"dn" },
];

const CHART_DATA = [
  { lbl:"Mon", v:62 }, { lbl:"Tue", v:58 }, { lbl:"Wed", v:71 }, { lbl:"Thu", v:75 },
  { lbl:"Fri", v:68 }, { lbl:"Sat", v:80 }, { lbl:"Sun", v:74 },
];

const NAV_ITEMS = [
  { icon:"🏠", label:"Overview", id:"overview" },
  { icon:"📡", label:"IoT Sensors", id:"sensors" },
  { icon:"🤖", label:"AI Plant Doctor", id:"ai" },
  { icon:"🔗", label:"Marketplace", id:"market" },
  { icon:"📊", label:"Analytics", id:"analytics" },
  { icon:"📄", label:"Reports", id:"reports" },
];

function FarmerPortal() {
  const [activeTab, setActiveTab] = useState("overview");
  const [aiState, setAiState] = useState("idle"); // idle | loading | result

  const handleUpload = () => {
    setAiState("loading");
    setTimeout(() => setAiState("result"), 2200);
  };

  return (
    <>
      <style>{PORTAL_CSS}</style>
      <div className="portal-layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <div className="sidebar-label">Main</div>
            {NAV_ITEMS.slice(0,4).map(item => (
              <button key={item.id} className={`sidebar-item${activeTab===item.id?" active":""}`} onClick={() => setActiveTab(item.id)}>
                <span className="sidebar-icon">{item.icon}</span>{item.label}
              </button>
            ))}
          </div>
          <div className="sidebar-section">
            <div className="sidebar-label">Insights</div>
            {NAV_ITEMS.slice(4).map(item => (
              <button key={item.id} className={`sidebar-item${activeTab===item.id?" active":""}`} onClick={() => setActiveTab(item.id)}>
                <span className="sidebar-icon">{item.icon}</span>{item.label}
              </button>
            ))}
          </div>
          <div className="sidebar-section">
            <div className="sidebar-label">Account</div>
            <button className="sidebar-item"><span className="sidebar-icon">⚙️</span>Settings</button>
            <button className="sidebar-item"><span className="sidebar-icon">❓</span>Help Centre</button>
          </div>
          <div className="sidebar-farmer">
            <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
              <div className="farmer-avatar">TS</div>
              <div className="farmer-info">
                <div className="farmer-name">Thabo Sithole</div>
                <div className="farmer-role">Verified Farmer · KZN</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="portal-main">
          <div className="portal-topbar">
            <div>
              <div className="portal-greeting">Good morning, Thabo 👋</div>
              <div className="portal-date">Monday, 11 May 2026 · 4 fields active</div>
            </div>
            <div className="portal-actions">
              <button className="port-btn port-btn-outline">+ Add Field</button>
              <button className="port-btn port-btn-solid">📥 Download Report</button>
            </div>
          </div>

          {/* TAB BAR */}
          <div className="tab-bar">
            {[["overview","Overview"],["sensors","Sensors"],["ai","AI Doctor"],["market","Market"]].map(([id,lbl]) => (
              <button key={id} className={`tab-btn${activeTab===id?" active":""}`} onClick={() => setActiveTab(id)}>{lbl}</button>
            ))}
          </div>

          {activeTab === "overview" && (
            <>
              {/* METRICS */}
              <div className="metric-grid">
                {[
                  { icon:"🌱", label:"Avg Soil Moisture", value:"66%", change:"↑ 4% vs last week", dir:"up", cls:"green" },
                  { icon:"🌡️", label:"Avg Temperature", value:"24.2°C", change:"↓ 1.1°C vs yesterday", dir:"down", cls:"yellow" },
                  { icon:"💰", label:"Revenue (May)", value:"R8,400", change:"↑ 22% vs April", dir:"up", cls:"black" },
                  { icon:"⚠️", label:"Active Alerts", value:"2", change:"1 new since yesterday", dir:"down", cls:"lightg" },
                ].map(m => (
                  <div className={`metric-card ${m.cls}`} key={m.label}>
                    <div className="metric-icon">{m.icon}</div>
                    <div className="metric-label">{m.label}</div>
                    <div className="metric-value">{m.value}</div>
                    <div className={`metric-change ${m.dir}`}>{m.change}</div>
                  </div>
                ))}
              </div>

              {/* CONTENT GRID */}
              <div className="content-grid">
                {/* Soil moisture chart */}
                <div className="widget">
                  <div className="widget-header">
                    <span className="widget-title">Soil Moisture — This Week</span>
                    <span className="widget-badge badge-green">Field 1 – Maize</span>
                  </div>
                  <div className="chart-bars">
                    {CHART_DATA.map(d => (
                      <div className="chart-bar-wrap" key={d.lbl}>
                        <div className="chart-bar" style={{height:`${d.v}%`,background: d.v >= 70 ? "var(--green)" : d.v >= 55 ? "var(--yellow)" : "#D32F2F"}}/>
                        <span className="chart-bar-lbl">{d.lbl}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",gap:"16px",marginTop:"14px",flexWrap:"wrap"}}>
                    {[["var(--green)","Optimal (≥70%)"],["var(--yellow)","Moderate (55–70%)"],["#D32F2F","Low (<55%)"]].map(([c,l]) => (
                      <div key={l} style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"0.73rem",color:"var(--muted)"}}>
                        <div style={{width:"10px",height:"10px",borderRadius:"2px",background:c,flexShrink:0}}/>
                        {l}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activity feed */}
                <div className="widget">
                  <div className="widget-header">
                    <span className="widget-title">Recent Activity</span>
                  </div>
                  <div className="activity-list">
                    {ACTIVITY.map((a,i) => (
                      <div className="activity-item" key={i}>
                        <div className="activity-dot-col">
                          <div className="activity-dot2" style={{background:a.color}}/>
                          {i < ACTIVITY.length-1 && <div className="activity-line2"/>}
                        </div>
                        <div className="activity-body">
                          <div className="activity-msg">{a.msg}</div>
                          <div className="activity-time">{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Market prices */}
              <div className="widget">
                <div className="widget-header">
                  <span className="widget-title">Live Market Prices</span>
                  <span className="widget-badge badge-yellow">Updated 10 min ago</span>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:"0"}}>
                  {MARKET_PRICES.map(m => (
                    <div className="market-row" key={m.crop} style={{flexDirection:"column",alignItems:"flex-start",padding:"12px 12px 12px 0",borderBottom:"none",borderRight:"1px solid rgba(0,0,0,0.06)"}}>
                      <div className="market-crop">{m.crop}</div>
                      <div className="market-price">{m.price}</div>
                      <div className={`market-trend ${m.dir}`}>{m.dir==="up"?"↑":"↓"} {m.trend}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "sensors" && (
            <div className="widget">
              <div className="widget-header">
                <span className="widget-title">IoT Sensor Readings — All Fields</span>
                <span className="widget-badge badge-green">● 4 sensors online</span>
              </div>
              <table className="sensor-table">
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Moisture</th>
                    <th>Temp</th>
                    <th>pH</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {SENSOR_ROWS.map(r => (
                    <tr key={r.field}>
                      <td style={{fontWeight:600}}>{r.field}</td>
                      <td>
                        <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                          <div style={{width:"80px",height:"6px",background:"rgba(0,0,0,0.07)",borderRadius:"3px",overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${r.moisture}%`,background:r.moisture>60?"var(--green)":r.moisture>45?"var(--yellow)":"#D32F2F",borderRadius:"3px"}}/>
                          </div>
                          {r.moisture}%
                        </div>
                      </td>
                      <td>{r.temp}°C</td>
                      <td>{r.ph}</td>
                      <td>
                        <span className="status-dot" style={{background:r.status==="optimal"?"var(--green)":r.status==="warning"?"var(--yellow)":"#D32F2F"}}/>
                        <span style={{fontSize:"0.82rem",fontWeight:600,color:r.status==="optimal"?"var(--green)":r.status==="warning"?"#8A6800":"#D32F2F",textTransform:"capitalize"}}>{r.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "ai" && (
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"20px"}}>
              <div className="widget">
                <div className="widget-header">
                  <span className="widget-title">AI Plant Doctor</span>
                  <span className="widget-badge badge-green">98% accuracy</span>
                </div>
                <div className="ai-upload" onClick={aiState==="idle"?handleUpload:undefined}>
                  {aiState === "idle" && <>
                    <div className="ai-upload-icon">📸</div>
                    <div className="ai-upload-txt">Upload a crop photo</div>
                    <div className="ai-upload-sub">JPG or PNG · Max 10MB · Click to browse</div>
                  </>}
                  {aiState === "loading" && <>
                    <div style={{fontSize:"2rem",animation:"spin 1s linear infinite",display:"inline-block"}}>⚙️</div>
                    <div className="ai-upload-txt" style={{marginTop:"10px"}}>Analysing image...</div>
                    <div className="ai-upload-sub">Checking for 200+ diseases</div>
                  </>}
                  {aiState === "result" && <>
                    <div className="ai-upload-icon">✅</div>
                    <div className="ai-upload-txt">Analysis complete</div>
                  </>}
                </div>
                {aiState === "result" && (
                  <div className="ai-result">
                    <div className="ai-result-title">🔍 Diagnosis: Early Blight (Alternaria solani) — 91% confidence</div>
                    <div className="ai-result-txt">Circular brown spots with concentric rings detected. Recommend applying chlorothalonil fungicide within 48 hours. Ensure adequate spacing for airflow. Monitor Field 2 tomatoes closely over the next 7 days.</div>
                  </div>
                )}
                {aiState === "result" && (
                  <button className="btn-green" style={{marginTop:"14px",width:"100%",justifyContent:"center"}} onClick={() => setAiState("idle")}>Analyse another image</button>
                )}
              </div>
              <div className="widget">
                <div className="widget-header">
                  <span className="widget-title">Recent Diagnoses</span>
                </div>
                {[
                  { crop:"Tomatoes – Field 2", result:"Early Blight", conf:"91%", date:"Today", color:"var(--yellow)" },
                  { crop:"Maize – Field 1", result:"Healthy", conf:"99%", date:"3 days ago", color:"var(--green)" },
                  { crop:"Beans – Field 3", result:"Rust fungus", conf:"87%", date:"1 week ago", color:"#D32F2F" },
                ].map(d => (
                  <div key={d.crop} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid rgba(0,0,0,0.05)"}}>
                    <div>
                      <div style={{fontSize:"0.86rem",fontWeight:600,color:"var(--black)"}}>{d.crop}</div>
                      <div style={{fontSize:"0.78rem",color:"var(--muted)",marginTop:"2px"}}>{d.date}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:"0.82rem",fontWeight:700,color:d.color}}>{d.result}</div>
                      <div style={{fontSize:"0.73rem",color:"var(--muted)"}}>{d.conf} confidence</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "market" && (
            <>
              <div className="metric-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
                {[
                  { icon:"💰", label:"Total Revenue (2026)", value:"R24,800", change:"↑ 18% vs 2025", dir:"up", cls:"green" },
                  { icon:"📦", label:"Active Listings", value:"3", change:"2 pending offers", dir:"up", cls:"yellow" },
                  { icon:"✅", label:"Completed Sales", value:"12", change:"Last sale: 3 days ago", dir:"up", cls:"black" },
                ].map(m => (
                  <div className={`metric-card ${m.cls}`} key={m.label}>
                    <div className="metric-icon">{m.icon}</div>
                    <div className="metric-label">{m.label}</div>
                    <div className="metric-value">{m.value}</div>
                    <div className={`metric-change ${m.dir}`}>{m.change}</div>
                  </div>
                ))}
              </div>
              <div className="widget">
                <div className="widget-header">
                  <span className="widget-title">Live Marketplace Prices</span>
                  <span className="widget-badge badge-yellow">Blockchain verified</span>
                </div>
                {MARKET_PRICES.map(m => (
                  <div className="market-row" key={m.crop}>
                    <span style={{fontSize:"0.9rem",fontWeight:600}}>{m.crop}</span>
                    <span className="market-price">{m.price}</span>
                    <span className={`market-trend ${m.dir}`}>{m.dir==="up"?"↑":"↓"} {m.trend}</span>
                    <button className="port-btn port-btn-solid" style={{padding:"6px 14px",fontSize:"0.78rem"}}>List now</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {(activeTab === "analytics" || activeTab === "reports") && (
            <div className="widget" style={{textAlign:"center",padding:"72px 32px"}}>
              <div style={{fontSize:"3rem",marginBottom:"16px"}}>🚧</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:"1.3rem",fontWeight:800,color:"var(--black)",marginBottom:"10px"}}>Coming soon</div>
              <div style={{fontSize:"0.9rem",color:"var(--muted)"}}>This section is under construction. Full {activeTab} will be available in the next release.</div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────
   ROOT APP
───────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <NavBar page={page} setPage={setPage} />
      {page === "home"   && <HomePage  setPage={setPage} />}
      {page === "about"  && <AboutPage setPage={setPage} />}
      {page === "portal" && <FarmerPortal />}
      {page !== "portal" && <Footer setPage={setPage} />}
    </>
  );
}
///