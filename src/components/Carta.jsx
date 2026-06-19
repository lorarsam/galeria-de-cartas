import { useState } from "react"
import { gradientes, coloresBorde } from "../data/tipos"

const estilos = {
  carta: {
    border: `2px solid var(--color-borde)`,
    borderRadius: 12,
    padding: "24px 20px", margin: 8,
    width: 200, minHeight: 220,
    display: "flex", flexDirection: "column",
    background: "#0F1628",
    boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
  },
  header: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", marginBottom: 12,
  },
  nombre: { margin: 0, color: "#E9EEF8" },
  emoji: { fontSize: 32 },
  texto: { margin: "4px 0", color: "#8C9AB9" },
  badgeOuter: {
    background: "var(--gradiente)",
    borderRadius: 999, padding: 2,
    display: "inline-block", marginTop: 8, marginBottom: 12,
    alignSelf: "flex-start",
  },
  badgeInner: {
    background: "#0F1628",
    borderRadius: 999, padding: "2px 10px",
    display: "block",
    fontWeight: 600, fontSize: "0.75em",
    letterSpacing: "0.05em",
    color: "#fff",
  },
  acciones: {
    marginTop: "auto", display: "flex", flexDirection: "column", gap: 8,
  },
  btnVer: {
    padding: "8px 16px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(97,218,251,0.12)",
    color: "#61DAFB",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.85em",
  },
  btnLike: {
    padding: "8px 16px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,138,107,0.12)",
    color: "#FF8A6B",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.85em",
  },
}

function Carta({ nombre, tipo, poder, emoji }) {
  const [likes, setLikes] = useState(() => {
    const saved = localStorage.getItem("likes-" + nombre)
    return saved ? Number(saved) : 0
  })

  return (
    <div
      style={{
        ...estilos.carta,
        border: `2px solid ${coloresBorde[tipo]}`,
      }}
    >
      <div style={estilos.header}>
        <h3 style={estilos.nombre}>{nombre}</h3>
        <span style={estilos.emoji}>{emoji}</span>
      </div>
      <p style={estilos.texto}>Tipo: {tipo}</p>
      <p style={estilos.texto}>Poder: {poder}</p>
      {poder > 80 && (
        <span
          style={{
            ...estilos.badgeOuter,
            background: gradientes[tipo],
          }}
        >
          <span style={estilos.badgeInner}>
            ⚡ LEGENDARIA
          </span>
        </span>
      )}
      <div style={estilos.acciones}>
        <button
          onClick={() => alert("Elegiste: " + nombre)}
          style={estilos.btnVer}
        >
          Ver carta
        </button>
        <button
          onClick={() => {
            const nuevo = likes + 1
            setLikes(nuevo)
            localStorage.setItem("likes-" + nombre, nuevo)
          }}
          style={estilos.btnLike}
        >
          ❤️ {likes}
        </button>
      </div>
    </div>
  )
}

export default Carta
