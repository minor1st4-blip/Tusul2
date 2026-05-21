"use client";

import { useState, useRef, useEffect } from "react";

const SECTIONS = [
  { num: "01", label: "Танилцуулга" },
  { num: "02", label: "Онцлог" },
  { num: "03", label: "Demo" },
  { num: "04", label: "Холбоо" },
];

const FEATURES = [
  {
    num: "01",
    titleMn: "AI ТУСЛАХ",
    descMn:
      "Шинж тэмдгийг оруулахад эрсдэлийн түвшин, магадлалт өвчин, дараагийн алхмыг ойлгомжтой санал болгоно.",
  },
  {
    num: "02",
    titleMn: "ХОЁР ХЭЛ",
    descMn: "Монгол болон Англи хэлээр бүрэн ажилладаг. Эмч, өвчтөн хоёул нэг системийг ашиглана.",
  },
  {
    num: "03",
    titleMn: "НУУЦЛАЛ",
    descMn:
      "Role-based access, шифрлэгдсэн сессион. Өвчтөн болон админ хэсэг бүрэн тусгаарлагдсан.",
  },
];

type DemoDisease = {
  nameMn: string;
  nameEn: string;
  probability: number;
};

type DemoResult = {
  riskLevel: "HIGH" | "MEDIUM" | "LOW" | string;
  riskScore: number;
  diseases?: DemoDisease[];
  explanationMn?: string;
};

type DemoResponse = {
  result?: DemoResult;
  error?: string;
};

