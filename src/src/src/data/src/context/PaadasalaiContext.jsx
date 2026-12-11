import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { COURSES, CERT_THRESHOLD } from "../data/courses.js";

const KEYS = {
  USERS: "paadasalai_users_v3",
  SESSION: "paadasalai_session_v3",
  PROGRESS: "paadasalai_progress_v3",
  EXAMS: "paadasalai_exams_v3",
  CERTS: "paadasalai_certs_v3",
  A11Y: "paadasalai_a11y_v3",
  SUPPORT: "paadasalai_support_v3",
  VOTES: "paadasalai_votes_v3"
};

const DEFAULT_A11Y = {
  dyslexia: false,
  theme: "default",
  fontScale: 100,
  ruler: false,
  reduceMotion: false
};

const DEFAULT_VOTES = { "rm-1": 42, "rm-2": 36, "rm-3": 29, "rm-4": 51, "rm-5": 24 };

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const PaadasalaiContext = createContext(null);

export function PaadasalaiProvider({ children }) {
  const [users, setUsers] = useState(() => readJSON(KEYS.USERS, []));
  const [sessionEmail, setSessionEmail] = useState(() => localStorage.getItem(KEYS.SESSION) || null);
  const [allProgress, setAllProgress] = useState(() => readJSON(KEYS.PROGRESS, {}));
  const [allExams, setAllExams] = useState(() => readJSON(KEYS.EXAMS, {}));
  const [allCerts, setAllCerts] = useState(() => readJSON(KEYS.CERTS, {}));
  const [a11y, setA11y] = useState(() => ({ ...DEFAULT_A11Y, ...readJSON(KEYS.A11Y, {}) }));
  const [supportEntries, setSupportEntries] = useState(() => readJSON(KEYS.SUPPORT, []));
  const [roadmapVotes, setRoadmapVotes] = useState(() => readJSON(KEYS.VOTES, DEFAULT_VOTES));

  const currentUser = sessionEmail ? users.find((u) => u.email === sessionEmail) || null : null;
  const bucketKey = currentUser ? currentUser.email : "__guest__";

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.a11yDyslexia = a11y.dyslexia ? "on" : "off";
    root.dataset.a11yTheme = a11y.theme || "default";
    root.dataset.a11yMotion = a11y.reduceMotion ? "reduced" : "normal";
    root.style.fontSize = `${Math.min(135, Math.max(90, a11y.fontScale || 100))}%`;
    writeJSON(KEYS.A11Y, a11y);
  }, [a11y]);

  const updateA11y = useCallback((updater) => {
    setA11y((prev) => (typeof updater === "function" ? updater(prev) : { ...prev, ...updater }));
  }, []);

  const resetA11y = useCallback(() => {
    setA11y({ ...DEFAULT_A11Y });
  }, []);

  const mergeGuestInto = useCallback((targetEmail) => {
    setAllProgress((prev) => {
      if (!prev.__guest__) return prev;
      const next = { ...prev, [targetEmail]: { ...(prev[targetEmail] || {}) } };
      Object.keys(prev.__guest__).forEach((cid) => {
        next[targetEmail][cid] = [...new Set([...(next[targetEmail][cid] || []), ...prev.__guest__[cid]])];
      });
      writeJSON(KEYS.PROGRESS, next);
      return next;
    });
    setAllExams((prev) => {
      if (!prev.__guest__) return prev;
      const next = { ...prev, [targetEmail]: { ...prev.__guest__, ...(prev[targetEmail] || {}) } };
      writeJSON(KEYS.EXAMS, next);
      return next;
    });
  }, []);

  const signUp = useCallback(({ name, email, password, goal }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (cleanName.length < 2) return { ok: false, error: "Please enter your full name (2+ characters)." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: "Please enter a valid email address." };
    if (!password || password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };

    const existing = readJSON(KEYS.USERS, []);
    if (existing.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "Email already registered. Please log in." };
    }

    const user = {
      name: cleanName,
      email: cleanEmail,
      password,
      goal: goal || "Full-Stack Developer",
      joinedAt: new Date().toISOString()
    };
    const nextUsers = [...existing, user];
    writeJSON(KEYS.USERS, nextUsers);
    setUsers(nextUsers);
    localStorage.setItem(KEYS.SESSION, cleanEmail);
    setSessionEmail(cleanEmail);
    mergeGuestInto(cleanEmail);
    return { ok: true, user };
  }, [mergeGuestInto]);

  const login = useCallback(({ email, password }) => {
    const existing = readJSON(KEYS.USERS, []);
    const found = existing.find((u) => u.email === email.trim().toLowerCase() && u.password === password);
    if (!found) return { ok: false, error: "Invalid email or password." };
    localStorage.setItem(KEYS.SESSION, found.email);
    setSessionEmail(found.email);
    mergeGuestInto(found.email);
    return { ok: true, user: found };
  }, [mergeGuestInto]);

  const loginDemo = useCallback(() => {
    const demoEmail = "demo@paadasalai.edu";
    let existing = readJSON(KEYS.USERS, []);
    let demoUser = existing.find((u) => u.email === demoEmail);
    if (!demoUser) {
      demoUser = {
        name: "Aashid Demo",
        email: demoEmail,
        password: "password123",
        goal: "EEE & Full-Stack",
        joinedAt: new Date().toISOString()
      };
      existing = [...existing, demoUser];
      writeJSON(KEYS.USERS, existing);
      setUsers(existing);

      const nextProg = {
        ...readJSON(KEYS.PROGRESS, {}),
        [demoEmail]: {
          python: ["py-1", "py-2", "py-3", "py-4", "py-5"],
          java: ["jv-1", "jv-2", "jv-3", "jv-4", "jv-5"],
          iot: ["iot-1", "iot-2", "iot-3", "iot-4"],
          js: ["js-1", "js-2"]
        }
      };
      writeJSON(KEYS.PROGRESS, nextProg);
      setAllProgress(nextProg);

      const nextExams = {
        ...readJSON(KEYS.EXAMS, {}),
        [demoEmail]: { python: { passed: true, score: 4, total: 4, pct: 100 } }
      };
      writeJSON(KEYS.EXAMS, nextExams);
      setAllExams(nextExams);
    }
    localStorage.setItem(KEYS.SESSION, demoEmail);
    setSessionEmail(demoEmail);
    return { ok: true, user: demoUser };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(KEYS.SESSION);
    setSessionEmail(null);
  }, []);

  const getCourseProgress = useCallback((courseId) => {
    const c = COURSES[courseId];
    if (!c) return null;
    const doneIds = new Set((allProgress[bucketKey] || {})[courseId] || []);
    const examRec = (allExams[bucketKey] || {})[courseId] || null;
    const totalModules = c.modules.length;
    const completedModules = c.modules.filter((m) => doneIds.has(m.id)).length;
    const modulePct = Math.round((completedModules / totalModules) * 80);
    const finalPassed = !!(examRec && examRec.passed);
    const examPct = finalPassed ? 20 : 0;
    const pct = Math.min(100, modulePct + examPct);
    const eligible = pct >= CERT_THRESHOLD;
    const pctToCert = Math.max(0, CERT_THRESHOLD - pct);
    const pctToFull = Math.max(0, 100 - pct);

    return {
      courseId,
      doneIds,
      completed: completedModules,
      total: totalModules,
      modulePct,
      finalPassed,
      examRec,
      examPct,
      pct,
      thresholdPct: CERT_THRESHOLD,
      eligible,
      pctToCert,
      pctToFull
    };
  }, [allProgress, allExams, bucketKey]);

  const setModuleDone = useCallback((courseId, moduleId, isDone) => {
    setAllProgress((prev) => {
      const userProg = { ...(prev[bucketKey] || {}) };
      const set = new Set(userProg[courseId] || []);
      if (isDone) set.add(moduleId);
      else set.delete(moduleId);
      userProg[courseId] = [...set];
      const next = { ...prev, [bucketKey]: userProg };
      writeJSON(KEYS.PROGRESS, next);
      return next;
    });
  }, [bucketKey]);

  const toggleModuleDone = useCallback((courseId, moduleId) => {
    const currentlyDone = getCourseProgress(courseId)?.doneIds.has(moduleId);
    setModuleDone(courseId, moduleId, !currentlyDone);
  }, [getCourseProgress, setModuleDone]);

  const saveFinalExamResult = useCallback((courseId, score, total) => {
    const pct = Math.round((score / total) * 100);
    const passed = pct >= 60;
    const record = { score, total, pct, passed, takenAt: new Date().toISOString() };
    setAllExams((prev) => {
      const next = {
        ...prev,
        [bucketKey]: { ...(prev[bucketKey] || {}), [courseId]: record }
      };
      writeJSON(KEYS.EXAMS, next);
      return next;
    });
    return record;
  }, [bucketKey]);

  const userCertificates = allCerts[bucketKey] || [];
  const getCertificateForCourse = useCallback(
    (courseId) => userCertificates.find((c) => c.courseId === courseId) || null,
    [userCertificates]
  );

  const issueCertificate = useCallback(({ courseId, fullName, email, institution, paymentMethod, amountPaid }) => {
    const c = COURSES[courseId];
    const p = getCourseProgress(courseId);
    const cert = {
      credentialId: `PAADA-${new Date().getFullYear()}-${c.code}-${Math.floor(100000 + Math.random() * 900000)}`,
      courseId,
      courseTitle: c.title,
      fullName: fullName.trim(),
      email: email.trim(),
      institution: (institution || "Paadasalai Academy").trim(),
      completionPct: p.pct,
      modulesCompleted: `${p.completed}/${p.total} + Final ${p.finalPassed ? "Passed" : "Optional"}`,
      paymentMethod,
      amountPaid,
      issuedDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    };
    setAllCerts((prev) => {
      const list = [...(prev[bucketKey] || [])];
      const idx = list.findIndex((x) => x.courseId === courseId);
      if (idx >= 0) list[idx] = cert;
      else list.push(cert);
      const next = { ...prev, [bucketKey]: list };
      writeJSON(KEYS.CERTS, next);
      return next;
    });
    return cert;
  }, [bucketKey, getCourseProgress]);

  const getOverallStats = useCallback(() => {
    const ids = Object.keys(COURSES);
    let totalModules = 0;
    let totalCompleted = 0;
    let pctSum = 0;
    let eligibleCourses = 0;
    let fullMastery = 0;
    ids.forEach((id) => {
      const p = getCourseProgress(id);
      totalModules += p.total;
      totalCompleted += p.completed;
      pctSum += p.pct;
      if (p.eligible) eligibleCourses++;
      if (p.pct === 100) fullMastery++;
    });
    return {
      totalCourses: ids.length,
      totalModules,
      totalCompleted,
      overallPct: ids.length ? Math.round(pctSum / ids.length) : 0,
      eligibleCourses,
      fullMastery,
      issuedCerts: userCertificates.length
    };
  }, [getCourseProgress, userCertificates.length]);

  const saveSupportEntry = useCallback((entry) => {
    const item = {
      id: "TKT-" + Math.floor(10000 + Math.random() * 90000),
      ...entry,
      createdAt: new Date().toLocaleString()
    };
    setSupportEntries((prev) => {
      const next = [item, ...prev];
      writeJSON(KEYS.SUPPORT, next);
      return next;
    });
    return item;
  }, []);

  const upvoteRoadmap = useCallback((id) => {
    setRoadmapVotes((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + 1 };
      writeJSON(KEYS.VOTES, next);
      return next;
    });
  }, []);

  const speakText = useCallback((text, rate = 1) => {
    if (!("speechSynthesis" in window)) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
    return true;
  }, []);

  const stopSpeech = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  return (
    <PaadasalaiContext.Provider
      value={{
        COURSES,
        CERT_THRESHOLD,
        currentUser,
        signUp,
        login,
        loginDemo,
        logout,
        getCourseProgress,
        setModuleDone,
        toggleModuleDone,
        saveFinalExamResult,
        getOverallStats,
        userCertificates,
        getCertificateForCourse,
        issueCertificate,
        supportEntries,
        saveSupportEntry,
        roadmapVotes,
        upvoteRoadmap,
        a11y,
        updateA11y,
        resetA11y,
        speakText,
        stopSpeech
      }}
    >
      {children}
    </PaadasalaiContext.Provider>
  );
}

export function usePaadasalai() {
  const ctx = useContext(PaadasalaiContext);
  if (!ctx) throw new Error("usePaadasalai must be used inside PaadasalaiProvider");
  return ctx;
}