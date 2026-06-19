import cartas from "./data/cartas"
import Carta from "./components/Carta"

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
