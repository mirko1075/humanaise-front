import { useState, useEffect, useRef } from "react";

const LANDING_URL = "https://humanaise.com/costa-smeralda";

// ── Minimal QR Code generator (no deps) ─────────────────────────
function generateQRCodeSVG(text, size = 160) {
  // Using a simple approach: render a styled placeholder with the URL
  // In production, replace with actual QR library or API
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&bgcolor=0B1D3A&color=C4A55A&format=svg`;
  return qrApiUrl;
}

// ── Color Palette ───────────────────────────────────────────────
const C = {
  navy: "#0B1D3A",
  navyLight: "#132B52",
  gold: "#C4A55A",
  goldLight: "#D4BC7C",
  goldPale: "#F5F0E4",
  warm: "#FAF8F5",
  text: "#2D2D2D",
  textMuted: "#6B6D6F",
  white: "#FFFFFF",
};

// ── Components ──────────────────────────────────────────────────

function HeroSection() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      style={{
        background: `linear-gradient(165deg, ${C.navy} 0%, ${C.navyLight} 50%, #1a3a6a 100%)`,
        color: C.white,
        padding: "80px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div style={{
        position: "absolute", top: -80, right: -80,
        width: 300, height: 300, borderRadius: "50%",
        border: `1px solid ${C.gold}20`, pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: -40, left: -60,
        width: 200, height: 200, borderRadius: "50%",
        border: `1px solid ${C.gold}15`, pointerEvents: "none"
      }} />

      <div style={{
        maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1,
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s ease-out"
      }}>
        <div style={{
          display: "inline-block", padding: "6px 16px",
          background: `${C.gold}20`, borderRadius: 20,
          fontSize: 13, color: C.gold, letterSpacing: 1.5,
          fontFamily: "system-ui", marginBottom: 24,
          border: `1px solid ${C.gold}30`
        }}>
          PILOT GRATUITO 30 GIORNI
        </div>

        <h1 style={{
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontSize: "clamp(32px, 6vw, 52px)",
          fontWeight: 400, lineHeight: 1.15, margin: "0 0 20px",
          letterSpacing: "-0.5px"
        }}>
          Villa AI Concierge
        </h1>

        <p style={{
          fontSize: "clamp(16px, 2.5vw, 20px)",
          color: C.goldLight, fontFamily: "system-ui",
          margin: "0 0 28px", lineHeight: 1.5, maxWidth: 600,
          fontWeight: 300
        }}>
          L'assistente intelligente che risponde ai vostri ospiti
          su WhatsApp, 24 ore su 24, in qualsiasi lingua.
        </p>

        <p style={{
          fontSize: 15, color: "#a0a8b8", fontFamily: "system-ui",
          lineHeight: 1.7, maxWidth: 560, margin: 0
        }}>
          Progettato per centri servizi, property manager e luxury concierge
          in Costa Smeralda. Meno richieste inevase, più servizi venduti,
          zero messaggi persi.
        </p>
      </div>

      {/* Gold bottom border */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: 3, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`
      }} />
    </section>
  );
}

function ProblemSection() {
  return (
    <section style={{
      padding: "56px 24px",
      background: C.warm,
    }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <SectionLabel>Il problema</SectionLabel>
        <h2 style={h2Style}>
          150 messaggi WhatsApp al giorno.<br />
          <span style={{ color: C.gold }}>Una sola persona a rispondere.</span>
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20, marginTop: 32
        }}>
          <ProblemCard
            number="68%"
            text="delle richieste in alta stagione arrivano fuori orario lavorativo"
          />
          <ProblemCard
            number="3-5h"
            text="tempo medio di risposta nelle ore notturne e nei weekend"
          />
          <ProblemCard
            number="40%"
            text="delle richieste di servizi extra (charter, chef, transfer) perse nel flusso"
          />
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ number, text }) {
  return (
    <div style={{
      background: C.white, borderRadius: 12, padding: "28px 24px",
      borderLeft: `3px solid ${C.gold}`,
      boxShadow: "0 2px 12px rgba(11,29,58,0.06)"
    }}>
      <div style={{
        fontFamily: "'Georgia', serif", fontSize: 32,
        color: C.navy, fontWeight: 400, marginBottom: 8
      }}>
        {number}
      </div>
      <p style={{
        fontSize: 14, color: C.textMuted, lineHeight: 1.6,
        fontFamily: "system-ui", margin: 0
      }}>
        {text}
      </p>
    </div>
  );
}

function SolutionSection() {
  return (
    <section style={{
      padding: "56px 24px",
      background: C.white,
    }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <SectionLabel>La soluzione</SectionLabel>
        <h2 style={h2Style}>
          Un agente AI che lavora per voi.<br />
          <span style={{ color: C.gold }}>In 4 lingue, 24/7.</span>
        </h2>

        <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 24 }}>
          <StepCard
            step="1"
            title="L'ospite scrive su WhatsApp"
            body="In italiano, inglese, russo o arabo. A qualsiasi ora. L'agente AI risponde immediatamente con le informazioni dalla knowledge base della villa — WiFi, regole, indicazioni, servizi."
          />
          <StepCard
            step="2"
            title="Richiesta di servizio? L'AI raccoglie i dettagli"
            body="Se l'ospite chiede un transfer, un'escursione o uno chef a domicilio, l'agente pone le domande giuste: data, ora, numero persone, preferenze. In modo naturale e conversazionale."
          />
          <StepCard
            step="3"
            title="Lo staff riceve tutto pronto"
            body="La richiesta arriva al team competente su un canale dedicato, con riepilogo strutturato. Basta confermare ed eseguire. Zero tempo perso a decifrare messaggi vocali."
          />
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, title, body }) {
  return (
    <div style={{
      display: "flex", gap: 20, alignItems: "flex-start",
      padding: "24px", background: C.goldPale,
      borderRadius: 12
    }}>
      <div style={{
        minWidth: 40, height: 40, borderRadius: "50%",
        background: C.gold, display: "flex", alignItems: "center",
        justifyContent: "center", color: C.navy,
        fontFamily: "'Georgia', serif", fontSize: 18, fontWeight: 700,
        flexShrink: 0
      }}>
        {step}
      </div>
      <div>
        <h3 style={{
          fontSize: 16, fontFamily: "system-ui", fontWeight: 600,
          color: C.navy, margin: "0 0 8px"
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: 14, color: C.textMuted, lineHeight: 1.65,
          fontFamily: "system-ui", margin: 0
        }}>
          {body}
        </p>
      </div>
    </div>
  );
}

function PilotSection() {
  return (
    <section style={{
      padding: "56px 24px",
      background: C.navy, color: C.white
    }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{
          display: "inline-block", padding: "5px 14px",
          background: `${C.gold}20`, borderRadius: 16,
          fontSize: 12, color: C.gold, letterSpacing: 1.2,
          fontFamily: "system-ui", marginBottom: 20,
          border: `1px solid ${C.gold}30`
        }}>
          ZERO RISCHI
        </div>

        <h2 style={{
          ...h2Style, color: C.white, marginBottom: 36
        }}>
          Il pilot: 30 giorni, 3 ville,<br />
          <span style={{ color: C.gold }}>completamente gratuito.</span>
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 24
        }}>
          <PilotColumn
            title="Cosa facciamo noi"
            items={[
              "Costruiamo la knowledge base di ogni villa dalle vostre info esistenti",
              "Configuriamo l'agente AI sul vostro numero WhatsApp Business",
              "Calibriamo le risposte con il vostro feedback nei primi 7 giorni",
              "Dashboard operativa + report settimanali inclusi"
            ]}
          />
          <PilotColumn
            title="Cosa serve da voi"
            items={[
              "Info base di 3 ville: indirizzo, regole, FAQ (anche formato vocale)",
              "Accesso al numero WhatsApp Business (o ne attiviamo uno dedicato)",
              "Un referente per la prima settimana di calibrazione",
              "Tempo totale richiesto: circa 2 ore"
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function PilotColumn({ title, items }) {
  return (
    <div style={{
      background: `${C.white}08`, borderRadius: 12,
      padding: "28px 24px", border: `1px solid ${C.white}10`
    }}>
      <h3 style={{
        fontSize: 15, fontFamily: "system-ui", fontWeight: 600,
        color: C.gold, margin: "0 0 20px", letterSpacing: 0.3
      }}>
        {title}
      </h3>
      <ul style={{
        listStyle: "none", padding: 0, margin: 0,
        display: "flex", flexDirection: "column", gap: 14
      }}>
        {items.map((item, i) => (
          <li key={i} style={{
            fontSize: 14, color: "#c8cad0", lineHeight: 1.6,
            fontFamily: "system-ui", paddingLeft: 20,
            position: "relative"
          }}>
            <span style={{
              position: "absolute", left: 0, top: 2,
              color: C.gold, fontSize: 12
            }}>—</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResultsSection() {
  return (
    <section style={{ padding: "56px 24px", background: C.warm }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <SectionLabel>Risultati attesi</SectionLabel>
        <h2 style={h2Style}>
          Numeri concreti,<br />
          <span style={{ color: C.gold }}>misurabili dal giorno uno.</span>
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 16, marginTop: 32
        }}>
          {[
            { num: "< 30s", label: "Prima risposta, 24/7" },
            { num: "70%", label: "Richieste gestite dall'AI" },
            { num: "100%", label: "Servizi extra tracciati" },
            { num: "0", label: "Messaggi persi" },
          ].map((k, i) => (
            <div key={i} style={{
              background: C.white, borderRadius: 12, padding: "24px 20px",
              textAlign: "center",
              boxShadow: "0 2px 12px rgba(11,29,58,0.05)"
            }}>
              <div style={{
                fontFamily: "'Georgia', serif", fontSize: 28,
                color: C.gold, marginBottom: 6
              }}>
                {k.num}
              </div>
              <div style={{
                fontSize: 13, color: C.textMuted,
                fontFamily: "system-ui", lineHeight: 1.4
              }}>
                {k.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section style={{ padding: "56px 24px", background: C.white }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <SectionLabel>Dopo il pilot</SectionLabel>
        <h2 style={h2Style}>
          Pricing trasparente,<br />
          <span style={{ color: C.gold }}>senza sorprese.</span>
        </h2>

        <div style={{
          background: C.goldPale, borderRadius: 16, padding: "32px 28px",
          marginTop: 32, border: `1px solid ${C.gold}30`
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 28
          }}>
            <div>
              <div style={{ fontSize: 13, color: C.textMuted, fontFamily: "system-ui", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>
                Setup
              </div>
              <div style={{ fontFamily: "'Georgia', serif", fontSize: 28, color: C.navy }}>
                500 €
              </div>
              <div style={{ fontSize: 13, color: C.textMuted, fontFamily: "system-ui" }}>
                per villa, una tantum
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, color: C.textMuted, fontFamily: "system-ui", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>
                Canone mensile
              </div>
              <div style={{ fontFamily: "'Georgia', serif", fontSize: 28, color: C.navy }}>
                90–150 €
              </div>
              <div style={{ fontSize: 13, color: C.textMuted, fontFamily: "system-ui", lineHeight: 1.5, marginTop: 4 }}>
                per villa/mese<br/>
                Fino a 10 ville: 150 € — 11-30: 120 € — 30+: 90 €
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, color: C.textMuted, fontFamily: "system-ui", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>
                Esempio
              </div>
              <div style={{ fontFamily: "'Georgia', serif", fontSize: 28, color: C.navy }}>
                3.000 €
              </div>
              <div style={{ fontSize: 13, color: C.textMuted, fontFamily: "system-ui", lineHeight: 1.5, marginTop: 4 }}>
                /mese per 25 ville<br/>
                Attivo 12 mesi, 24h, 4 lingue
              </div>
            </div>
          </div>

          <div style={{
            marginTop: 24, padding: "16px 20px",
            background: `${C.navy}08`, borderRadius: 8,
            fontSize: 14, color: C.text, fontFamily: "system-ui",
            lineHeight: 1.6
          }}>
            <strong>Add-on disponibili:</strong> Voice Agent per chiamate fuori orario ·
            Upselling proattivo contestuale · Dashboard dedicata per proprietari ·
            Modulo Yacht provisioning
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const [copied, setCopied] = useState(false);
  const email = "mirko.siddi@humanaise.com";

  return (
    <section style={{
      padding: "64px 24px",
      background: `linear-gradient(165deg, ${C.navy} 0%, ${C.navyLight} 100%)`,
      color: C.white, textAlign: "center"
    }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h2 style={{
          fontFamily: "'Georgia', serif", fontSize: "clamp(24px, 4vw, 36px)",
          fontWeight: 400, lineHeight: 1.3, margin: "0 0 16px"
        }}>
          Pronti per la stagione?
        </h2>
        <p style={{
          fontSize: 16, color: "#a0a8b8", fontFamily: "system-ui",
          lineHeight: 1.6, margin: "0 0 36px"
        }}>
          Contattateci per attivare il pilot gratuito di 30 giorni
          prima dell'inizio della stagione estiva.
        </p>

        {/* QR Code */}
        <div style={{
          display: "inline-block", padding: 16,
          background: C.white, borderRadius: 12,
          marginBottom: 24
        }}>
          <img
            src={generateQRCodeSVG(LANDING_URL, 140)}
            alt="QR Code"
            width={140}
            height={140}
            style={{ display: "block" }}
          />
        </div>
        <p style={{
          fontSize: 12, color: "#7a8090", fontFamily: "system-ui",
          margin: "0 0 32px"
        }}>
          Scansiona per condividere questa pagina
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <a
            href={`mailto:${email}?subject=Pilot%20Villa%20AI%20Concierge%20-%20Costa%20Smeralda&body=Buongiorno%2C%0A%0ASono%20interessato%20al%20pilot%20gratuito%20di%2030%20giorni%20per%20il%20servizio%20Villa%20AI%20Concierge.%0A%0AIl%20nostro%20centro%20servizi%20gestisce%20circa%20____%20ville%20in%20Costa%20Smeralda.%0A%0AVorrei%20fissare%20una%20call%20conoscitiva.%0A%0AGrazie`}
            style={{
              display: "inline-block", padding: "14px 36px",
              background: C.gold, color: C.navy,
              borderRadius: 8, textDecoration: "none",
              fontFamily: "system-ui", fontSize: 15, fontWeight: 600,
              letterSpacing: 0.3, cursor: "pointer",
              transition: "transform 0.2s",
              border: "none"
            }}
            onMouseEnter={e => e.target.style.transform = "scale(1.03)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
          >
            Richiedi il Pilot Gratuito
          </a>

          <button
            onClick={() => {
              navigator.clipboard?.writeText(email);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            style={{
              background: "transparent", border: `1px solid ${C.gold}40`,
              color: C.goldLight, padding: "10px 24px", borderRadius: 8,
              fontFamily: "system-ui", fontSize: 14, cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            {copied ? "Copiata!" : `${email}`}
          </button>
        </div>

        {/* Footer info */}
        <div style={{
          marginTop: 48, paddingTop: 24,
          borderTop: `1px solid ${C.white}10`,
          display: "flex", justifyContent: "space-between",
          flexWrap: "wrap", gap: 12
        }}>
          <span style={{ fontSize: 13, color: "#6a7080", fontFamily: "system-ui" }}>
            Humanaise — AI Automation Agency
          </span>
          <span style={{ fontSize: 13, color: "#6a7080", fontFamily: "system-ui" }}>
            P.IVA IT04213490925 — Sardegna, Italia
          </span>
        </div>
      </div>
    </section>
  );
}

// ── Shared Components ───────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 12, color: C.gold, letterSpacing: 1.8,
      textTransform: "uppercase", fontFamily: "system-ui",
      fontWeight: 600, marginBottom: 12
    }}>
      {children}
    </div>
  );
}

const h2Style = {
  fontFamily: "'Georgia', 'Times New Roman', serif",
  fontSize: "clamp(24px, 4vw, 34px)",
  fontWeight: 400, lineHeight: 1.25,
  color: C.navy, margin: 0
};

// ── Main App ────────────────────────────────────────────────────

export default function CostaSmeraldaLanding() {
  return (
    <div style={{
      minHeight: "100vh",
      fontFamily: "system-ui, -apple-system, sans-serif",
      WebkitFontSmoothing: "antialiased",
      overflowX: "hidden"
    }}>
      {/* Sticky nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: `${C.navy}f5`, backdropFilter: "blur(12px)",
        padding: "12px 24px",
        borderBottom: `1px solid ${C.gold}20`,
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <span style={{
          fontFamily: "system-ui", fontSize: 13, color: C.white,
          letterSpacing: 3, fontWeight: 400
        }}>
          HUMANAISE
        </span>
        <span style={{
          fontSize: 12, color: C.gold, fontFamily: "system-ui",
          fontStyle: "italic"
        }}>
          AI Automation Agency
        </span>
      </nav>

      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <PilotSection />
      <ResultsSection />
      <PricingSection />
      <CTASection />
    </div>
  );
}
