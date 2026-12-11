import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { usePaadasalai } from "../context/PaadasalaiContext.jsx";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";

export default function CertificatePage() {
  const {
    COURSES,
    currentUser,
    getCourseProgress,
    userCertificates,
    getCertificateForCourse,
    issueCertificate
  } = usePaadasalai();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTrack = COURSES[searchParams.get("track")] ? searchParams.get("track") : "python";

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState(initialTrack);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [discountPct, setDiscountPct] = useState(0);
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState("");
  const [checkoutError, setCheckoutError] = useState("");

  const [candName, setCandName] = useState(currentUser?.name || "");
  const [candEmail, setCandEmail] = useState(currentUser?.email || "");
  const [candInst, setCandInst] = useState("");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [bankName, setBankName] = useState("SBI");

  useEffect(() => {
    document.body.classList.add("no-subnav");
    document.title = "Certification & Checkout — Paadasalai";
    return () => document.body.classList.remove("no-subnav");
  }, []);

  useEffect(() => {
    const t = searchParams.get("track");
    if (t && COURSES[t]) setSelectedTrack(t);
  }, [searchParams, COURSES]);

  useEffect(() => {
    if (currentUser) {
      if (!candName) setCandName(currentUser.name);
      if (!candEmail) setCandEmail(currentUser.email);
    }
  }, [currentUser, candName, candEmail]);

  const selectCourse = (id) => {
    setSelectedTrack(id);
    setDiscountPct(0);
    setPromoMsg("");
    setCheckoutError("");
    setSearchParams({ track: id });
  };

  const c = COURSES[selectedTrack];
  const p = getCourseProgress(selectedTrack);
  const earned = getCertificateForCourse(selectedTrack);
  const disc = Math.round((c.fee * discountPct) / 100);
  const finalAmt = Math.max(0, c.fee - disc);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === "STUDENT20") {
      setDiscountPct(20);
      setPromoMsg("STUDENT20 applied (20% off)!");
    } else if (code === "FREE100") {
      setDiscountPct(100);
      setPromoMsg("FREE100 applied (100% off)!");
    } else {
      setDiscountPct(0);
      setPromoMsg("Try STUDENT20 or FREE100.");
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setCheckoutError("");
    if (finalAmt > 0 && paymentMethod === "UPI" && !upiId.includes("@")) {
      setCheckoutError("Enter a valid UPI ID (e.g., name@okaxis).");
      return;
    }
    if (finalAmt > 0 && paymentMethod === "Card" && cardNum.replace(/\s+/g, "").length < 12) {
      setCheckoutError("Enter a valid card number.");
      return;
    }
    issueCertificate({
      courseId: selectedTrack,
      fullName: candName,
      email: candEmail,
      institution: candInst,
      paymentMethod,
      amountPaid: finalAmt
    });
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <Header
        noPrint
        showToggle
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        sidebarLabel="Toggle navigation"
        navLinks={[
          { label: "Home", to: "/" },
          { label: "All 12 Courses", to: "/#courses" },
          { label: "Help Center", to: "/support" }
        ]}
      />

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} ariaLabel="Certification and course navigation">
        <div className="sb-group">
          <p className="sb-heading">Navigation</p>
          <div className="sb-nav">
            <Link className="sb-link" to="/" onClick={() => setSidebarOpen(false)}>
              🏠 Home &amp; All Courses
            </Link>
            <Link className="sb-link is-active" to="/certificate" onClick={() => setSidebarOpen(false)}>
              🎓 Certification Center
            </Link>
            <Link className="sb-link" to="/support" onClick={() => setSidebarOpen(false)}>
              ❓ Help Center &amp; Roadmap
            </Link>
          </div>
        </div>
        <div className="sb-group">
          <p className="sb-heading">Select Track (80% Unlocks Cert)</p>
          <div className="sb-nav" id="sidebar-cert-courses">
            {Object.values(COURSES).map((item) => {
              const prog = getCourseProgress(item.id);
              const cert = getCertificateForCourse(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`sb-link${item.id === selectedTrack ? " is-active" : ""}`}
                  onClick={() => {
                    selectCourse(item.id);
                    setSidebarOpen(false);
                  }}
                >
                  <span>{item.shortTitle}</span>
                  <span className="sb-badge">{cert ? "🎓" : `${prog.pct}%`}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Sidebar>

      <main id="main-content" className="wrap" style={{ padding: "1.75rem 0 3.5rem" }}>
        <div className="no-print">
          <span className="tag">VERIFIED CREDENTIALS · ALL 12 COURSES</span>
          <h1 style={{ margin: ".35rem 0 .35rem" }}>Certification Center &amp; Checkout</h1>
          <p className="muted" style={{ margin: 0 }}>
            Reach <strong>80%</strong> on any course's <strong>100% Progress Track</strong> to unlock certification (5 Modules = 80%, Final Exam = +20%).
          </p>
          <div className="course-select-grid" id="course-picker">
            {Object.values(COURSES).map((item) => {
              const prog = getCourseProgress(item.id);
              const cert = getCertificateForCourse(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`c-pick${item.id === selectedTrack ? " is-selected" : ""}`}
                  onClick={() => selectCourse(item.id)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".75rem", fontWeight: 800, color: "var(--accent)" }}>
                    <span>{item.shortTitle}</span>
                    <span>{cert ? "🎓 Earned" : prog.eligible ? "✅ Ready" : `${prog.pct}%/80%`}</span>
                  </div>
                  <div className="mini-bar" style={{ marginTop: ".45rem" }}>
                    <div className="mini-bar-fill" style={{ width: `${prog.pct}%` }} />
                    <div className="cert-pin" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {earned ? (
          <section id="issued-cert-section">
            <div className="cert-sheet">
              <div className="cert-seal">P</div>
              <div style={{ letterSpacing: ".18em", fontSize: ".78rem", fontWeight: 800, color: "#176b55" }}>
                PAADASALAI ONLINE ACADEMY
              </div>
              <h2 style={{ margin: ".4rem 0 .2rem", fontSize: "1.8rem" }}>Certificate of Completion</h2>
              <p style={{ margin: 0, color: "#52626b" }}>This proudly certifies that</p>
              <div className="cert-name" id="c-out-name">{earned.fullName}</div>
              <p style={{ margin: ".7rem auto", maxWidth: "560px", fontSize: "1rem" }}>
                has successfully completed <strong id="c-out-course">{earned.courseTitle}</strong> with{" "}
                <strong id="c-out-pct">{earned.completionPct}%</strong> overall mastery (
                <span id="c-out-mods">{earned.modulesCompleted}</span>).
              </p>
              <p id="c-out-inst" style={{ color: "#52626b" }}>
                {earned.institution ? `Institution: ${earned.institution}` : ""}
              </p>
              <div className="cert-meta-grid">
                <div><div style={{ color: "#52626b" }}>Issued On</div><strong id="c-out-date">{earned.issuedDate}</strong></div>
                <div><div style={{ color: "#52626b" }}>Credential ID</div><strong id="c-out-id">{earned.credentialId}</strong></div>
                <div><div style={{ color: "#52626b" }}>Authorized By</div><strong>Paadasalai Academic Board</strong></div>
              </div>
            </div>
            <div className="no-print" style={{ display: "flex", justifyContent: "center", gap: ".75rem", flexWrap: "wrap", marginTop: "1.2rem" }}>
              <button type="button" className="w3-pill-btn w3-btn-green" onClick={() => window.print()}>
                🖨️ Print / Save PDF
              </button>
              <Link id="back-to-track-btn" to={`/course?track=${selectedTrack}`} className="w3-pill-btn w3-btn-light">
                Return to Course
              </Link>
            </div>
          </section>
        ) : (
          <section id="checkout-section" className="cert-layout no-print">
            <div className="panel">
              {!p.eligible ? (
                <div id="locked-panel" className="lock-box">
                  <h3 style={{ margin: "0 0 .4rem" }}>🔒 Reach 80% to Unlock Certification</h3>
                  <p id="locked-text" style={{ margin: "0 0 1rem" }}>
                    Current progress in {c.title}: {p.pct}% of 100%. Complete {p.pctToCert}% more (modules or Final Exam) to unlock your certificate at 80%.
                  </p>
                  <Link id="resume-course-btn" to={`/course?track=${selectedTrack}`} className="w3-pill-btn w3-btn-green">
                    Continue Course →
                  </Link>
                </div>
              ) : (
                <form id="cert-checkout-form" onSubmit={handleCheckoutSubmit}>
                  <span className="tag">STEP 1 · CANDIDATE DETAILS</span>
                  <h2 style={{ margin: ".35rem 0 .9rem", fontSize: "1.28rem" }}>Certificate Holder Information</h2>
                  {checkoutError && (
                    <div id="checkout-alert" className="alert-msg error" role="alert">
                      {checkoutError}
                    </div>
                  )}
                  <div className="field">
                    <label htmlFor="cand-name">Full Name</label>
                    <input id="cand-name" type="text" required placeholder="Exact spelling for certificate" value={candName} onChange={(e) => setCandName(e.target.value)} />
                  </div>
                  <div className="columns">
                    <div className="field">
                      <label htmlFor="cand-email">Email</label>
                      <input id="cand-email" type="email" required placeholder="you@example.com" value={candEmail} onChange={(e) => setCandEmail(e.target.value)} />
                    </div>
                    <div className="field">
                      <label htmlFor="cand-inst">Institution (Optional)</label>
                      <input id="cand-inst" type="text" placeholder="College / Company" value={candInst} onChange={(e) => setCandInst(e.target.value)} />
                    </div>
                  </div>

                  <hr style={{ border: 0, borderTop: "1px solid var(--border)", margin: "1.25rem 0" }} />
                  <span className="tag">STEP 2 · PAYMENT WINDOW</span>
                  <div className="pay-tabs">
                    {[
                      { id: "UPI", label: "UPI / QR" },
                      { id: "Card", label: "Card" },
                      { id: "NetBanking", label: "Net Banking" }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        className={`pay-tab${paymentMethod === tab.id ? " is-active" : ""}`}
                        data-pay={tab.id}
                        onClick={() => setPaymentMethod(tab.id)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === "UPI" && (
                    <div id="pay-pane-UPI">
                      <div className="field">
                        <label htmlFor="upi-id">UPI ID</label>
                        <input id="upi-id" type="text" placeholder="name@okaxis" value={upiId} onChange={(e) => setUpiId(e.target.value)} />
                      </div>
                    </div>
                  )}

                  {paymentMethod === "Card" && (
                    <div id="pay-pane-Card">
                      <div className="field">
                        <label htmlFor="card-num">Card Number</label>
                        <input id="card-num" type="text" maxLength={19} placeholder="4532 1234 5678 9010" value={cardNum} onChange={(e) => setCardNum(e.target.value)} />
                      </div>
                      <div className="columns">
                        <div className="field">
                          <label htmlFor="card-exp">Expiry</label>
                          <input id="card-exp" type="text" maxLength={5} placeholder="08/29" value={cardExp} onChange={(e) => setCardExp(e.target.value)} />
                        </div>
                        <div className="field">
                          <label htmlFor="card-cvv">CVV</label>
                          <input id="card-cvv" type="password" maxLength={4} placeholder="123" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "NetBanking" && (
                    <div id="pay-pane-NetBanking">
                      <div className="field">
                        <label htmlFor="bank-name">Select Bank</label>
                        <select id="bank-name" value={bankName} onChange={(e) => setBankName(e.target.value)}>
                          <option>SBI</option>
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                          <option>Indian Bank</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <button type="submit" id="pay-now-btn" className="w3-pill-btn w3-btn-green" style={{ width: "100%", padding: ".78rem" }}>
                    {finalAmt === 0 ? "Confirm & Issue Free Certificate →" : `Pay ₹${finalAmt} & Issue Certificate →`}
                  </button>
                </form>
              )}
            </div>

            <aside className="panel">
              <span className="tag">ORDER SUMMARY</span>
              <h3 id="sum-course" style={{ margin: ".4rem 0 .25rem" }}>{c.title}</h3>
              <p id="sum-progress" className="muted" style={{ margin: "0 0 1rem" }}>
                Overall Progress: {p.pct}% of 100% ({p.completed}/{p.total} Mod {p.finalPassed ? "+ Final ✓" : ""})
              </p>
              <div className="price-row">
                <span>Assessment &amp; Certificate Fee</span>
                <strong id="sum-base">₹{c.fee}</strong>
              </div>
              {disc > 0 && (
                <div className="price-row" id="sum-disc-row" style={{ color: "var(--accent)" }}>
                  <span>Promo Discount</span>
                  <strong id="sum-disc">-₹{disc}</strong>
                </div>
              )}
              <div className="price-total">
                <span>Total</span>
                <span id="sum-total">{finalAmt === 0 ? "FREE (₹0)" : `₹${finalAmt}`}</span>
              </div>
              <div style={{ display: "flex", gap: ".45rem", marginTop: "1rem" }}>
                <input
                  id="promo-input"
                  type="text"
                  placeholder="STUDENT20 or FREE100"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  style={{ flex: 1, padding: ".5rem .7rem", border: "1px solid var(--border)", borderRadius: "8px", font: "inherit" }}
                />
                <button type="button" id="apply-promo-btn" className="w3-pill-btn w3-btn-dark" onClick={handleApplyPromo}>
                  Apply
                </button>
              </div>
              {promoMsg && (
                <p id="promo-msg" className="muted" style={{ margin: ".45rem 0 0", fontSize: ".8rem" }}>
                  {promoMsg}
                </p>
              )}
              <hr style={{ border: 0, borderTop: "1px solid var(--border)", margin: "1.2rem 0" }} />
              <h4 style={{ margin: "0 0 .5rem" }}>My Earned Certificates</h4>
              <div id="earned-vault" className="muted" style={{ fontSize: ".85rem" }}>
                {userCertificates.length === 0
                  ? "No certificates earned yet."
                  : userCertificates.map((cert) => (
                      <div
                        key={cert.credentialId}
                        style={{
                          padding: ".5rem .65rem",
                          marginBottom: ".4rem",
                          background: "var(--accent-soft)",
                          borderRadius: "8px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        }}
                      >
                        <span>
                          <strong>{cert.courseTitle}</strong>
                          <br />
                          <small>{cert.credentialId}</small>
                        </span>
                        <button
                          type="button"
                          className="w3-pill-btn w3-btn-light"
                          style={{ padding: ".22rem .6rem", fontSize: ".75rem" }}
                          onClick={() => selectCourse(cert.courseId)}
                        >
                          View
                        </button>
                      </div>
                    ))}
              </div>
            </aside>
          </section>
        )}
      </main>
    </>
  );
}