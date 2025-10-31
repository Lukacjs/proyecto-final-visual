export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            Plataforma de Gestión <span className="accent">Moderna</span>
          </h1>
          <p className="hero-desc">
            Esta maqueta ilustra la idea general del producto:
            un panel simple, limpio y adaptable a mobile. El foco está en la
            claridad visual y la organización en componentes.
          </p>

          <div className="hero-actions">
            <button className="btn primary">Probar demo</button>
            <button className="btn ghost">Ver documentación</button>
          </div>

          <ul className="stats">
            <li>
              <strong>+120</strong>
              <span>usuarios activos</span>
            </li>
            <li>
              <strong>99.9%</strong>
              <span>uptime</span>
            </li>
            <li>
              <strong>24/7</strong>
              <span>soporte</span>
            </li>
          </ul>
        </div>

        <div className="hero-card">
          <div className="dashboard-card">
            <div className="dash-header">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="dash-title">Panel rápido</span>
            </div>
            <div className="dash-body">
              <div className="dash-row">
                <span className="dash-label">Tareas abiertas</span>
                <span className="dash-value">7</span>
              </div>
              <div className="dash-row">
                <span className="dash-label">Alertas</span>
                <span className="dash-value warn">2</span>
              </div>
              <div className="dash-row">
                <span className="dash-label">Mensajes</span>
                <span className="dash-value ok">14</span>
              </div>
              <div className="mini-chart">
                <div className="bar h-20" />
                <div className="bar h-40" />
                <div className="bar h-30" />
                <div className="bar h-60" />
                <div className="bar h-50" />
                <div className="bar h-70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
