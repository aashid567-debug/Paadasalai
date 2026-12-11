import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { usePaadasalai } from "../context/PaadasalaiContext.jsx";
import Header from "../components/Header.jsx";

export default function AuthPage() {
  const { signUp, login, loginDemo } = usePaadasalai();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [mode, setMode] = useState(searchParams.get("mode") === "signup" ? "signup" : "login");
  const [errorMsg, setErrorMsg] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPass, setSignupPass] = useState("");
  const [signupGoal, setSignupGoal] = useState("Full-Stack Developer");

  useEffect(() => {
    document.body.classList.add("no-subnav");
    document.title = "Log In or Sign Up — Paadasalai";
    return () => document.body.classList.remove("no-subnav");
  }, []);

  useEffect(() => {
    const paramMode = searchParams.get("mode");
    if (paramMode === "signup" || paramMode === "login") {
      setMode(paramMode);
      setErrorMsg("");
    }
  }, [searchParams]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMsg("");
    setSearchParams({ mode: nextMode });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const res = login({ email: loginEmail, password: loginPass });
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    navigate("/");
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const res = signUp({
      name: signupName,
      email: signupEmail,
      password: signupPass,
      goal: signupGoal
    });
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    navigate("/");
  };

  const handleDemoLogin = () => {
    loginDemo();
    navigate("/");
  };

  return (
    <>
      <Header
        showToggle={false}
        navLinks={[
          { label: "Home", to: "/" },
          { label: "All 12 Courses", to: "/#courses" },
          { label: "Certification", to: "/certificate" },
          { label: "Help Center", to: "/support" }
        ]}
      />

      <main id="main-content" className="auth-shell">
        <section className="auth-brand-pane">
          <span className="tag" style={{ background: "rgba(245,209,108,.18)", color: "var(--gold)", alignSelf: "flex-start" }}>
            PAADASALAI STUDENT PORTAL
          </span>
          <h1>
            Track Your Learning. <span>Earn Verified Certificates.</span>
          </h1>
          <p style={{ color: "#d8ece5", maxWidth: "480px", margin: 0 }}>
            Sign in to save your 0%–100% progress across all 12 courses, unlock certification at 80% completion, and sync your dyslexia and reading preferences.
          </p>
          <ul className="auth-perks">
            <li>
              <span className="perk-dot" aria-hidden="true">✓</span>
              <span>12 complete courses with video classes, transcripts &amp; notes</span>
            </li>
            <li>
              <span className="perk-dot" aria-hidden="true">✓</span>
              <span>80% progress unlocks verified Paadasalai certificates</span>
            </li>
            <li>
              <span className="perk-dot" aria-hidden="true">✓</span>
              <span>Built-in Dyslexia Mode, Reading Ruler &amp; Read Aloud</span>
            </li>
            <li>
              <span className="perk-dot" aria-hidden="true">✓</span>
              <span>Instant demo account with pre-loaded course progress</span>
            </li>
          </ul>
        </section>

        <section className="auth-form-pane">
          <div className="auth-card">
            <div className="auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                className={`auth-tab${mode === "login" ? " is-active" : ""}`}
                onClick={() => switchMode("login")}
              >
                Log In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                className={`auth-tab${mode === "signup" ? " is-active" : ""}`}
                onClick={() => switchMode("signup")}
              >
                Sign Up Free
              </button>
            </div>

            {errorMsg && (
              <div className="alert-msg error" role="alert">
                {errorMsg}
              </div>
            )}

            {mode === "login" ? (
              <form id="login-form" onSubmit={handleLoginSubmit}>
                <div className="field">
                  <label htmlFor="login-email">Email Address</label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="login-pass">Password</label>
                  <input
                    id="login-pass"
                    type="password"
                    required
                    placeholder="Enter your password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                  />
                </div>
                <button type="submit" className="w3-pill-btn w3-btn-green" style={{ width: "100%", padding: ".75rem" }}>
                  Log In to Classroom →
                </button>
              </form>
            ) : (
              <form id="signup-form" onSubmit={handleSignupSubmit}>
                <div className="field">
                  <label htmlFor="signup-name">Full Name (Printed on Certificates)</label>
                  <input
                    id="signup-name"
                    type="text"
                    required
                    placeholder="e.g., Aashid"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="signup-email">Email Address</label>
                  <input
                    id="signup-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="signup-pass">Password (Min 6 Characters)</label>
                  <input
                    id="signup-pass"
                    type="password"
                    required
                    minLength={6}
                    placeholder="Create a password"
                    value={signupPass}
                    onChange={(e) => setSignupPass(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="signup-goal">Learning Goal</label>
                  <select id="signup-goal" value={signupGoal} onChange={(e) => setSignupGoal(e.target.value)}>
                    <option>Full-Stack Developer</option>
                    <option>Python &amp; Data Science / AI</option>
                    <option>Embedded Systems &amp; IoT Engineer</option>
                    <option>Cloud &amp; Cybersecurity Specialist</option>
                  </select>
                </div>
                <button type="submit" className="w3-pill-btn w3-btn-green" style={{ width: "100%", padding: ".75rem" }}>
                  Create Free Account →
                </button>
              </form>
            )}

            <div className="auth-divider">or test immediately</div>

            <button
              type="button"
              id="demo-login-btn"
              className="w3-pill-btn w3-btn-gold"
              style={{ width: "100%", padding: ".72rem" }}
              onClick={handleDemoLogin}
            >
              ⚡ Quick Demo Login (Pre-Loaded Progress)
            </button>
          </div>
        </section>
      </main>
    </>
  );
}