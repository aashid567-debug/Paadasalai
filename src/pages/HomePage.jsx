import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { usePaadasalai } from "../context/PaadasalaiContext.jsx";
import { getCourseThumbUrl } from "../data/courses.js";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";

const PRESETS = {
  web: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><h2 style="color:#176b55;">Inclusive Web Card</h2><p>Edit code and click <strong>Run Code</strong>.</p></body></html>`,
  js: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;text-align:center;"><h2 id="n" style="color:#176b55;">0%</h2><button onclick="p=Math.min(100,p+20);document.getElementById('n').textContent=p+'%'" style="padding:10px 18px;background:#176b55;color:#fff;border:0;border-radius:8px;cursor:pointer;">+20% Progress</button><script>let p=0;<\/script></body></html>`,
  iot: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;background:#f1f5f4;"><div style="background:#fff;padding:18px;border-radius:12px;border-left:5px solid #047857;"><h3>ESP32 Feeder Monitor</h3><p>Bus Voltage: <strong>1.01 pu</strong> · Temp: <strong>28.4°C</strong></p></div></body></html>`
};

const SPOT_IDS = ["python", "java", "cpp-dsa", "iot", "cloud-sec", "data-science", "js", "html-css"];
const CATEGORIES = ["All", "Programming", "Web & Frontend", "AI & Data", "Hardware & IoT", "Systems & Cloud"];

