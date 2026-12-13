import Navbar, { nav } from "./components/Navbar.jsx";
import Reveal from "./components/Reveal.jsx";
import Terminal from "./components/Terminal.jsx";
import TiltCard from "./components/TiltCard.jsx";
import { useActiveSection, useScrollProgress, useTyped } from "./hooks.js";
import { isPlaceholder } from "./utils.js";
import * as d from "./data.js";

const { profile } = d;
const ids = nav.map((n) => n.id);
const roles = ["Java Backend Developer", "Problem Solver", "Spring Boot Learner"];
const Badge = ({ href }) => (isPlaceholder(href) ? <em className="badge">placeholder</em> : null);
const techStrip = d.skills.flatMap((g) => g.items).map((s) => s.replace(" (learning)", ""));

const Head = ({ n, title }) => (
  <Reveal><p className="eyebrow">{n} / {title}</p><h2 className="title">{title}</h2></Reveal>
);

function ProjectArt({ title, i }) {
  const hue = [265, 190, 320, 150][i % 4];
  const initials = title.replace(/[^A-Za-z ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 3).toUpperCase() || "{ }";
  return (
    <div className="art" style={{ "--h": hue }}>
      <svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, k) => <line key={`v${k}`} x1={k * 40} y1="0" x2={k * 40} y2="120" />)}
        {Array.from({ length: 4 }).map((_, k) => <line key={`h${k}`} x1="0" y1={k * 40} x2="320" y2={k * 40} />)}
        <circle cx="250" cy="40" r="46" /><circle cx="60" cy="100" r="30" />
      </svg>
      <span>{initials}</span>
    </div>
  );
}

export default function App() {
  const active = useActiveSection(ids);
  const progress = useScrollProgress();
  const role = useTyped(roles);

  return (
    <>
      <div className="bg" aria-hidden="true"><i className="orb o1" /><i className="orb o2" /><i className="grid" /></div>
      <Navbar active={active} progress={progress} />
      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div>
              <p className="mono hello">Hi, I'm</p>
              <h1 className="grad">{profile.name}</h1>
              <h2 className="typed">{role}<b className="caret" /></h2>
              <p className="lead">{profile.tagline} {profile.intro}</p>
              <div className="hero-actions">
                <a href="#projects" className="btn">View Projects</a>
              </div>
              <ul className="socials">
                {[["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["X", profile.x], ["Substack", profile.substack]].map(([l, h]) => (
                  <li key={l}><a href={h} target="_blank" rel="noreferrer">{l} ↗</a><Badge href={h} /></li>
                ))}
              </ul>
            </div>
            <Terminal />
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">{[...techStrip, ...techStrip, ...techStrip, ...techStrip].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>

        <section id="about" className="section"><div className="container">
          <Head n="01" title="About" />
          <div className="grid-2">
            <Reveal delay={80}>
              {d.about.paragraphs.map((p) => <p key={p} className="body">{p}</p>)}
              <ul className="tags big">{d.about.interests.map((i) => <li key={i}>{i}</li>)}</ul>
            </Reveal>
            <Reveal delay={160}>
              <ol className="timeline">{d.about.journey.map((j) => <li key={j.title}><h4>{j.title}</h4><p>{j.text}</p></li>)}</ol>
            </Reveal>
          </div>
        </div></section>

        <section id="projects" className="section"><div className="container">
          <Head n="02" title="Projects" />
          <div className="grid-3">
            {d.projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 110}>
                <TiltCard className="card proj">
                  <ProjectArt title={p.title} i={i} />
                  <div className="proj-body">
                    <h3>{p.title}</h3><p>{p.description}</p>
                    <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <a className="proj-link" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a><Badge href={p.github} />
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div></section>

        <section id="skills" className="section"><div className="container">
          <Head n="03" title="Skills" />
          <div className="grid-3">
            {d.skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 110}><div className="card glow">
                <h3>{g.group}</h3>
                <ul className="tags pop">{g.items.map((s, k) => <li key={s} style={{ "--k": k }}>{s}</li>)}</ul>
              </div></Reveal>
            ))}
          </div>
        </div></section>

        <section id="education" className="section"><div className="container">
          <Head n="04" title="Education" />
          {d.education.map((e) => (
            <Reveal key={e.degree} delay={80}><div className="card glow">
              <h3>{e.degree}</h3><p className="school">{e.school}</p>
              <p className="mono muted">{e.period}</p><p className="body">{e.note}</p>
            </div></Reveal>
          ))}
        </div></section>

        <section id="contact" className="section"><div className="container">
          <Head n="05" title="Contact" />
          <Reveal delay={80}>
            <div className="cta">
              <h3>Let's build something together.</h3>
              <p>Open to SDE internship opportunities and conversations.</p>
              <div className="hero-actions">
                <a href={`https://mail.google.com/mail/?view=cm&to=${profile.email}`} target="_blank" rel="noreferrer" className="btn">{profile.email}</a>
              </div>
              <ul className="socials center">
                {[["LinkedIn", profile.linkedin], ["GitHub", profile.github], ["X", profile.x], ["Substack", profile.substack]].map(([l, h]) => (
                  <li key={l}><a href={h} target="_blank" rel="noreferrer">{l} ↗</a><Badge href={h} /></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div></section>
      </main>
      <footer className="footer"><p>© {new Date().getFullYear()} {profile.name} · Built with React and CSS</p></footer>
    </>
  );
}