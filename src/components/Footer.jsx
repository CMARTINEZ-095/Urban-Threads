import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <section className="footer-brand">
          <h3>URBAN THREADS</h3>
          <p>
            Redefiniendo el estilo urbano con diseños minimalistas y calidad
            premium.
          </p>
        </section>

        <section className="footer-column">
          <h4>ENLACES</h4>
          <Link to="/">Inicio</Link>
          <Link to="/productos">Productos</Link>
          <Link to="/contacto">Contacto</Link>
        </section>

        <section className="footer-column">
          <h4>AYUDA</h4>
          <a href="#guia-tallas">Guía de tallas</a>
          <a href="#envios">Envíos</a>
          <a href="#devoluciones">Devoluciones</a>
          <a href="#faq">FAQ</a>
        </section>

        <section className="footer-column">
          <h4>SÍGUENOS</h4>
          <div className="social-links">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.34 2 1.86 6.48 1.86 12.07c0 4.99 3.66 9.12 8.44 9.93v-7.03H8.34v-2.9h3.96V9.32c0-3.93 2.34-6.09 5.93-6.09 1.72 0 3.52.31 3.52.31v3.87h-1.98c-1.95 0-2.56 1.21-2.56 2.45v2.24h4.36l-.7 2.9h-3.66v7.03c4.78-.81 8.44-4.94 8.44-9.93z" fill="currentColor"/>
              </svg>
            </a>

            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M22 5.92c-.63.28-1.3.46-2 .55.72-.43 1.27-1.1 1.53-1.9-.67.4-1.41.68-2.2.83A3.45 3.45 0 0016.1 4c-1.9 0-3.44 1.56-3.44 3.48 0 .27.03.53.09.78C9.1 8 5.28 6.1 2.73 3.08c-.3.52-.47 1.12-.47 1.76 0 1.21.61 2.28 1.54 2.91-.56-.02-1.08-.17-1.54-.42v.04c0 1.69 1.2 3.1 2.8 3.42-.29.08-.6.12-.92.12-.23 0-.45-.02-.67-.06.46 1.42 1.8 2.45 3.39 2.48A6.9 6.9 0 012 19.54a9.7 9.7 0 005.29 1.55c6.35 0 9.83-5.32 9.83-9.94v-.45c.67-.48 1.25-1.08 1.7-1.77-.6.27-1.26.45-1.95.53z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </section>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Urban Threads. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;