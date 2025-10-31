export default function Footer() {
  return (
    <footer className="site-footer" id="contacto">
      <div className="container footer-inner">
        <div>
          <strong>Proyecto Final · Vista previa</strong>
          <p className="muted">
            Esta entrega cubre estructura general, diseño visual responsive,
            estilos centrales y componentes clave (header, hero, cards, grid, equipo).
          </p>
        </div>
        <div className="footer-col">
          <p className="muted">¿Dudas / errores encontrados?</p>
          <p>• Falta conectar la data real.<br/>• Falta navegación real con router.<br/>• Falta lógica de formulario.</p>
        </div>
      </div>
      <div className="footer-copy">
        <small>Hecho con React + Vite · Entrega visual inicial</small>
      </div>
    </footer>
  )
}
