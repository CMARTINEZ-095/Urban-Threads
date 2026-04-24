import { Link } from "react-router-dom";
import FeatureCard from "../components/FeatureCard";
import Products from "./Products";
import Contact from "./Contact";

const features = [
  {
    id: 1,
    icon: "✦",
    title: "DISEÑO ÚNICO",
    description: "Piezas exclusivas con estética urbana y minimalista",
  },
  {
    id: 2,
    icon: "◆",
    title: "CALIDAD PREMIUM",
    description: "Materiales de alta calidad para máxima durabilidad",
  },
  {
    id: 3,
    icon: "↗",
    title: "ENVÍO RÁPIDO",
    description: "Entrega express en 24-48 horas",
  },
];

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content">
         
          <h1>ESTILO URBANO REDEFINIDO</h1>
          <p>
            Descubre nuestra colección exclusiva de ropa urbana minimalista
          </p>

          <Link to="/productos" className="primary-button">
            EXPLORAR COLECCIÓN
          </Link>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

 
    </>
  );
}

export default Home;