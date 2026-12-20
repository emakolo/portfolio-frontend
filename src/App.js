import React, { useState } from 'react';
import './App.css';

// Featured projects. Optional fields per project:
//   demo / github — external links shown as pills in the expanded panel
//   file          — path/URL to a downloadable or viewable file (zip, PDF,
//                   photo); renders a "View file ↓" pill when present.
//                   Leave unset until the file is added to public/.
const WORK = [
  {
    year: '2026',
    title: 'Astro Health Hub',
    meta: 'NASA Space Apps · Best Use of AI 🏆',
    description:
      'An AI astronaut health-monitoring agent built for NASA Space Apps Mississauga, where our team won Best Use of AI. It tracks astronaut health signals and surfaces them in a clear, mission-style dashboard.',
    tech: ['AI Agent', 'JavaScript', 'Health Monitoring'],
    demo: 'https://emakolo.github.io/astohealthhub/',
    github: 'https://github.com/emakolo/astohealthhub',
    // file: '/files/astro-health-hub.zip',
  },
  {
    year: '2025',
    title: 'Vending Kitchen System',
    meta: '1st Place · Team Lead · System Design Hackathon',
    description:
      'First-place finish as team lead at the WIMTACH x Cenith Energy design hackathon (February 2025). We designed a fully automated smart kitchen for frozen meals: scan a barcode or QR code, the system matches the meal to its cooking profile, runs the cook cycle — steam, boil, fry, bake, or stir-cook, with the customer choosing the method — then dispenses safely behind safety interlocks. The design covers a three-layer UI (user ordering, kitchen monitoring, maintenance), a Raspberry Pi-class API with SQLite, MQTT and ESP32 hardware control, and a 300+ recipe library. Try the three interface demos below.',
    tech: ['System Design', 'Architecture', 'Team Lead', 'IoT', 'Safety Interlocks'],
    demos: [
      { label: 'User interface ↗', href: '/vks/user-interface.html' },
      { label: 'Kitchen monitor ↗', href: '/vks/kitchen-monitor.html' },
      { label: 'Maintenance dashboard ↗', href: '/vks/maintenance-dashboard.html' },
    ],
  },
  {
    year: '2026',
    title: 'Student Persistence Predictor',
    meta: 'Neural Network · Flask API · SQLite · Back End',
    description:
      'A team project (COMP258) that predicts whether a first-year student will persist into second year, from 14 student fields entered in a React front end. The result shows a persistence percentage with a statistics graph, and the app includes a model-tuning comparison and an admin history of saved predictions. I built the back end with Franklin — a Flask REST API serving a TensorFlow/Keras neural network, with predictions saved to SQLite — while Kidus and Issa built the front end.',
    tech: ['React', 'Flask', 'TensorFlow/Keras', 'SQLite', 'REST API'],
    gallery: 'persistence-predictor',
  },
];

const EARLIER = [
  { year: 'Earlier', title: 'Pixar Movie Gallery', meta: 'JavaScript · Interactive Gallery', link: '/pixar-gallery.html' },
  { year: 'Earlier', title: 'Word Guessing Game', meta: 'Vanilla JavaScript', link: '/word-game.html' },
  { year: 'Earlier', title: 'Pokédex Application', meta: 'JavaScript · Public API', link: '/pokedex.html' },
];

function Row({ item }) {
  const inner = (
    <>
      <span className="row-year">{item.year}</span>
      <span className="row-title">{item.title}</span>
      <span className="row-meta">{item.meta}</span>
    </>
  );
  return item.link ? (
    <a className="work-row" href={item.link} target="_blank" rel="noreferrer">{inner}</a>
  ) : (
    <div className="work-row">{inner}</div>
  );
}

