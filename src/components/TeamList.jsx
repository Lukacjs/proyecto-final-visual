const team = [
  {
    nombre: "Luka Iturri",
    rol: "Frontend / UI",
    desc: "Estructura general de la app, maquetado responsive, estilos base y componentes visuales."
  },
  {
    nombre: "Integrante 2",
    rol: "Lógica / Estados",
    desc: "Comienza a conectar datos, props y estados en componentes como tarjetas y listados."
  },
  {
    nombre: "Integrante 3",
    rol: "Back / Integración",
    desc: "Define endpoints / JSON simulado y flujo de datos esperado para futuras funciones."
  }
]

export default function TeamList() {
  return (
    <div className="team-grid" id="team">
      {team.map((m, idx) => (
        <article className="member-card" key={idx}>
          <div className="member-avatar">{m.nombre[0]}</div>
          <div className="member-body">
            <h4 className="member-name">{m.nombre}</h4>
            <p className="member-role">{m.rol}</p>
            <p className="member-desc">{m.desc}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