export default function HomePage() {
  const { COURSES, currentUser, getCourseProgress, getCertificateForCourse, getOverallStats } = usePaadasalai();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSpy, setActiveSpy] = useState("top");
  const [activeCat, setActiveCat] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [spotId, setSpotId] = useState("python");
  const [editorCode, setEditorCode] = useState(PRESETS.web);
  const [previewDoc, setPreviewDoc] = useState(PRESETS.web);

  useEffect(() => {
    document.body.classList.remove("no-subnav");
    document.title = "Paadasalai — Inclusive Multi-Course Learning & Certification Platform";
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("[data-spy-section]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSpy(e.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const allCourses = Object.values(COURSES);
  const stats = getOverallStats();
  const spotCourse = COURSES[spotId] || COURSES.python;
  const spotMod = spotCourse.modules[0];

  const scrollToSection = (id) => {
    setSidebarOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveCat("All");
    setAppliedSearch(searchInput);
    scrollToSection("courses");
  };

  const filteredCourses = allCourses.filter((c) => {
    const catOk = activeCat === "All" || c.category === activeCat;
    const q = appliedSearch.trim().toLowerCase();
    const keywords = `${c.title} ${c.shortTitle} ${c.category} ${c.desc} ${c.modules.map((m) => m.title).join(" ")}`.toLowerCase();
    return catOk && (!q || keywords.includes(q));
  });

  return (
    <>
      <Header
        showToggle
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        navLinks={[
          { label: "All 12 Courses", href: "#courses" },
          { label: "Course Preview", href: "#spotlight" },
          { label: "Code Sandbox", href: "#try-it" },
          { label: "Certification", to: "/certificate" },
          { label: "Help & Roadmap", to: "/support" }
        ]}
        subnavItems={allCourses}
        subnavId="home-subnav"
      />

      <div className="page-with-sidebar">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} ariaLabel="Course and page navigation">
          <div className="sb-group">
            <p className="sb-heading">On This Page</p>
            <div className="sb-nav">
              <a
                className={`sb-link${activeSpy === "top" ? " is-active" : ""}`}
                href="#top"
                data-scrollspy="top"
                onClick={(e) => { e.preventDefault(); scrollToSection("top"); }}
              >
                Home &amp; Search
              </a>
              <a
                className={`sb-link${activeSpy === "courses" ? " is-active" : ""}`}
                href="#courses"
                data-scrollspy="courses"
                onClick={(e) => { e.preventDefault(); scrollToSection("courses"); }}
              >
                All 12 Courses <span className="sb-badge">12</span>
              </a>
              <a
                className={`sb-link${activeSpy === "spotlight" ? " is-active" : ""}`}
                href="#spotlight"
                data-scrollspy="spotlight"
                onClick={(e) => { e.preventDefault(); scrollToSection("spotlight"); }}
              >
                Interactive Preview
              </a>
              <a
                className={`sb-link${activeSpy === "try-it" ? " is-active" : ""}`}
                href="#try-it"
                data-scrollspy="try-it"
                onClick={(e) => { e.preventDefault(); scrollToSection("try-it"); }}
              >
                Live Code Sandbox
              </a>
              <a
                className={`sb-link${activeSpy === "support-hub" ? " is-active" : ""}`}
                href="#support-hub"
                data-scrollspy="support-hub"
                onClick={(e) => { e.preventDefault(); scrollToSection("support-hub"); }}
              >
                Help &amp; Suggestions
              </a>
            </div>
          </div>

          <div className="sb-group">
            <p className="sb-heading">All 12 Courses (0–100%)</p>
            <div className="sb-nav" id="sidebar-course-links">
              {allCourses.map((c) => {
                const p = getCourseProgress(c.id);
                return (
                  <Link
                    key={c.id}
                    className="sb-link"
                    to={`/course?track=${c.id}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span>{c.shortTitle}</span>
                    <span className="sb-badge">{p.pct}%</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="sb-group">
            <p className="sb-heading">Resources &amp; Support</p>
            <div className="sb-nav">
              <Link className="sb-link" to="/certificate" onClick={() => setSidebarOpen(false)}>
                🎓 Certification Center
              </Link>
              <Link className="sb-link" to="/support#faq" onClick={() => setSidebarOpen(false)}>
                ❓ Help Center &amp; FAQs
              </Link>
              <Link className="sb-link" to="/support#contact" onClick={() => setSidebarOpen(false)}>
                ✉️ Contact &amp; Suggestions
              </Link>
              <Link className="sb-link" to="/support#roadmap" onClick={() => setSidebarOpen(false)}>
                🚀 Future Improvements
              </Link>
              <a className="sb-link" href="lessons/01-html-basics.html" onClick={() => setSidebarOpen(false)}>
                📄 HTML/CSS Reference Lab
              </a>
            </div>
          </div>
        </Sidebar>

        <main id="main-content" className="main-scroll-content">
          {/* Engaging Split Hero */}
          <section id="top" className="w3-hero" data-spy-section>
            <div className="wrap hero-split">
              <div>
                <span className="tag" style={{ background: "rgba(245,209,108,.18)", color: "var(--gold)" }}>
                  ACCESSIBLE FOR EVERY LEARNER · 12 FULL TRACKS
                </span>
                <h1 id="hero-title">
                  {currentUser ? `Welcome back, ${currentUser.name.split(" ")[0]}` : "Learn Without Barriers"}
                </h1>
                <p className="w3-hero-sub">
                  Video classes with transcripts, downloadable study notes, quizzes, final exams, 100% progress tracking, and verified certificates—crafted with dyslexia-friendly and inclusive design.
                </p>
                <form className="w3-search-box" id="hero-search-form" role="search" onSubmit={handleSearchSubmit}>
                  <input
                    type="search"
                    id="hero-search-input"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search 12 courses: Python, Java, C++, IoT, Cloud, React..."
                    aria-label="Search all 12 courses"
                  />
                  <button type="submit">Search</button>
                </form>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".55rem" }}>
                  <a
                    href="#courses"
                    className="w3-pill-btn w3-btn-gold"
                    onClick={(e) => { e.preventDefault(); scrollToSection("courses"); }}
                  >
                    Explore All 12 Courses →
                  </a>
                  <Link to="/certificate" className="w3-pill-btn w3-btn-light">
                    🎓 Certification Center
                  </Link>
                  <button
                    type="button"
                    className="w3-pill-btn w3-btn-dark"
                    onClick={() => document.getElementById("paada-a11y-fab")?.click()}
                  >
                    ♿ Dyslexia &amp; Reading Mode
                  </button>
                </div>
              </div>

              <div className="hero-visual-card">
                <img
                  id="hero-showcase-img"
                  src={getCourseThumbUrl("iot", "12 Inclusive Tracks")}
                  alt="Paadasalai multi-course learning preview"
                  style={{ borderRadius: "10px", width: "100%" }}
                />
                <div className="hero-feature-pills">
                  <div className="hero-fp">🎬 Video Classes + CC</div>
                  <div className="hero-fp">📝 Full Transcripts</div>
                  <div className="hero-fp">📚 Study Guides (.txt)</div>
                  <div className="hero-fp">🏆 80% Cert / 100% Track</div>
                </div>
              </div>
            </div>
          </section>

          {/* Live 0–100% Personal Stats Strip */}
          <div className="w3-stats-bar">
            <div className="wrap w3-stats-grid">
              <div className="w3-stat">
                <strong id="stat-mods">{stats.totalCompleted} / {stats.totalModules}</strong>
                <span>Modules Completed</span>
              </div>
              <div className="w3-stat">
                <strong id="stat-pct">{stats.overallPct}% / 100%</strong>
                <span>Overall Mastery Track</span>
              </div>
              <div className="w3-stat">
                <strong id="stat-elig">{stats.eligibleCourses} / {stats.totalCourses}</strong>
                <span>Cert-Ready Tracks (80%+)</span>
              </div>
              <div className="w3-stat">
                <strong id="stat-certs">{stats.issuedCerts} Earned</strong>
                <span>Verified Certificates</span>
              </div>
            </div>
          </div>

          {/* All 12 Courses */}
          <section id="courses" className="w3-catalog-section" data-spy-section>
            <div className="wrap">
              <div className="w3-section-head">
                <span className="tag">12 EQUAL-WEIGHT LEARNING TRACKS</span>
                <h2>Explore All Courses</h2>
                <p>
                  Every course includes <strong>5 Video Modules (80%) + Final Exam (20%) = 100% Progress Track</strong>. Reach <strong>80%</strong> to unlock certification and <strong>100%</strong> for full mastery.
                </p>
              </div>

              <div className="cat-filter-bar" role="tablist" aria-label="Filter courses by category">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-pill${activeCat === cat ? " is-active" : ""}`}
                    data-cat={cat}
                    onClick={() => setActiveCat(cat)}
                  >
                    {cat === "All" ? "All 12 Courses" : cat}
                  </button>
                ))}
              </div>

              <div className="w3-course-grid" id="course-cards-grid">
                {filteredCourses.map((c) => {
                  const p = getCourseProgress(c.id);
                  const earned = getCertificateForCourse(c.id);
                  const statusText = earned
                    ? `🎓 Certified (${p.pct}% / 100%)`
                    : p.pct === 100
                      ? `🏆 100% Full Mastery — Apply for Cert!`
                      : p.eligible
                        ? `✅ ${p.pct}% done (Cert unlocked! ${p.pctToFull}% to 100%)`
                        : `${p.pct}% of 100% (${p.pctToCert}% more for 80% Cert)`;

                  return (
                    <article key={c.id} className="w3-course-card" data-category={c.category}>
                      <img className="course-thumb" src={c.thumb} alt={`${c.title} visual cover`} />
                      <div className="course-card-body">
                        <div className="w3-course-top">
                          <span className="w3-course-badge">{c.category}</span>
                          <span className="w3-course-meta">{c.level} · ₹{c.fee} Cert</span>
                        </div>
                        <h3>{c.title}</h3>
                        <p>{c.desc}</p>
                        <div className="course-includes">
                          <span>🎬 5 Videos</span>
                          <span>📝 Transcripts</span>
                          <span>📚 Notes</span>
                          <span>🏁 Final Quiz</span>
                        </div>
                        <div className="card-progress-wrap">
                          <div className="card-progress-row">
                            <span>{p.completed}/{p.total} Mod {p.finalPassed ? "+ Final ✓" : ""}</span>
                            <span>{p.pct}% / 100%</span>
                          </div>
                          <div className="mini-bar" title="Orange pin marks 80% certification threshold; full bar is 100% mastery">
                            <div className="mini-bar-fill" style={{ width: `${p.pct}%` }} />
                            <div className="cert-pin" />
                          </div>
                          <div className={`card-cert-hint${p.eligible || earned ? " is-ready" : ""}`}>
                            {statusText}
                          </div>
                        </div>
                        <div className="w3-course-actions">
                          <Link to={`/course?track=${c.id}`} className="w3-pill-btn w3-btn-green">
                            {p.pct > 0 ? "Continue →" : "Start Class →"}
                          </Link>
                          <Link
                            to={`/certificate?track=${c.id}`}
                            className={`w3-pill-btn ${p.eligible || earned ? "w3-btn-gold" : "w3-btn-light"}`}
                          >
                            {earned ? "View Cert" : "Cert"}
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Balanced Multi-Course Interactive Spotlight */}
          <section id="spotlight" className="w3-band" data-spy-section>
            <div className="wrap">
              <div className="w3-section-head" style={{ marginBottom: "1.1rem" }}>
                <span className="tag">INTERACTIVE CODE &amp; SYLLABUS PREVIEW</span>
                <h2>Preview Any Course Before You Start</h2>
              </div>

              <div className="spotlight-tabs" id="spotlight-tabs">
                {SPOT_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`cat-pill${spotId === id ? " is-active" : ""}`}
                    data-spot={id}
                    onClick={() => setSpotId(id)}
                  >
                    {COURSES[id].shortTitle}
                  </button>
                ))}
              </div>

              <div className="w3-band-grid">
                <div>
                  <img
                    id="spot-img"
                    src={spotCourse.thumb}
                    alt={`${spotCourse.title} banner`}
                    style={{ borderRadius: "12px", marginBottom: "1rem", width: "100%", boxShadow: "var(--shadow)" }}
                  />
                  <h3 id="spot-title" style={{ margin: "0 0 .35rem", fontSize: "1.55rem" }}>
                    {spotCourse.title}
                  </h3>
                  <p id="spot-desc" className="muted" style={{ margin: "0 0 1rem" }}>
                    {spotCourse.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: ".55rem" }}>
                    <Link id="spot-open-btn" to={`/course?track=${spotId}`} className="w3-pill-btn w3-btn-green">
                      Enter Classroom →
                    </Link>
                    <Link id="spot-cert-btn" to={`/certificate?track=${spotId}`} className="w3-pill-btn w3-btn-gold">
                      🎓 Certification Info
                    </Link>
                  </div>
                </div>

                <div className="w3-example-card">
                  <h3 id="spot-mod-heading" style={{ margin: "0 0 .7rem" }}>
                    Module 1: {spotMod.title}
                  </h3>
                  <pre className="w3-code-panel">
                    <code id="spot-code">{spotMod.code}</code>
                  </pre>
                  <div className="output-panel" id="spot-output">
                    Output: {spotMod.output}
                  </div>
                  <Link id="spot-try-btn" to={`/course?track=${spotId}`} className="w3-pill-btn w3-btn-dark">
                    Watch Video Class &amp; Take Quiz »
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Live Code Sandbox */}
          <section id="try-it" className="w3-sandbox-section" data-spy-section>
            <div className="wrap">
              <div className="w3-sandbox-header">
                <div>
                  <span className="tag">LIVE PLAYGROUND</span>
                  <h2 style={{ margin: ".2rem 0 0" }}>Paadasalai Try-It Sandbox</h2>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".45rem" }}>
                  {[
                    { key: "web", label: "Web Card" },
                    { key: "js", label: "Interactive JS" },
                    { key: "iot", label: "IoT Dashboard UI" }
                  ].map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      className="w3-pill-btn w3-btn-light"
                      data-preset={p.key}
                      onClick={() => {
                        setEditorCode(PRESETS[p.key]);
                        setPreviewDoc(PRESETS[p.key]);
                      }}
                    >
                      {p.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="w3-pill-btn w3-btn-green"
                    id="run-code-btn"
                    onClick={() => setPreviewDoc(editorCode)}
                  >
                    Run Code »
                  </button>
                </div>
              </div>
              <div className="w3-sandbox-grid">
                <div className="w3-pane">
                  <div className="w3-pane-bar">
                    <span>Editor (HTML / CSS / JS)</span>
                    <span>Editable</span>
                  </div>
                  <textarea
                    id="code-editor"
                    aria-label="Interactive code editor"
                    value={editorCode}
                    onChange={(e) => setEditorCode(e.target.value)}
                  />
                </div>
                <div className="w3-pane">
                  <div className="w3-pane-bar">
                    <span>Live Output</span>
                    <span>Instant</span>
                  </div>
                  <iframe id="code-preview" title="Live sandbox preview" srcDoc={previewDoc} />
                </div>
              </div>
            </div>
          </section>

          {/* Help Center, Contact, Suggestions & Future Improvements */}
          <section id="support-hub" className="support-band" data-spy-section>
            <div className="wrap">
              <div className="w3-section-head">
                <span className="tag">COMMUNITY &amp; SUPPORT</span>
                <h2>Help Center, Suggestions &amp; Future Roadmap</h2>
                <p>Need assistance with courses, accessibility, or certification? Reach out or vote on upcoming Paadasalai features.</p>
              </div>
              <div className="support-grid">
                <article className="support-card">
                  <div>
                    <span className="tag">FAQ</span>
                    <h3>Help Center</h3>
                    <p>Answers on 80% certification, 100% mastery tracking, video transcripts, and dyslexia tools.</p>
                  </div>
                  <Link to="/support#faq" className="w3-pill-btn w3-btn-light">Browse FAQs →</Link>
                </article>
                <article className="support-card">
                  <div>
                    <span className="tag">SUPPORT</span>
                    <h3>Contact Us</h3>
                    <p>Send a direct message to the Paadasalai team and receive an instant support ticket ID.</p>
                  </div>
                  <Link to="/support#contact" className="w3-pill-btn w3-btn-light">Contact Team →</Link>
                </article>
                <article className="support-card">
                  <div>
                    <span className="tag">FEEDBACK</span>
                    <h3>Suggestions</h3>
                    <p>Request new courses, regional Tamil/Hindi subtitles, or accessibility enhancements.</p>
                  </div>
                  <Link to="/support#suggestions" className="w3-pill-btn w3-btn-light">Share Idea →</Link>
                </article>
                <article className="support-card">
                  <div>
                    <span className="tag">ROADMAP</span>
                    <h3>Future Improvements</h3>
                    <p>See what we're building next—offline PWA mode, AI tutor, and regional sign-language captions—and upvote!</p>
                  </div>
                  <Link to="/support#roadmap" className="w3-pill-btn w3-btn-green">View &amp; Upvote →</Link>
                </article>
              </div>
            </div>
          </section>

          <footer className="footer">
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
              <div><strong>Paadasalai</strong> · Inclusive Learning for Everyone · &copy; 2026 Paadasalai</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                <Link to="/certificate">Certification</Link>
                <Link to="/support#faq">Help Center</Link>
                <Link to="/support#contact">Contact</Link>
                <Link to="/support#roadmap">Future Improvements</Link>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}