// Demo gallery for the Student Persistence Predictor: faithful recreations of
// the app's screens (light layout, blue #1d4e89) with sample data.
function DemoShell({ active, children }) {
  return (
    <div className="demo-shell">
      <div className="demo-header">
        <div>
          <p className="demo-eyebrow">COMP 258 · Neural network</p>
          <p className="demo-title">Student persistence</p>
          <p className="demo-lede">Estimate whether a first-year student is likely to continue to second year.</p>
        </div>
        <span className="demo-status">API connected</span>
      </div>
      <div className="demo-tabs">
        {['Predict', 'Admin: History', 'Model tuning'].map((t) => (
          <span key={t} className={`demo-tab${t === active ? ' demo-tab-active' : ''}`}>{t}</span>
        ))}
      </div>
      {children}
    </div>
  );
}

function DemoField({ label, value }) {
  return (
    <div className="demo-field">
      <span>{label}</span>
      <div className="demo-input">{value}</div>
    </div>
  );
}

const TUNING = [
  ['#1 Baseline', '0.675', 67.5, true],
  ['#2 More dropout', '0.675', 67.5, false],
  ['#3 Lower learning rate', '0.675', 67.5, false],
  ['#4 Higher learning rate', '0.666', 66.6, false],
  ['#5 Smaller network', '0.654', 65.4, false],
  ['#6 Bigger network', '0.648', 64.8, false],
];

const HISTORY = [
  ['12/17/2026, 3:42 PM', '2.85', '2.88', 'Likely to persist', '87.4%', true],
  ['12/17/2026, 3:38 PM', '2.21', '1.38', 'At risk', '31.2%', false],
  ['12/17/2026, 3:31 PM', '3.55', '3.28', 'Likely to persist', '92.6%', true],
  ['12/17/2026, 3:24 PM', '1.71', '0.35', 'At risk', '12.8%', false],
];

