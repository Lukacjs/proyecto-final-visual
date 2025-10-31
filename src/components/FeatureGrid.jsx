const features = [
  {
    title: "Dashboard en tiempo real",
    desc: "Resumen rápido de métricas clave. Vista limpia con alertas y mini-gráficas.",
    status: "Listo visual"
  },
  {
    title: "Gestión de usuarios",
    desc: "Listado de usuarios con tarjeta individual, inspirado en el TP12 de React.",
    status: "En progreso"
  },
  {
    title: "Reportes exportables",
    desc: "Botones para descargar info en distintos formatos. A definir interacción.",
    status: "Pendiente"
  },
  {
    title: "Soporte integrado",
    desc: "Acceso rápido a ayuda / FAQ. Espacio para contacto directo.",
    status: "Listo visual"
  }
]

export default function FeatureGrid() {
  return (
    <div className="features-grid" id="features">
      {features.map((f, i) => (
        <article className="feature-card" key={i}>
          <header className="feature-head">
            <div className="feature-icon" aria-hidden="true">{i + 1}</div>
            <div>
              <h3 className="feature-title">{f.title}</h3>
              <span className="feature-status">{f.status}</span>
            </div>
          </header>
          <p className="feature-desc">{f.desc}</p>
        </article>
      ))}
    </div>
  )
}
