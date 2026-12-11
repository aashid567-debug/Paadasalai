import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { usePaadasalai } from "../context/PaadasalaiContext.jsx";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";

const FAQS = [
  {
    open: true,
    q: "How does the 80% Certification vs 100% Overall Progress Track work?",
    a: "Each of our 12 courses has 5 Modules (16% each = 80%) plus 1 Final Course Exam (20%), totaling 100% Overall Mastery. Reaching 80% unlocks your official Certificate application, while passing the Final Exam brings your track to 100%."
  },
  {
    q: "How do I enable Dyslexia-Friendly Mode, High Contrast, or Read Aloud?",
    a: "Click the ♿ Accessibility button in the bottom-right corner of any page. You can switch on Dyslexia-Friendly fonts (Atkinson Hyperlegible & Lexend), wide spacing, soft cream low-glare background, a cursor-tracking Reading Ruler, High Contrast AAA mode, Text Scaling up to 135%, and Page Read Aloud."
  },
  {
    q: "Where can I find video transcripts and downloadable study materials?",
    a: "Inside any course classroom, look directly below the Video Class Player for the 📝 Video Transcript tab (searchable and clickable) and the 📚 Study Materials tab, which includes a one-click Download Study Guide (.txt) button."
  },
  {
    q: "Are there student discounts for certificates?",
    a: "Yes! During checkout on the Certification page, apply promo code STUDENT20 for 20% off or FREE100 for a 100% student fee waiver."
  }
];

const ROADMAP = [
  { id: "rm-1", status: "In Progress", title: "Bilingual Captions & Audio (English + Tamil)", desc: "Switch video narration and transcripts between English and Tamil." },
  { id: "rm-2", status: "Planned", title: "Offline PWA Mode & Downloadable Video Packs", desc: "Learn on low-bandwidth connections with automatic progress sync." },
  { id: "rm-3", status: "Planned", title: "Sign-Language Picture-in-Picture Overlays", desc: "Optional ISL/ASL interpreter overlay on core video lectures." },
  { id: "rm-4", status: "Next Release", title: "In-Browser Python & C++ Code Execution (WASM)", desc: "Run real Python and C++ code directly inside the Try-It Sandbox." },
  { id: "rm-5", status: "Exploring", title: "Peer Study Groups & Live Mentor Q&A", desc: "Collaborate with classmates on final projects and exam prep." }
];