function PersistenceGallery() {
  return (
    <div className="demo-gallery" aria-label="Student Persistence Predictor demo screens">
      <figure className="demo-figure">
        <DemoShell active="Predict">
          <div className="demo-card">
            <p className="demo-h2">Student details</p>
            <p className="demo-muted">All 14 fields are required. The model only sees the numeric codes.</p>
            <p className="demo-banner">Sample loaded: a real student from the dataset who persisted to second year.</p>
            <div className="demo-section">
              <p className="demo-legend">Academic</p>
              <div className="demo-grid">
                <DemoField label="First term GPA" value="2.85" />
                <DemoField label="Second term GPA" value="2.88" />
                <DemoField label="High school average" value="83" />
                <DemoField label="Math score" value="25" />
                <DemoField label="English grade" value="Level 160" />
                <DemoField label="Previous education" value="Post Secondary" />
              </div>
            </div>
            <div className="demo-section">
              <p className="demo-legend">Program</p>
              <div className="demo-grid">
                <DemoField label="School" value="Engineering" />
                <DemoField label="Funding" value="GPOG FT" />
                <DemoField label="Fast track" value="No" />
                <DemoField label="Co-op" value="Yes" />
              </div>
            </div>
            <div className="demo-actions">
              <span className="demo-btn demo-btn-secondary">Fill sample data</span>
              <span className="demo-btn demo-btn-primary">Predict persistence</span>
            </div>
          </div>
        </DemoShell>
        <figcaption>Prediction form — 14 student fields, with real dataset samples</figcaption>
      </figure>

      <figure className="demo-figure">
        <DemoShell active="Predict">
          <div className="demo-card demo-result">
            <p className="demo-kicker">Above the 50% cutoff</p>
            <p className="demo-h2 demo-good">Likely to persist</p>
            <p className="demo-percent">87.4%</p>
            <div className="demo-bar"><div className="demo-bar-fill" style={{ width: '87.4%' }} /></div>
            <p className="demo-muted">This is the network’s probability that the student continues to second year.</p>
            <div className="demo-stats">
              <div className="demo-stats-head">
                <span>Prediction statistics</span>
                <span className="demo-toggle"><b>Bar graph</b><i>Donut graph</i></span>
              </div>
              {[['Persist', '87.4%', 87.4, 'demo-fill-good'], ['Not persist', '12.6%', 12.6, 'demo-fill-risk'], ['50% cutoff', '50.0%', 50, 'demo-fill-cutoff']].map(([label, value, width, cls]) => (
                <div className="demo-stats-row" key={label}>
                  <span>{label}</span>
                  <div className="demo-track"><div className={`demo-fill ${cls}`} style={{ width: `${width}%` }} /></div>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </DemoShell>
        <figcaption>Result + statistics — persistence probability vs. the 50% cutoff</figcaption>
      </figure>

      <figure className="demo-figure">
        <DemoShell active="Model tuning">
          <div className="demo-card">
            <p className="demo-h2">Parameter tuning</p>
            <p className="demo-muted">Six network configurations were trained and compared on the test set. The Baseline ranked first, so it is the model this app uses: Dense(32) → Dropout(0.3) → Dense(16) → Dense(1, sigmoid), Adam at 0.001.</p>
            <div className="demo-tuning">
              {TUNING.map(([name, value, width, chosen]) => (
                <div className="demo-stats-row demo-tuning-row" key={name}>
                  <span>{name}{chosen && <em className="demo-pill">Chosen</em>}</span>
                  <div className="demo-track"><div className={`demo-fill ${chosen ? 'demo-fill-good' : 'demo-fill-cutoff'}`} style={{ width: `${width}%` }} /></div>
                  <strong>{value}</strong>
                </div>
              ))}
              <p className="demo-muted">Macro F1 for each configuration, best first.</p>
            </div>
          </div>
        </DemoShell>
        <figcaption>Model tuning — six configurations ranked by Macro F1</figcaption>
      </figure>

      <figure className="demo-figure">
        <DemoShell active="Admin: History">
          <div className="demo-card">
            <div className="demo-history-head">
              <div>
                <p className="demo-h2">Prediction history</p>
                <p className="demo-muted">Newest records first. Stored by the Flask API in SQLite.</p>
              </div>
              <span className="demo-btn demo-btn-secondary">Refresh</span>
            </div>
            <div className="demo-table-wrap">
              <table className="demo-table">
                <thead><tr><th>Date</th><th>First GPA</th><th>Second GPA</th><th>School</th><th>Result</th><th>Probability</th><th>Details</th></tr></thead>
                <tbody>
                  {HISTORY.map(([date, g1, g2, result, prob, good]) => (
                    <tr key={date}>
                      <td>{date}</td><td>{g1}</td><td>{g2}</td><td>Engineering</td>
                      <td><span className={`demo-pill ${good ? 'demo-pill-good' : 'demo-pill-risk'}`}>{result}</span></td>
                      <td>{prob}</td><td><span className="demo-view">View</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DemoShell>
        <figcaption>Admin history — saved predictions from SQLite</figcaption>
      </figure>
    </div>
  );
}

function FeaturedRow({ item, highlight, expanded, onToggle }) {
  const panelId = `work-panel-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const cls = `work-row featured${highlight ? ' highlight' : ''}${expanded ? ' expanded' : ''}`;
  return (
    <div className="work-item">
      <button
        type="button"
        className={cls}
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
      >
        <span className="row-year">{item.year}</span>
        <span className="row-title">{item.title}</span>
        <span className="row-meta">{item.meta}</span>
        <span className="row-chevron" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      {expanded && (
        <div className="work-panel" id={panelId}>
          <p className="work-description">{item.description}</p>
          {item.gallery === 'persistence-predictor' && <PersistenceGallery />}
          {item.tech && (
            <div className="tech-tags">
              {item.tech.map((t) => (
                <span className="tech-tag" key={t}>{t}</span>
              ))}
            </div>
          )}
          {(item.demo || item.demos || item.github || item.file) && (
            <div className="work-links">
              {item.demos &&
                item.demos.map((d) => (
                  <a className="work-link" href={d.href} target="_blank" rel="noreferrer" key={d.href}>
                    {d.label}
                  </a>
                ))}
              {item.demo && (
                <a className="work-link" href={item.demo} target="_blank" rel="noreferrer">
                  Live demo ↗
                </a>
              )}
              {item.github && (
                <a className="work-link" href={item.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              )}
              {item.file && (
                <a className="work-link" href={item.file} target="_blank" rel="noreferrer">
                  View file ↓
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function App() {
  const [openProject, setOpenProject] = useState(null);
  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">Edwin<br />Makolo</div>
        <nav className="topnav">
          <button onClick={() => go('about')}>About</button>
          <button onClick={() => go('work')}>Projects</button>
          <button onClick={() => go('contact')}>Contact</button>
        </nav>
        <a className="cv-link" href="/EDWIN_MAKOLO_RESUME.pdf" download>Resume ↓</a>
      </header>

      <main>
        <section id="home" className="hero">
          <h1 className="headline">
            <span className="line-left">Aspiring Software</span>
            <span className="line-right">Developer</span>
          </h1>
          <div className="hero-row">
            <p className="intro">
              My goal is to write <em>maintainable, clean</em> code and ship
              products people actually use — from hackathon-winning AI agents
              to full-stack web apps.
            </p>
            <button className="pill-btn" onClick={() => go('work')}>
              Projects <span className="arrow">→</span>
            </button>
          </div>
          <div className="socials">
            <a href="https://github.com/emakolo" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/edwin-makolo-2175902a3" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:edwinmakolo5@gmail.com">Email</a>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-head">
            <span className="crumb">.../About me ...</span>
            <p className="section-lede">
              Hello! I&rsquo;m Edwin, an <em>aspiring software developer</em> in Toronto.
              Software Engineering Technology student at Centennial College,
              Artificial Intelligence specialization — graduating April 2027.
            </p>
          </div>
          <div className="about-grid">
            <div className="skill-cards">
              <div className="skill-card inverted">
                <h3>Front-end</h3>
                <p>JavaScript / React / HTML / CSS</p>
              </div>
              <div className="skill-card">
                <h3>Back-end</h3>
                <p>Node.js / Express / MongoDB / SQL / REST APIs / JWT</p>
              </div>
              <div className="skill-card">
                <h3>Languages &amp; Tools</h3>
                <p>Java / C# / Jest / Git / GitHub / Jira</p>
              </div>
            </div>
            <figure className="photo-card">
              <img
                src="/9deacb94-3376-40a9-90c7-57a9d1e40290.JPG"
                alt="Edwin Makolo"
                onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }}
              />
            </figure>
          </div>
        </section>

        <section id="work" className="section">
          <h2 className="work-title">Work</h2>
          <div className="work-list">
            {WORK.map((item, i) => (
              <FeaturedRow
                key={item.title}
                item={item}
                highlight={i === 0}
                expanded={openProject === item.title}
                onToggle={() =>
                  setOpenProject(openProject === item.title ? null : item.title)
                }
              />
            ))}
          </div>
          <h3 className="earlier-title">Earlier projects</h3>
          <div className="work-list">
            {EARLIER.map((item) => (
              <Row key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <div className="section-head">
            <span className="crumb">.../Contact ...</span>
            <p className="section-lede">
              Have a project, internship, or opportunity in mind?
              My inbox is <em>open</em>.
            </p>
          </div>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const subject = encodeURIComponent(f.get('subject') || 'Hello Edwin');
              const body = encodeURIComponent(`${f.get('message') || ''}\n\n— ${f.get('name') || ''}`);
              window.location.href = `mailto:edwinmakolo5@gmail.com?subject=${subject}&body=${body}`;
            }}
          >
            <input name="name" placeholder="Your name" required />
            <input name="subject" placeholder="Subject" />
            <textarea name="message" placeholder="Your message" rows="5" required />
            <button className="pill-btn solid" type="submit">Send Message <span className="arrow">→</span></button>
          </form>
          <div className="socials">
            <a href="https://github.com/emakolo" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/edwin-makolo-2175902a3" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:edwinmakolo5@gmail.com">edwinmakolo5@gmail.com</a>
          </div>
        </section>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Edwin Makolo</span>
          <span>Toronto, Ontario</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