export default function LandingPage() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<DemoResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    const style = document.createElement("style");
    style.id = "landing-styles";
    style.textContent = `
      @keyframes spin { to { transform: rotate(360deg); } }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(60px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .reveal {
        opacity: 0;
        transform: translateY(60px);
        transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .reveal.visible { opacity: 1; transform: translateY(0); }
      .reveal-d1 { transition-delay: 0.1s; }
      .reveal-d2 { transition-delay: 0.22s; }
      .reveal-d3 { transition-delay: 0.34s; }
      .hero-animate { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) both; }
      .hero-d1 { animation-delay: 0.1s; }
      .hero-d2 { animation-delay: 0.25s; }
      .hero-d3 { animation-delay: 0.4s; }
      .hero-d4 { animation-delay: 0.55s; }
      .landing-nav-links { display: flex; }
      .landing-hero-actions { display: flex; }
      @media (max-width: 760px) {
        .landing-nav-links { display: none !important; }
        .landing-hero-actions { width: 100%; flex-direction: column; }
        .landing-hero-actions > * { justify-content: center; text-align: center; }
      }
    `;
    document.head.appendChild(style);

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      document.documentElement.style.scrollBehavior = "";
      document.getElementById("landing-styles")?.remove();
    };
  }, []);

  async function handleDemo() {
    if (!symptoms.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/ai-diagnosis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: symptoms,
          symptoms: symptoms
            .split(/[,،،\n]/)
            .map((s) => s.trim())
            .filter(Boolean),
          severity: 5,
        }),
      });
      const data = (await res.json()) as DemoResponse;
      if (!res.ok) throw new Error(data.error ?? "AI шинжилгээ амжилтгүй боллоо");
      if (!data.result) throw new Error("AI шинжилгээний дүн олдсонгүй");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        background: "#0a0a0a",
        color: "#f0f0f0",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "clamp(14px, 3vw, 24px) clamp(18px, 5vw, 48px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "linear-gradient(135deg, #00d4ff, #0066ff)",
              borderRadius: 8,
            }}
          />
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            MedAI Mongolia
          </span>
        </div>
        <div
          className="landing-nav-links"
          style={{
            gap: "clamp(18px, 3vw, 40px)",
            fontSize: 12,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          {SECTIONS.map((s) => (
            <a
              key={s.num}
              href={`#section-${s.num}`}
              style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
            >
              {s.label}
            </a>
          ))}
        </div>
        <a
          href="/login"
          style={{
            fontSize: 12,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#0af",
            textDecoration: "none",
            border: "1px solid rgba(0,170,255,0.4)",
            padding: "10px 24px",
            borderRadius: 4,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#0af";
            e.currentTarget.style.color = "#000";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#0af";
          }}
        >
          Нэвтрэх
        </a>
      </nav>

      {/* HERO */}
      <section
        id="section-01"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "clamp(96px, 12vw, 120px) clamp(20px, 6vw, 48px) 64px",
          position: "relative",
          overflow: "hidden",
          background: "#0a0a0a",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <p
            className="hero-animate hero-d1"
            style={{
              fontSize: 11,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "rgba(0,170,255,0.8)",
              marginBottom: 32,
            }}
          >
            Smart Health Mongolia — AI-powered platform
          </p>
          <h1
            className="hero-animate hero-d2"
            style={{
              fontSize: "clamp(42px, 8vw, 112px)",
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              marginBottom: 48,
              maxWidth: 900,
            }}
          >
            ЭРҮҮЛ
            <br />
            <span style={{ color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.3)" }}>
              МЭНДИЙН
            </span>
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #00d4ff, #0066ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AI
            </span>{" "}
            ТУСЛАХ
          </h1>
          <div
            className="hero-animate hero-d3"
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 40,
            }}
          >
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.5)",
                maxWidth: 480,
              }}
            >
              Шинж тэмдгээ бичээд AI туслахаас ойлгомжтой зөвлөмж, дараагийн алхмын чиглэл аваарай.
              Монгол эрүүл мэндийн системд зориулсан орчин үеийн платформ.
            </p>
            <div className="landing-hero-actions" style={{ display: "flex", gap: 16 }}>
              <button
                onClick={() => demoRef.current?.scrollIntoView({ behavior: "smooth" })}
                style={{
                  background: "linear-gradient(135deg, #00d4ff, #0066ff)",
                  color: "#fff",
                  border: "none",
                  padding: "16px 40px",
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  cursor: "pointer",
                  borderRadius: 4,
                }}
              >
                Demo туршах
              </button>
              <a
                href="/signup"
                style={{
                  background: "transparent",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                  padding: "16px 40px",
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  borderRadius: 4,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                Бүртгүүлэх →
              </a>
            </div>
          </div>
        </div>
        <div
          className="hero-animate hero-d4"
          style={{
            maxWidth: 1200,
            margin: "80px auto 0",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: 1,
            background: "rgba(255,255,255,0.06)",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {[
            ["18+", "Модуль"],
            ["40+", "Workflow"],
            ["120+", "UI state"],
            ["2", "Хэл"],
          ].map(([val, label]) => (
            <div
              key={label}
              style={{ padding: "32px 24px", background: "#0a0a0a", textAlign: "center" }}
            >
              <p style={{ fontSize: 36, fontWeight: 900, color: "#0af", marginBottom: 8 }}>{val}</p>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="section-02" style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="reveal"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 80,
            flexWrap: "wrap",
            gap: 40,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(0,170,255,0.8)",
                marginBottom: 16,
              }}
            >
              02 — Онцлог
            </p>
            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 64px)",
                fontWeight: 900,
                textTransform: "uppercase",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
              }}
            >
              ЗОРИУЛАЛТТАЙ
              <br />
              <span
                style={{ color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.25)" }}
              >
                ТЕХНОЛОГИ
              </span>
            </h2>
          </div>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.45)",
              maxWidth: 400,
              paddingTop: 16,
            }}
          >
            Монгол эрүүл мэндийн системд тохирсон, AI-д суурилсан туслах платформ.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            background: "rgba(255,255,255,0.06)",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {FEATURES.map((f, i) => (
            <div
              key={f.num}
              className={`reveal reveal-d${i + 1}`}
              style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr 1fr",
                gap: 40,
                padding: "48px 40px",
                background: "#0a0a0a",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#111")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#0a0a0a")}
            >
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(0,170,255,0.6)",
                  letterSpacing: "0.2em",
                  paddingTop: 4,
                }}
              >
                {f.num}
              </span>
              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {f.titleMn}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.45)" }}>
                {f.descMn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DEMO */}
      <section
        id="section-03"
        ref={demoRef}
        style={{
          padding: "120px 48px",
          background: "rgba(255,255,255,0.02)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="reveal">
            <p
              style={{
                fontSize: 11,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(0,170,255,0.8)",
                marginBottom: 16,
              }}
            >
              03 — Demo
            </p>
            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 64px)",
                fontWeight: 900,
                textTransform: "uppercase",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                marginBottom: 60,
              }}
            >
              ШИНЖ ТЭМДГЭЭ
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #00d4ff, #0066ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ТУРШИЖ ҮЗЭЭРЭЙ
              </span>
            </h2>
          </div>
          <div
            className="reveal reveal-d2"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
              alignItems: "start",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: 16,
                }}
              >
                Шинж тэмдгээ монголоор бичнэ үү
              </p>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Жишээ нь: толгой өвдөж байна, халуурч байна, ханиалгаж байна..."
                style={{
                  width: "100%",
                  minHeight: 160,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  padding: "20px 24px",
                  color: "#fff",
                  fontSize: 15,
                  lineHeight: 1.6,
                  resize: "vertical",
                  outline: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
              <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
                {["Толгой өвдөх", "Халуурах", "Ханиалгах", "Ядрах", "Амьсгал давчдах"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSymptoms((prev) => (prev ? prev + ", " + s : s))}
                    style={{
                      padding: "8px 16px",
                      background: "rgba(0,170,255,0.08)",
                      border: "1px solid rgba(0,170,255,0.2)",
                      color: "rgba(0,170,255,0.8)",
                      fontSize: 12,
                      borderRadius: 4,
                      cursor: "pointer",
                    }}
                  >
                    + {s}
                  </button>
                ))}
              </div>
              <button
                onClick={handleDemo}
                disabled={loading || !symptoms.trim()}
                style={{
                  marginTop: 24,
                  width: "100%",
                  padding: "18px",
                  background:
                    symptoms.trim() && !loading
                      ? "linear-gradient(135deg, #00d4ff, #0066ff)"
                      : "rgba(255,255,255,0.08)",
                  color: symptoms.trim() && !loading ? "#000" : "rgba(255,255,255,0.3)",
                  border: "none",
                  borderRadius: 4,
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  cursor: symptoms.trim() && !loading ? "pointer" : "not-allowed",
                  transition: "all 0.3s",
                }}
              >
                {loading ? "Шинжилж байна..." : "AI-аар шинжлэх →"}
              </button>
            </div>
            <div style={{ minHeight: 300 }}>
              {!result && !error && !loading && (
                <div
                  style={{
                    border: "1px dashed rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 16,
                    padding: 40,
                    textAlign: "center",
                    minHeight: 300,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      background: "rgba(0,170,255,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                    }}
                  >
                    🔬
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
                    Шинж тэмдгээ бичээд шинжилгээ авна уу
                  </p>
                </div>
              )}
              {loading && (
                <div
                  style={{
                    border: "1px solid rgba(0,170,255,0.2)",
                    borderRadius: 8,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 20,
                    padding: 40,
                    minHeight: 300,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      border: "3px solid rgba(0,170,255,0.2)",
                      borderTop: "3px solid #0af",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite",
                    }}
                  />
                  <p style={{ fontSize: 13, color: "rgba(0,170,255,0.6)", letterSpacing: "0.1em" }}>
                    AI шинжилж байна...
                  </p>
                </div>
              )}
              {error && (
                <div
                  style={{
                    padding: 24,
                    background: "rgba(255,50,50,0.08)",
                    border: "1px solid rgba(255,50,50,0.2)",
                    borderRadius: 8,
                    color: "#f88",
                    fontSize: 14,
                  }}
                >
                  {error}
                </div>
              )}
              {result && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div
                    style={{
                      padding: "24px 28px",
                      background:
                        result.riskLevel === "HIGH"
                          ? "rgba(255,60,60,0.08)"
                          : result.riskLevel === "MEDIUM"
                            ? "rgba(255,160,0,0.08)"
                            : "rgba(0,200,100,0.08)",
                      border: `1px solid ${result.riskLevel === "HIGH" ? "rgba(255,60,60,0.3)" : result.riskLevel === "MEDIUM" ? "rgba(255,160,0,0.3)" : "rgba(0,200,100,0.3)"}`,
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontSize: 11,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "rgba(255,255,255,0.4)",
                          marginBottom: 8,
                        }}
                      >
                        Эрсдэлийн түвшин
                      </p>
                      <p
                        style={{
                          fontSize: 28,
                          fontWeight: 900,
                          color:
                            result.riskLevel === "HIGH"
                              ? "#f66"
                              : result.riskLevel === "MEDIUM"
                                ? "#fa0"
                                : "#0c6",
                        }}
                      >
                        {result.riskLevel === "HIGH"
                          ? "ӨНДӨР"
                          : result.riskLevel === "MEDIUM"
                            ? "ДУНД"
                            : "БАГА"}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p
                        style={{
                          fontSize: 11,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "rgba(255,255,255,0.4)",
                          marginBottom: 8,
                        }}
                      >
                        Score
                      </p>
                      <p style={{ fontSize: 36, fontWeight: 900 }}>{result.riskScore}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {result.diseases?.slice(0, 3).map((d) => (
                      <div
                        key={d.nameEn}
                        style={{
                          padding: "16px 20px",
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.06)",
                          borderRadius: 8,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 10,
                          }}
                        >
                          <span style={{ fontSize: 14, fontWeight: 600 }}>{d.nameMn}</span>
                          <span style={{ fontSize: 13, color: "#0af" }}>{d.probability}%</span>
                        </div>
                        <div
                          style={{
                            height: 4,
                            background: "rgba(255,255,255,0.08)",
                            borderRadius: 2,
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              height: "100%",
                              width: `${d.probability}%`,
                              background: "linear-gradient(90deg, #00d4ff, #0066ff)",
                              borderRadius: 2,
                              transition: "width 1s ease",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      padding: "20px 24px",
                      background: "rgba(0,170,255,0.05)",
                      border: "1px solid rgba(0,170,255,0.15)",
                      borderRadius: 8,
                      fontSize: 13,
                      lineHeight: 1.7,
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    {result.explanationMn}
                  </div>
                  <a
                    href="/signup"
                    style={{
                      display: "block",
                      textAlign: "center",
                      padding: "14px",
                      background: "linear-gradient(135deg, #00d4ff, #0066ff)",
                      color: "#000",
                      fontWeight: 700,
                      fontSize: 12,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      borderRadius: 4,
                      textDecoration: "none",
                    }}
                  >
                    Бүртгүүлж дэлгэрэнгүй харах →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="section-04" style={{ padding: "120px 48px" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div className="reveal">
            <p
              style={{
                fontSize: 11,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(0,170,255,0.8)",
                marginBottom: 16,
              }}
            >
              04 — Холбоо барих
            </p>
            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 64px)",
                fontWeight: 900,
                textTransform: "uppercase",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                marginBottom: 40,
              }}
            >
              ХАМТРАН
              <br />
              <span
                style={{ color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.25)" }}
              >
                АЖИЛЛАЯ
              </span>
            </h2>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.45)",
                marginBottom: 40,
              }}
            >
              Smart Health Mongolia платформ нь эрүүл мэндийн байгууллага, эмнэлэг, клиникүүдэд
              зориулагдсан.
            </p>
            <a
              href="mailto:hello@smarthealth.mn"
              style={{ fontSize: 24, fontWeight: 700, color: "#0af", textDecoration: "none" }}
            >
              hello@smarthealth.mn
            </a>
          </div>
          <div
            className="reveal reveal-d2"
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <a
              href="/signup"
              style={{
                display: "block",
                padding: "24px 32px",
                background: "linear-gradient(135deg, #00d4ff, #0066ff)",
                color: "#000",
                fontWeight: 900,
                fontSize: 14,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                borderRadius: 4,
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Платформ ашиглах →
            </a>
            <a
              href="/login"
              style={{
                display: "block",
                padding: "24px 32px",
                background: "transparent",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 4,
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Нэвтрэх
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: "32px 48px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em" }}>
          © 2026 SMART HEALTH MONGOLIA
        </p>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
          AI шинжилгээ нь эмчийн оношийг орлохгүй.
        </p>
      </footer>
    </div>
  );
}
