import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import FeatureGrid from './components/FeatureGrid.jsx'
import TeamList from './components/TeamList.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <section className="section">
          <h2 className="section-title">Características principales</h2>
          <p className="section-desc">
            Estas son las funcionalidades núcleo que el proyecto ofrecería. Cada tarjeta es un
            componente reutilizable con título, descripción y un pequeño estado visual.
          </p>
          <FeatureGrid />
        </section>

        <section className="section alt">
          <h2 className="section-title">Nuestro equipo</h2>
          <p className="section-desc">
            Ejemplo de listado dinámico mapeado desde un array. Esto muestra cómo pensamos
            separar datos y presentación en componentes pequeños.
          </p>
          <TeamList />
        </section>
      </main>
      <Footer />
    </div>
  )
}
