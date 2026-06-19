import { useState } from "react"

const cartas = [
  { id: 1, nombre: "Dragón", tipo: "Fuego",  poder: 95, emoji: "🐉" },
  { id: 2, nombre: "Mago",   tipo: "Magia",  poder: 70, emoji: "🧙" },
  { id: 3, nombre: "Gato",   tipo: "Normal", poder: 30, emoji: "🐱" },
  { id: 4, nombre: "Golem",  tipo: "Tierra", poder: 88, emoji: "🗿" },
  { id: 5, nombre: "Sirena", tipo: "Agua",   poder: 60, emoji: "🧜" },
  { id: 6, nombre: "Fénix",  tipo: "Fuego",  poder: 99, emoji: "🔥" },
]

const gradientes = {
  Fuego:  "linear-gradient(135deg, #ff4500, #ff8c00)",
  Magia:  "linear-gradient(135deg, #8b5cf6, #d946ef)",
  Normal: "linear-gradient(135deg, #6b7280, #9ca3af)",
  Tierra: "linear-gradient(135deg, #8b4513, #d2691e)",
  Agua:   "linear-gradient(135deg, #06b6d4, #38bdf8)",
}

const coloresBorde = {
  Fuego:  "#ff4500",
  Magia:  "#8b5cf6",
  Normal: "#6b7280",
  Tierra: "#8b4513",
  Agua:   "#06b6d4",
}

function Carta({ nombre, tipo, poder, emoji }) {
  const [likes, setLikes] = useState(() => {
    const saved = localStorage.getItem("likes-" + nombre)
    return saved ? Number(saved) : 0
  })
  return (
    <div style={{
      border: `2px solid ${coloresBorde[tipo]}`,
      borderRadius: 12,
      padding: "24px 20px", margin: 8,
      width: 200, minHeight: 220,
      display: "flex", flexDirection: "column",
      background: "#0F1628",
      boxShadow: "0 8px 24px rgba(0,0,0,0.4)"
    }}>
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: 12
      }}>
        <h3 style={{ margin: 0, color: "#E9EEF8" }}>{nombre}</h3>
        <span style={{ fontSize: 32 }}>{emoji}</span>
      </div>
      <p style={{ margin: "4px 0", color: "#8C9AB9" }}>Tipo: {tipo}</p>
      <p style={{ margin: "4px 0", color: "#8C9AB9" }}>Poder: {poder}</p>
      {poder > 80 && (
        <span style={{
          background: gradientes[tipo],
          borderRadius: 999, padding: 2,
          display: "inline-block", marginTop: 8, marginBottom: 12,
          alignSelf: "flex-start",
        }}>
          <span style={{
            background: "#0F1628",
            borderRadius: 999, padding: "2px 10px",
            display: "block",
            fontWeight: 600, fontSize: "0.75em",
            letterSpacing: "0.05em",
            color: "#fff",
          }}>
            ⚡ LEGENDARIA
          </span>
        </span>
      )}
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
        <button
          onClick={() => alert("Elegiste: " + nombre)}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.14)",
            background: "rgba(97,218,251,0.12)",
            color: "#61DAFB",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "0.85em",
          }}
        >
          Ver carta
        </button>
        <button
          onClick={() => {
            const nuevo = likes + 1
            setLikes(nuevo)
            localStorage.setItem("likes-" + nombre, nuevo)
          }}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.14)",
            background: "rgba(255,138,107,0.12)",
            color: "#FF8A6B",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "0.85em",
          }}
        >
          ❤️ {likes}
        </button>
      </div>
    </div>
  )
}

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🃏 Mi galería de cartas</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {cartas.map((c) => (
          <Carta key={c.id} nombre={c.nombre} tipo={c.tipo} poder={c.poder} emoji={c.emoji} />
        ))}
      </div>
    </div>
  )
}

export default App
