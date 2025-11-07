import React, { useMemo, useState } from "react";

function Bar({ label, value }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div style={{ marginBottom: 10 }}>
      <div className="small" style={{ display: "flex", justifyContent: "space-between" }}>
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="bar"><span style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

const Chip = ({ children }) => <span className="badge">{children}</span>;

const LEVELS = [
  {
    year: "1989",
    title: "Asentamientos informales y margen urbano",
    tags: ["Desierto", "Periferia", "Pre-política"],
    img: "https://images.unsplash.com/photo-1606988892327-1a29ea494c5a?auto=format&fit=crop&w=1200&q=60",
    caption: "Punto de partida: crecimiento desigual. La ciudad crece; no todos habitan su crecimiento.",
    text: "Iquique evidencia brecha espacial: informalidad, servicios precarios y distancia a empleo. Igualdad es promesa, la desigualdad experiencia.",
    choices: [
      { label: "Mapear desigualdades (diagnóstico participativo)", effect: { igualdad: +10, desigualdad: -5, participacion: +15 }, note: "Reconocer el territorio es el primer acto de igualdad." },
      { label: "Reubicar sin integración urbana", effect: { igualdad: -5, desigualdad: +15, participacion: -10 }, note: "La solución administrativa puede profundizar la distancia." }
    ]
  },
  {
    year: "1990–2003",
    title: "Políticas estatales y subsidio habitacional",
    tags: ["Estado", "Norma", "Financiamiento"],
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=60",
    caption: "El Estado proyecta igualdad en metros. ¿Puede la norma capturar la diferencia?",
    text: "Los programas amplían acceso a vivienda formal, pero suelen reproducir soluciones seriadas y periféricas.",
    choices: [
      { label: "Priorizar localización + servicios", effect: { igualdad: +15, desigualdad: -10, participacion: +5 }, note: "Igualdad como proximidad a oportunidades." },
      { label: "Maximizar unidades alejadas", effect: { igualdad: +5, desigualdad: +10, participacion: -5 }, note: "Cantidad sin ciudad suma metros pero resta derechos." }
    ]
  },
  {
    year: "2004",
    title: "Quinta Monroy: vivienda incremental",
    tags: ["Incremental", "Mitad construida", "Mitad por crecer"],
    img: "https://images.unsplash.com/photo-1597047084890-1c98a5726a7d?auto=format&fit=crop&w=1200&q=60",
    caption: "Diseñar lo que falta: igualdad como punto de partida, no de llegada.",
    text: "Se entrega estructura e infraestructura básica; los habitantes completan y expanden con reglas claras.",
    choices: [
      { label: "Co-diseño con pautas de ampliación", effect: { igualdad: +10, desigualdad: -10, participacion: +20 }, note: "La forma de la igualdad es un acuerdo colectivo." },
      { label: "Ampliación sin pautas", effect: { igualdad: 0, desigualdad: +15, participacion: +5 }, note: "La libertad sin criterios puede degradar el conjunto." }
    ]
  },
  {
    year: "2005–2025",
    title: "Apropiación y ciudad real",
    tags: ["Autoconstrucción", "Diferencia", "Espacio público"],
    img: "https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?auto=format&fit=crop&w=1200&q=60",
    caption: "La igualdad planificada deviene desigualdad apropiada. ¿Es esa diferencia libertad?",
    text: "Las ampliaciones generan heterogeneidad y microeconomías. Funciona si el barrio funciona como ciudad.",
    choices: [
      { label: "Consolidar espacio público + movilidad + equipamientos", effect: { igualdad: +15, desigualdad: -10, participacion: +10 }, note: "La igualdad urbana se habita en común." },
      { label: "Dejar al mercado la integración", effect: { igualdad: -5, desigualdad: +15, participacion: -5 }, note: "La ciudad sin política reproduce brecha." }
    ]
  },
  {
    year: "Hoy",
    title: "Evaluación crítica y futuro",
    tags: ["Indicadores", "Aprendizaje", "Suelo"],
    img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=60",
    caption: "La igualdad no se construye en serie: se habita en diferencia.",
    text: "Medir éxito en acceso a ciudad (suelo bien localizado, transporte, trabajo, cuidados). La vivienda es un medio; la igualdad urbana, el fin.",
    choices: [
      { label: "Política de suelo + mixtura urbana", effect: { igualdad: +20, desigualdad: -15, participacion: +10 }, note: "Derecho a la ciudad." },
      { label: "Subsidio sin ciudad", effect: { igualdad: +5, desigualdad: +10, participacion: -5 }, note: "Unidad sin entorno es medio derecho." }
    ]
  }
];

const MANIFIESTO = `La igualdad proyectada en metros no garantiza la igualdad urbana.
El enfoque incremental diseña lo suficiente y deja que la vida diseñe el resto.
Entre norma y apropiación aparece la ciudad real.`;

export default function App() {
  const [idx, setIdx] = useState(0);
  const [started, setStarted] = useState(false);
  const [stats, setStats] = useState({ igualdad: 40, desigualdad: 60, participacion: 30 });
  const [log, setLog] = useState([]);

  const level = LEVELS[idx];
  const progress = Math.round(((idx + 1) / LEVELS.length) * 100);

  function applyChoice(i) {
    const c = level.choices[i];
    setStats(s => ({
      igualdad: Math.max(0, Math.min(100, s.igualdad + c.effect.igualdad)),
      desigualdad: Math.max(0, Math.min(100, s.desigualdad + c.effect.desigualdad)),
      participacion: Math.max(0, Math.min(100, s.participacion + c.effect.participacion)),
    }));
    setLog(L => [
      `${level.year} · ${level.title} → ${c.label} (${c.note})`,
      ...L
    ]);
  }

  const badge = useMemo(() => {
    if (stats.igualdad - stats.desigualdad > 15 && stats.participacion > 50) return "Transformación Inclusiva";
    if (stats.desigualdad > stats.igualdad) return "Brecha Persistente";
    return "Equilibrio Inestable";
  }, [stats]);

  return (
    <>
      <header className="header">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 24px" }}>
          <div>
            <div style={{ fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>Historia 3A</div>
            <div className="small">Iquique · Igualdad & Desigualdad</div>
          </div>
          <div className="tagrow">
            <span className="badge">Estado</span>
            <span className="badge">Vivienda</span>
            <span className="badge">Ciudad</span>
          </div>
        </div>
      </header>

      {!started ? (
        <main className="container" style={{ paddingTop: 32 }}>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <h1 style={{ fontSize: 34, margin: "0 0 8px" }}>
                Web-juego narrativo: <span style={{ opacity: .8 }}>Iquique</span>
              </h1>
              <p className="caption">Recorre 5 niveles para explorar cómo políticas de igualdad responden (o no) a desigualdades urbanas.</p>
              <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", margin: "16px 0" }}>
                <div className="hud"><strong>Igualdad</strong><div className="small">Política pública y derechos urbanos.</div></div>
                <div className="hud"><strong>Desigualdad</strong><div className="small">Brechas socio-espaciales.</div></div>
                <div className="hud"><strong>Participación</strong><div className="small">Co-diseño y apropiación.</div></div>
              </div>
              <button className="btn btn-primary" onClick={() => setStarted(true)}>Iniciar recorrido</button>
            </div>
            <div className="card">
              <img className="img" src={LEVELS[2].img} alt="Quinta Monroy" />
            </div>
          </div>
        </main>
      ) : (
        <main className="container grid grid-3" style={{ paddingTop: 24 }}>
          {/* HUD IZQ (oculto en este layout) */}
          <aside className="hud" style={{ display: "none" }} />

          {/* HUD CENTRO IZQ */}
          <aside className="hud" style={{ display: "block" }}>
            <div className="small">HUD · Indicadores</div>
            <Bar label="Igualdad" value={stats.igualdad} />
            <Bar label="Desigualdad" value={stats.desigualdad} />
            <Bar label="Participación" value={stats.participacion} />
            <div className="hud" style={{ padding: 12, textAlign: "center", marginTop: 10 }}>
              Estado: <strong>{badge}</strong>
            </div>
            <div className="small" style={{ marginTop: 10 }}>Progreso</div>
            <div className="bar"><span style={{ width: `${progress}%` }} /></div>
            <div className="small" style={{ textAlign: "right" }}>{progress}%</div>
          </aside>

          {/* NIVEL */}
          <section className="card">
            <img className="img" src={level.img} alt={level.title} />
            <div style={{ padding: 16 }}>
              <div className="small">Nivel {idx + 1} · {level.year}</div>
              <h2 style={{ margin: "6px 0 10px" }}>{level.title}</h2>
              <div className="tagrow" style={{ marginBottom: 10 }}>
                {level.tags.map(t => <Chip key={t}>{t}</Chip>)}
              </div>
              <p className="caption">{level.caption}</p>
              <p className="small">{level.text}</p>
              <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 12 }}>
                {level.choices.map((c, i) => (
                  <button key={i} className="btn btn-ghost" onClick={() => applyChoice(i)}>
                    <div style={{ fontWeight: 700 }}>{c.label}</div>
                    <div className="note">{c.note}</div>
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button className="btn btn-ghost" disabled={idx === 0} onClick={() => setIdx(Math.max(0, idx - 1))}>◀ Anterior</button>
                {idx < LEVELS.length - 1 ? (
                  <button className="btn btn-primary" onClick={() => setIdx(Math.min(LEVELS.length - 1, idx + 1))}>Siguiente ▶</button>
                ) : (
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      const contenido = `Estado final
Igualdad: ${stats.igualdad}%
Desigualdad: ${stats.desigualdad}%
Participación: ${stats.participacion}%

Decisiones:
${log.map(x => `• ${x}`).join("\n")}`;
                      const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "historia3a_iqq_registro.txt";
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                  >
                    Exportar registro ▶
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* LATERAL DER */}
          <aside className="hud">
            <div className="small">Manifiesto</div>
            <div className="manifest">{MANIFIESTO}</div>
            <div className="small" style={{ marginTop: 10 }}>Registro de decisiones</div>
            <div className="log">
              {log.length === 0 ? (
                <div className="small" style={{ opacity: .6 }}>Aún no hay decisiones.</div>
              ) : (
                <ul>{log.map((L, i) => <li key={i} className="note">{L}</li>)}</ul>
              )}
            </div>
          </aside>
        </main>
      )}

      <footer className="small" style={{ textAlign: "center", padding: "24px 0", opacity: .7, borderTop: "1px solid #2a2a33", marginTop: 24 }}>
        FAUD-UNC · Historia 3A · Producto creativo final — Iquique, Chile
      </footer>
    </>
  );
}
