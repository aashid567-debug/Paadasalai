import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { usePaadasalai } from "../context/PaadasalaiContext.jsx";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";

export default function CoursePage() {
  const {
    COURSES,
    getCourseProgress,
    setModuleDone,
    toggleModuleDone,
    saveFinalExamResult,
    getCertificateForCourse,
    speakText,
    stopSpeech
  } = usePaadasalai();

  const [searchParams] = useSearchParams();
  const trackId = COURSES[searchParams.get("track")] ? searchParams.get("track") : "python";
  const course = COURSES[trackId];

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mode, setMode] = useState(searchParams.get("exam") === "1" ? "exam" : "module");
  const [modIdx, setModIdx] = useState(() =>
    Math.min(Math.max(parseInt(searchParams.get("m") || "0", 10) || 0, 0), course.modules.length - 1)
  );
  const [activeTab, setActiveTab] = useState("overview");

  // Video Class Player State
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ccOn, setCcOn] = useState(true);
  const [speed, setSpeed] = useState(1);
  const playingRef = useRef(false);
  const timerRef = useRef(null);

  // Transcript, Quiz, Final Exam & Sandbox Modal State
  const [transcriptQuery, setTranscriptQuery] = useState("");
  const [quizInput, setQuizInput] = useState("");
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [copied, setCopied] = useState(false);
  const [examAnswers, setExamAnswers] = useState({});
  const [examAlert, setExamAlert] = useState(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [modalCode, setModalCode] = useState("");
  const [modalPreview, setModalPreview] = useState("");

  const stopVideo = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    clearTimeout(timerRef.current);
    stopSpeech();
  }, [stopSpeech]);

  useEffect(() => {
    document.body.classList.remove("no-subnav");
    document.title = `${course.title} — Paadasalai`;
    setModIdx(0);
    setMode(searchParams.get("exam") === "1" ? "exam" : "module");
    setSlideIdx(0);
    setQuizInput("");
    setQuizFeedback(null);
    setExamAnswers({});
    setExamAlert(null);
    stopVideo();
  }, [trackId, course.title, searchParams, stopVideo]);

  useEffect(() => () => stopVideo(), [stopVideo]);

  const mod = course.modules[modIdx] || course.modules[0];
  const seg = mod.transcript[slideIdx] || mod.transcript[0];

  const startSlidePlayback = useCallback((targetIdx, playbackRate) => {
    const currentSeg = mod.transcript[targetIdx];
    if (!currentSeg) return;
    setSlideIdx(targetIdx);

    const advance = () => {
      if (!playingRef.current) return;
      if (targetIdx < mod.transcript.length - 1) {
        startSlidePlayback(targetIdx + 1, playbackRate);
      } else {
        stopVideo();
      }
    };

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(currentSeg.text);
      utt.rate = playbackRate;
      utt.onend = () => {
        timerRef.current = setTimeout(advance, 500);
      };
      window.speechSynthesis.speak(utt);
    } else {
      timerRef.current = setTimeout(advance, Math.round(5000 / playbackRate));
    }
  }, [mod.transcript, stopVideo]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopVideo();
    } else {
      playingRef.current = true;
      setIsPlaying(true);
      startSlidePlayback(slideIdx, speed);
    }
  };

  const p = getCourseProgress(trackId);
  const earned = getCertificateForCourse(trackId);
  const certUrl = `/certificate?track=${trackId}`;

  const bannerMsg = earned
    ? `Certified! Credential ID: ${earned.credentialId} · Overall Progress: ${p.pct}% / 100%.`
    : p.pct === 100
      ? "100% Full Course Mastery achieved! Apply for your verified certificate now."
      : p.eligible
        ? `You reached ${p.pct}% (80% certification unlocked!). Complete the Final Exam to reach 100% overall mastery.`
        : `Progress: ${p.pct}% of 100%. Earn ${p.pctToCert}% more to unlock your certificate at 80%.`;

  const applyBtnText = earned
    ? "View Certificate 🎓"
    : p.eligible
      ? "Apply for Certificate →"
      : `Cert (${p.pct}% / 80%)`;

  const handleDownloadNotes = () => {
    const txt = `PAADASALAI STUDY GUIDE\nCourse: ${course.title}\nModule ${modIdx + 1}: ${mod.title}\n\nSUMMARY\n${mod.summary}\n\nSTUDY NOTES\n- ${mod.studyNotes.join("\n- ")}\n\nCODE EXAMPLE\n${mod.code}\n\nEXPECTED OUTPUT\n${mod.output}\n\nVIDEO TRANSCRIPT\n${mod.transcript.map((s) => `[${s.time}] ${s.text}`).join("\n")}\n`;
    const blob = new Blob([txt], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${course.id}-module-${modIdx + 1}-study-guide.txt`;
    a.click();
  };

  const handleQuizVerify = () => {
    if (quizInput.trim().toLowerCase() === mod.quiz.answer.toLowerCase()) {
      setModuleDone(trackId, mod.id, true);
      setQuizFeedback({ ok: true, text: "Correct! Module marked complete (+16%) ✓" });
    } else {
      setQuizFeedback({ ok: false, text: `Not quite — Hint: ${mod.quiz.hint}` });
    }
  };

  const handleFinalExamSubmit = (e) => {
    e.preventDefault();
    let score = 0;
    course.finalExam.forEach((q, qi) => {
      if (parseInt(examAnswers[qi], 10) === q.ans) score++;
    });
    const res = saveFinalExamResult(trackId, score, course.finalExam.length);
    if (res.passed) {
      setExamAlert({
        type: "success",
        text: `Congratulations! You scored ${res.score}/${res.total} (${res.pct}%) — Final Exam Passed (+20% added to your 100% Progress Track)!`
      });
    } else {
      setExamAlert({
        type: "error",
        text: `You scored ${res.score}/${res.total} (${res.pct}%). Score at least 60% (3/4) to pass and earn the +20% mastery credit.`
      });
    }
  };

  const openSandboxModal = () => {
    const html =
      mod.sandboxHtml ||
      `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><h3 style="color:#176b55;">${mod.title}</h3><pre style="background:#f1f5f4;padding:12px;border-radius:8px;">${mod.code.replace(/</g, "&lt;")}</pre><pre style="background:#102d27;color:#c7f0e2;padding:12px;border-radius:8px;">${mod.output.replace(/</g, "&lt;")}</pre></body></html>`;
    setModalCode(html);
    setModalPreview(html);
    setSandboxOpen(true);
  };

  const isDone = p.doneIds.has(mod.id);

  return (
    <>
      <Header
        showToggle
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        sidebarLabel="Toggle syllabus"
        navLinks={[
          { label: "Home", to: "/" },
          { label: "All 12 Courses", to: "/#courses" },
          { label: "Certification", to: "/certificate" },
          { label: "Help Center", to: "/support" }
        ]}
        subnavItems={Object.values(COURSES).map((c) => ({ ...c, isCurrent: c.id === trackId }))}
        subnavId="course-subnav"
      />

      <div className="page-with-sidebar">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} ariaLabel="Course syllabus">
          <div className="sb-group">
            <p className="sb-heading" id="sb-cat">{course.category}</p>
            <h3 id="sb-title" style={{ margin: ".2rem .6rem .5rem", fontSize: "1.05rem" }}>
              {course.title}
            </h3>
            <div style={{ padding: "0 .6rem .75rem" }}>
              <div className="card-progress-row">
                <span id="sb-prog-label">{p.completed}/{p.total} Mod {p.finalPassed ? "+ Final" : ""}</span>
                <span id="sb-prog-pct">{p.pct}% / 100%</span>
              </div>
              <div className="mini-bar">
                <div className="mini-bar-fill" id="sb-prog-fill" style={{ width: `${p.pct}%` }} />
                <div className="cert-pin" />
              </div>
            </div>
            <div className="sb-nav" id="sb-module-list">
              {course.modules.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  className={`sb-link${mode === "module" && i === modIdx ? " is-active" : ""}`}
                  onClick={() => {
                    stopVideo();
                    setMode("module");
                    setModIdx(i);
                    setSlideIdx(0);
                    setQuizInput("");
                    setQuizFeedback(null);
                    setSidebarOpen(false);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <span>
                    <span className="sb-lesson-num">0{i + 1}</span>
                    {m.title}
                  </span>
                  <span className="sb-done-tick">{p.doneIds.has(m.id) ? "✓" : ""}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sb-group">
            <p className="sb-heading">Final Assessment (+20%)</p>
            <div className="sb-nav">
              <button
                type="button"
                className={`sb-link${mode === "exam" ? " is-active" : ""}`}
                id="sb-final-exam-btn"
                onClick={() => {
                  stopVideo();
                  setMode("exam");
                  setSidebarOpen(false);
                  window.scrollTo({ top: 0 });
                }}
              >
                <span>🏁 Final Course Quiz</span>
                <span className="sb-done-tick" id="sb-exam-tick">{p.finalPassed ? "✓" : ""}</span>
              </button>
            </div>
          </div>

          <div className="sb-group" style={{ padding: "0 .4rem" }}>
            <Link
              id="sb-cert-link"
              to={certUrl}
              className="w3-pill-btn w3-btn-gold"
              style={{ width: "100%" }}
              onClick={() => setSidebarOpen(false)}
            >
              🎓 Apply for Certificate
            </Link>
          </div>
        </Sidebar>

        <main id="main-content" className="main-scroll-content" style={{ padding: "1.4rem 0 3.2rem" }}>
          <div className="wrap">
            {/* 0%–100% Progress Track Banner */}
            <section className="cert-banner" aria-label="Course progress toward certification">
              <div>
                <span className="tag" style={{ background: "rgba(245,209,108,.18)", color: "var(--gold)" }}>
                  0%–100% PROGRESS TRACK · 80% FOR CERTIFICATION
                </span>
                <div className="cert-metrics">
                  <span>Modules: <strong id="bn-mods">{p.completed}/{p.total} ({p.modulePct}%)</strong></span>
                  <span>
                    Final Quiz:{" "}
                    <strong id="bn-exam">
                      {p.finalPassed ? `Passed (${p.examRec.score}/${p.examRec.total} · +20%)` : "Pending (+20%)"}
                    </strong>
                  </span>
                  <span>Overall Progress: <strong id="bn-total">{p.pct}% / 100%</strong></span>
                </div>
                <div className="cert-track-bar" title="White line = 80% Certification Threshold; Full bar = 100% Mastery">
                  <div className="cert-track-fill" id="bn-fill" style={{ width: `${p.pct}%` }} />
                  <div className="cert-threshold-mark" />
                </div>
                <p id="bn-msg" style={{ margin: ".5rem 0 0", fontSize: ".85rem", color: "#c9e5dc" }}>
                  {bannerMsg}
                </p>
              </div>
              <Link id="apply-cert-btn" to={certUrl} className="w3-pill-btn w3-btn-gold" style={{ padding: ".72rem 1.25rem" }}>
                {applyBtnText}
              </Link>
            </section>

            {mode === "module" ? (
              <article className="classroom-card" id="module-view">
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: ".75rem" }}>
                  <span className="tag" id="mod-badge">
                    MODULE {modIdx + 1} OF {course.modules.length} · {mod.duration} · +16%
                  </span>
                  <button
                    type="button"
                    className={`w3-pill-btn ${isDone ? "w3-btn-green" : "w3-btn-light"}`}
                    id="toggle-done-btn"
                    onClick={() => toggleModuleDone(trackId, mod.id)}
                  >
                    {isDone ? "Completed ✓" : "Mark Module Complete ✓"}
                  </button>
                </div>
                <h1 id="mod-title" style={{ margin: ".4rem 0 .25rem", fontSize: "clamp(1.5rem,3.2vw,2.15rem)" }}>
                  {mod.title}
                </h1>

                {/* Interactive Video Lecture Player */}
                <section className="video-stage" aria-label="Video class player">
                  <div className="video-screen">
                    <div className="video-slide-tag" id="vid-tag">
                      VIDEO CLASS · CHAPTER {slideIdx + 1} OF {mod.transcript.length}
                    </div>
                    <div className="video-slide-title" id="vid-slide-title">{mod.title}</div>
                    <div className="video-slide-body" id="vid-slide-body">{seg.text}</div>
                    {ccOn && (
                      <div className="video-captions" id="vid-captions" aria-live="polite">
                        [CC {seg.time}] {seg.text}
                      </div>
                    )}
                  </div>
                  <div className="video-controls">
                    <button
                      type="button"
                      className="w3-pill-btn w3-btn-gold"
                      id="vid-play-btn"
                      style={{ padding: ".38rem .9rem" }}
                      onClick={handleTogglePlay}
                    >
                      {isPlaying ? "⏸ Pause" : "▶ Play Class"}
                    </button>
                    <input
                      type="range"
                      id="vid-scrub"
                      className="video-progress"
                      min="0"
                      max={mod.transcript.length - 1}
                      value={slideIdx}
                      aria-label="Lecture progress"
                      onChange={(e) => {
                        const nextIdx = parseInt(e.target.value, 10);
                        setSlideIdx(nextIdx);
                        if (isPlaying) startSlidePlayback(nextIdx, speed);
                      }}
                    />
                    <span id="vid-time" style={{ fontSize: ".8rem", fontFamily: "monospace" }}>
                      {seg.time} / 02:30
                    </span>
                    <select
                      id="vid-speed"
                      aria-label="Playback speed"
                      value={speed}
                      onChange={(e) => setSpeed(parseFloat(e.target.value))}
                      style={{ padding: ".32rem .5rem", borderRadius: "6px", background: "#163d35", color: "#fff", border: "1px solid #487366" }}
                    >
                      <option value="0.75">0.75x</option>
                      <option value="1">1.0x</option>
                      <option value="1.25">1.25x</option>
                      <option value="1.5">1.5x</option>
                    </select>
                    <button
                      type="button"
                      className="w3-pill-btn w3-btn-light"
                      id="vid-cc-btn"
                      style={{ padding: ".32rem .75rem", fontSize: ".8rem" }}
                      onClick={() => setCcOn((c) => !c)}
                    >
                      {ccOn ? "CC: ON" : "CC: OFF"}
                    </button>
                  </div>
                </section>

                {/* 4 Learning Tabs */}
                <div className="mod-tabs" role="tablist">
                  {[
                    { id: "overview", label: "💻 Overview & Code" },
                    { id: "transcript", label: "📝 Video Transcript" },
                    { id: "materials", label: "📚 Study Materials" },
                    { id: "quiz", label: "✅ Module Quiz" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`mod-tab${activeTab === tab.id ? " is-active" : ""}`}
                      data-tab={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab 1: Overview & Code */}
                <div className={`tab-pane${activeTab === "overview" ? " is-active" : ""}`} id="pane-overview">
                  <p id="mod-summary">{mod.summary}</p>
                  <ul id="mod-points" style={{ paddingLeft: "1.3rem" }}>
                    {mod.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                  <div className="w3-example-card" style={{ marginTop: "1rem" }}>
                    <h3 style={{ margin: "0 0 .6rem" }}>Code Example</h3>
                    <pre className="w3-code-panel">
                      <code id="mod-code">{mod.code}</code>
                    </pre>
                    <div className="output-panel" id="mod-output">
                      Output: {mod.output}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem" }}>
                      <button type="button" className="w3-pill-btn w3-btn-green" id="open-sandbox-btn" onClick={openSandboxModal}>
                        Try in Sandbox »
                      </button>
                      <button
                        type="button"
                        className="w3-pill-btn w3-btn-light"
                        id="copy-code-btn"
                        onClick={() => {
                          navigator.clipboard?.writeText(mod.code);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 1400);
                        }}
                      >
                        {copied ? "Copied ✓" : "Copy Code"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tab 2: Video Transcript */}
                <div className={`tab-pane${activeTab === "transcript" ? " is-active" : ""}`} id="pane-transcript">
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: ".75rem", marginBottom: ".85rem" }}>
                    <input
                      type="search"
                      id="transcript-search"
                      value={transcriptQuery}
                      onChange={(e) => setTranscriptQuery(e.target.value)}
                      placeholder="Search transcript lines..."
                      style={{ padding: ".48rem .9rem", border: "1px solid var(--border)", borderRadius: "999px", font: "inherit", width: "min(280px,100%)" }}
                    />
                    <button
                      type="button"
                      className="w3-pill-btn w3-btn-green"
                      id="read-transcript-btn"
                      onClick={() => speakText(mod.transcript.map((s) => s.text).join(" "), 0.95)}
                    >
                      🔊 Read Full Transcript Aloud
                    </button>
                  </div>
                  <div id="transcript-list">
                    {mod.transcript
                      .filter((s) => !transcriptQuery.trim() || s.text.toLowerCase().includes(transcriptQuery.trim().toLowerCase()))
                      .map((s, si) => (
                        <div
                          key={s.time}
                          className={`transcript-line${si === slideIdx ? " is-active" : ""}`}
                          onClick={() => setSlideIdx(si)}
                        >
                          <span className="ts-badge">{s.time}</span>
                          <span>{s.text}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Tab 3: Study Materials */}
                <div className={`tab-pane${activeTab === "materials" ? " is-active" : ""}`} id="pane-materials">
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: ".75rem", marginBottom: "1rem" }}>
                    <h3 style={{ margin: 0 }}>Structured Study Notes &amp; Cheat Sheet</h3>
                    <button type="button" className="w3-pill-btn w3-btn-green" id="download-notes-btn" onClick={handleDownloadNotes}>
                      ⬇ Download Study Guide (.txt)
                    </button>
                  </div>
                  <div id="study-notes-list">
                    {mod.studyNotes.map((n, i) => (
                      <div key={i} className="study-card">{n}</div>
                    ))}
                  </div>
                  {course.hasStandaloneLessons && (
                    <div id="standalone-ref-box" style={{ marginTop: "1rem", padding: "1rem", background: "var(--accent-soft)", borderRadius: "10px" }}>
                      <strong>Bonus Lab Pages:</strong> Explore all 16 standalone HTML &amp; CSS practice pages starting at{" "}
                      <a href="lessons/01-html-basics.html">Lesson 01: HTML Basics →</a>
                    </div>
                  )}
                </div>

                {/* Tab 4: Module Quiz */}
                <div className={`tab-pane${activeTab === "quiz" ? " is-active" : ""}`} id="pane-quiz">
                  <h3 style={{ margin: "0 0 .35rem" }}>Module Checkpoint Quiz</h3>
                  <p className="muted" style={{ margin: "0 0 .75rem" }}>
                    Pass this quick syntax check to automatically mark this module complete (+16%).
                  </p>
                  <strong id="quiz-prompt">{mod.quiz.prompt}</strong>
                  <div className="quiz-snippet" id="quiz-snippet">
                    {mod.quiz.before}
                    <input
                      type="text"
                      id="quiz-inp"
                      autoComplete="off"
                      aria-label="Quiz answer"
                      value={quizInput}
                      onChange={(e) => setQuizInput(e.target.value)}
                    />
                    {mod.quiz.after}
                  </div>
                  <button type="button" className="w3-pill-btn w3-btn-green" id="quiz-submit-btn" onClick={handleQuizVerify}>
                    Verify Answer »
                  </button>
                  {quizFeedback && (
                    <p
                      id="quiz-feedback"
                      style={{ margin: ".7rem 0 0", fontWeight: 750, color: quizFeedback.ok ? "var(--accent)" : "#b91c1c" }}
                      aria-live="polite"
                    >
                      {quizFeedback.text}
                    </p>
                  )}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", gap: ".75rem", marginTop: "1.75rem", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
                  <button
                    type="button"
                    className="w3-pill-btn w3-btn-light"
                    id="prev-mod-btn"
                    disabled={modIdx === 0}
                    onClick={() => {
                      stopVideo();
                      setModIdx((i) => Math.max(0, i - 1));
                      setSlideIdx(0);
                      setQuizInput("");
                      setQuizFeedback(null);
                      window.scrollTo({ top: 0 });
                    }}
                  >
                    ❮ Previous
                  </button>
                  <button
                    type="button"
                    className="w3-pill-btn w3-btn-green"
                    id="next-mod-btn"
                    onClick={() => {
                      stopVideo();
                      if (modIdx < course.modules.length - 1) {
                        setModIdx((i) => i + 1);
                        setSlideIdx(0);
                        setQuizInput("");
                        setQuizFeedback(null);
                      } else {
                        setMode("exam");
                      }
                      window.scrollTo({ top: 0 });
                    }}
                  >
                    {modIdx === course.modules.length - 1 ? "Take Final Exam (+20%) ❯" : "Next Module ❯"}
                  </button>
                </div>
              </article>
            ) : (
              /* FINAL COURSE EXAM VIEW */
              <article className="classroom-card" id="exam-view">
                <span className="tag">FINAL COURSE ASSESSMENT · +20% TOWARD 100% MASTERY</span>
                <h1 id="exam-title" style={{ margin: ".4rem 0 .35rem" }}>
                  {course.title} — Final Exam
                </h1>
                <p className="muted" style={{ margin: "0 0 1.25rem" }}>
                  Score at least <strong>60% (3 of 4)</strong> to pass the Final Assessment and earn the remaining 20% toward 100% overall course mastery.
                </p>
                <form id="final-exam-form" onSubmit={handleFinalExamSubmit}>
                  <div id="exam-questions-slot">
                    {course.finalExam.map((q, qi) => (
                      <div key={qi} className="exam-q-card">
                        <strong>Q{qi + 1}. {q.q}</strong>
                        {q.options.map((opt, oi) => (
                          <label key={oi} className="exam-opt">
                            <input
                              type="radio"
                              name={`eq-${qi}`}
                              value={oi}
                              required
                              checked={String(examAnswers[qi]) === String(oi)}
                              onChange={() => setExamAnswers((prev) => ({ ...prev, [qi]: oi }))}
                            />{" "}
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    ))}
                  </div>
                  <button type="submit" className="w3-pill-btn w3-btn-green" style={{ padding: ".72rem 1.4rem" }}>
                    Submit Final Quiz »
                  </button>
                </form>
                {examAlert && (
                  <div id="exam-result-box" className={`alert-msg ${examAlert.type}`} style={{ marginTop: "1rem" }} aria-live="polite">
                    {examAlert.text}
                  </div>
                )}
              </article>
            )}
          </div>
        </main>
      </div>

      {/* Sandbox Modal */}
      <div className={`w3-modal-backdrop${sandboxOpen ? " is-open" : ""}`} id="sandbox-modal">
        <div className="w3-modal">
          <div className="w3-modal-head">
            <div>
              <span className="tag">LIVE SANDBOX</span>
              <h3 id="sandbox-title" style={{ margin: ".25rem 0 0" }}>{mod.title}</h3>
            </div>
            <button type="button" className="w3-close-btn" id="close-sandbox-btn" onClick={() => setSandboxOpen(false)}>
              ✕
            </button>
          </div>
          <div className="w3-sandbox-grid" style={{ marginTop: "1rem" }}>
            <div className="w3-pane">
              <div className="w3-pane-bar">
                <span>Editor</span>
                <button
                  type="button"
                  className="w3-pill-btn w3-btn-green"
                  style={{ padding: ".22rem .75rem", fontSize: ".78rem" }}
                  id="modal-run-btn"
                  onClick={() => setModalPreview(modalCode)}
                >
                  Run »
                </button>
              </div>
              <textarea id="modal-editor" value={modalCode} onChange={(e) => setModalCode(e.target.value)} />
            </div>
            <div className="w3-pane">
              <div className="w3-pane-bar">
                <span>Preview</span>
                <span>Live</span>
              </div>
              <iframe id="modal-preview" title="Preview" srcDoc={modalPreview} />
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="wrap">
          <strong>Paadasalai</strong> · Inclusive Video Classroom · <Link to="/">All 12 Courses</Link> ·{" "}
          <Link to="/support">Help Center</Link>
        </div>
      </footer>
    </>
  );
}