export default function SupportPage() {
  const { currentUser, supportEntries, saveSupportEntry, roadmapVotes, upvoteRoadmap } = usePaadasalai();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [faqQuery, setFaqQuery] = useState("");

  const [ctName, setCtName] = useState(currentUser?.name || "");
  const [ctEmail, setCtEmail] = useState(currentUser?.email || "");
  const [ctTopic, setCtTopic] = useState("Course Content / Video Issue");
  const [ctMsg, setCtMsg] = useState("");
  const [contactAlert, setContactAlert] = useState("");

  const [sgTitle, setSgTitle] = useState("");
  const [sgType, setSgType] = useState("New Course Request");
  const [sgDetails, setSgDetails] = useState("");
  const [suggestAlert, setSuggestAlert] = useState("");

  useEffect(() => {
    document.body.classList.add("no-subnav");
    document.title = "Help Center, Contact & Future Improvements — Paadasalai";
    return () => document.body.classList.remove("no-subnav");
  }, []);

  useEffect(() => {
    if (currentUser) {
      if (!ctName) setCtName(currentUser.name);
      if (!ctEmail) setCtEmail(currentUser.email);
    }
  }, [currentUser, ctName, ctEmail]);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  const scrollToId = (id) => {
    setSidebarOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const tkt = saveSupportEntry({ kind: "Support", subject: ctTopic, message: ctMsg });
    setContactAlert(`Message received! Reference Ticket ID: ${tkt.id}. We will respond shortly.`);
    setCtMsg("");
  };

  const handleSuggestSubmit = (e) => {
    e.preventDefault();
    const tkt = saveSupportEntry({ kind: "Suggestion", subject: sgTitle, message: sgDetails });
    setSuggestAlert(`Thank you! Suggestion logged under ${tkt.id}.`);
    setSgTitle("");
    setSgDetails("");
  };

  return (
    <>
      <Header
        showToggle
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        sidebarLabel="Toggle navigation"
        navLinks={[
          { label: "Home", to: "/" },
          { label: "Help Center", href: "#faq" },
          { label: "Contact", href: "#contact" },
          { label: "Suggestions", href: "#suggestions" },
          { label: "Roadmap", href: "#roadmap" }
        ]}
      />

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} ariaLabel="Support and site navigation">
        <div className="sb-group">
          <p className="sb-heading">On This Page</p>
          <div className="sb-nav">
            <a className="sb-link is-active" href="#faq" onClick={(e) => { e.preventDefault(); scrollToId("faq"); }}>
              ❓ Help Center FAQs
            </a>
            <a className="sb-link" href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}>
              ✉️ Contact Us
            </a>
            <a className="sb-link" href="#suggestions" onClick={(e) => { e.preventDefault(); scrollToId("suggestions"); }}>
              💡 Suggestions
            </a>
            <a className="sb-link" href="#roadmap" onClick={(e) => { e.preventDefault(); scrollToId("roadmap"); }}>
              🚀 Future Improvements
            </a>
          </div>
        </div>
        <div className="sb-group">
          <p className="sb-heading">Platform</p>
          <div className="sb-nav">
            <Link className="sb-link" to="/" onClick={() => setSidebarOpen(false)}>
              🏠 Home &amp; All 12 Courses
            </Link>
            <Link className="sb-link" to="/certificate" onClick={() => setSidebarOpen(false)}>
              🎓 Certification Center
            </Link>
          </div>
        </div>
      </Sidebar>

      <section className="support-hero">
        <div className="wrap">
          <span className="tag" style={{ background: "rgba(245,209,108,.2)", color: "var(--gold)" }}>
            PAADASALAI SUPPORT &amp; COMMUNITY
          </span>
          <h1 style={{ margin: ".4rem 0 .45rem" }}>Help Center, Feedback &amp; Future Roadmap</h1>
          <p style={{ margin: "0 auto", maxWidth: "620px", color: "#d6ebe3" }}>
            Find quick answers, reach our support team, share suggestions, and vote on upcoming inclusive learning features.
          </p>
        </div>
      </section>

      <main id="main-content" className="wrap" style={{ padding: "2.2rem 0 3.5rem" }}>
        {/* Help Center FAQs */}
        <section id="faq">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1.1rem" }}>
            <div>
              <span className="tag">HELP CENTER</span>
              <h2 style={{ margin: ".25rem 0 0" }}>Frequently Asked Questions</h2>
            </div>
            <input
              type="search"
              id="faq-search"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder="Search help topics..."
              style={{ padding: ".55rem 1rem", border: "1px solid var(--border)", borderRadius: "999px", font: "inherit", width: "min(300px,100%)" }}
            />
          </div>

          <div id="faq-list">
            {FAQS.filter(
              (f) => !faqQuery.trim() || `${f.q} ${f.a}`.toLowerCase().includes(faqQuery.trim().toLowerCase())
            ).map((f) => (
              <details key={f.q} className="faq-item" open={f.open}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact Us & Suggestions Side-by-Side */}
        <section className="two-col">
          <div className="box" id="contact">
            <span className="tag">DIRECT SUPPORT</span>
            <h2 style={{ margin: ".35rem 0 .85rem" }}>Contact Us</h2>
            {contactAlert && (
              <div id="contact-alert" className="alert-msg success" role="alert">
                {contactAlert}
              </div>
            )}
            <form id="contact-form" onSubmit={handleContactSubmit}>
              <div className="field">
                <label htmlFor="ct-name">Your Name</label>
                <input id="ct-name" type="text" required placeholder="e.g., Aashid" value={ctName} onChange={(e) => setCtName(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="ct-email">Email Address</label>
                <input id="ct-email" type="email" required placeholder="you@example.com" value={ctEmail} onChange={(e) => setCtEmail(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="ct-topic">Category</label>
                <select id="ct-topic" value={ctTopic} onChange={(e) => setCtTopic(e.target.value)}>
                  <option>Course Content / Video Issue</option>
                  <option>Accessibility &amp; Dyslexia Assistance</option>
                  <option>Certification &amp; Payment</option>
                  <option>Account &amp; Progress Sync</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="ct-msg">Message</label>
                <textarea id="ct-msg" rows={3} required placeholder="Describe how we can help..." value={ctMsg} onChange={(e) => setCtMsg(e.target.value)} />
              </div>
              <button type="submit" className="w3-pill-btn w3-btn-green" style={{ width: "100%" }}>
                Send Support Message →
              </button>
            </form>
          </div>

          <div className="box" id="suggestions">
            <span className="tag">SHAPE PAADASALAI</span>
            <h2 style={{ margin: ".35rem 0 .85rem" }}>Suggestions &amp; Course Requests</h2>
            {suggestAlert && (
              <div id="suggest-alert" className="alert-msg success" role="alert">
                {suggestAlert}
              </div>
            )}
            <form id="suggest-form" onSubmit={handleSuggestSubmit}>
              <div className="field">
                <label htmlFor="sg-title">Suggestion / Feature Title</label>
                <input id="sg-title" type="text" required placeholder="e.g., Add Tamil audio transcripts" value={sgTitle} onChange={(e) => setSgTitle(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="sg-type">Area</label>
                <select id="sg-type" value={sgType} onChange={(e) => setSgType(e.target.value)}>
                  <option>New Course Request</option>
                  <option>Accessibility Improvement</option>
                  <option>Video &amp; Quiz Feature</option>
                  <option>UI / Mobile Experience</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="sg-details">Details</label>
                <textarea id="sg-details" rows={4} required placeholder="Tell us how this would make learning better..." value={sgDetails} onChange={(e) => setSgDetails(e.target.value)} />
              </div>
              <button type="submit" className="w3-pill-btn w3-btn-dark" style={{ width: "100%" }}>
                Submit Suggestion →
              </button>
            </form>
          </div>
        </section>

        {/* Future Improvements Public Roadmap */}
        <section id="roadmap" style={{ marginTop: "2.2rem" }}>
          <span className="tag">PUBLIC ROADMAP</span>
          <h2 style={{ margin: ".3rem 0 .4rem" }}>Future Improvements &amp; Planned Releases</h2>
          <p className="muted" style={{ margin: "0 0 1.15rem" }}>
            Upvote the features you want us to prioritize next:
          </p>
          <div id="roadmap-list">
            {ROADMAP.map((item) => (
              <div key={item.id} className="roadmap-item">
                <div>
                  <span className="tag">{item.status}</span>
                  <h3 style={{ margin: ".3rem 0 .2rem", fontSize: "1.05rem" }}>{item.title}</h3>
                  <p className="muted" style={{ margin: 0, fontSize: ".87rem" }}>{item.desc}</p>
                </div>
                <button
                  type="button"
                  className="w3-pill-btn w3-btn-light"
                  data-vote={item.id}
                  onClick={() => upvoteRoadmap(item.id)}
                >
                  ▲ {roadmapVotes[item.id] || 0}
                </button>
              </div>
            ))}
          </div>

          <div className="box" style={{ marginTop: "1.5rem" }}>
            <h3 style={{ margin: "0 0 .6rem" }}>Your Recent Submissions &amp; Tickets</h3>
            <div id="recent-submissions" className="muted">
              {supportEntries.length === 0
                ? "No support tickets or suggestions submitted yet."
                : supportEntries.slice(0, 5).map((x) => (
                    <div
                      key={x.id}
                      style={{
                        padding: ".55rem .75rem",
                        marginBottom: ".45rem",
                        background: "var(--page)",
                        borderRadius: "8px",
                        border: "1px solid var(--border)"
                      }}
                    >
                      <strong>{x.id} · [{x.kind}]</strong> {x.subject}{" "}
                      <span style={{ fontSize: ".78rem" }}>({x.createdAt})</span>
                    </div>
                  ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <strong>Paadasalai</strong> · Support &amp; Accessibility Hub · <Link to="/">Back to All 12 Courses</Link>
        </div>
      </footer>
    </>
  );
}