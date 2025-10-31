export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <span className="brand-badge">PF</span>
          <div className="brand-text">
            <strong>Proyecto Final</strong>
            <small>Versión visual preliminar</small>
          </div>
        </div>

        <nav className="nav">
          <a className="nav-link" href="#hero">Inicio</a>
          <a className="nav-link" href="#features">Funcionalidad</a>
          <a className="nav-link" href="#team">Equipo</a>
          <a className="nav-cta" href="#contacto">Contacto</a>
        </nav>
      </div>
    </header>
  )
}
