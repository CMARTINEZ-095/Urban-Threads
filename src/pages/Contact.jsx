import { useState } from "react";
import ContactInfoCard from "../components/ContactInfoCard";

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialFormData);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newMessage = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
    };

    const storedMessages =
      JSON.parse(localStorage.getItem("urbanThreadsMessages")) || [];

    localStorage.setItem(
      "urbanThreadsMessages",
      JSON.stringify([...storedMessages, newMessage])
    );

    console.log("Mensaje capturado:", newMessage);

    setFormData(initialFormData);
    setSuccessMessage("Mensaje guardado correctamente en localStorage.");
  };

  return (
    <section className="contact-section">
      <div className="container">
        <div className="section-heading">
          <h2>CONTACTO</h2>
          <p>¿Tienes alguna pregunta? Nos encantaría escucharte</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>INFORMACIÓN DE CONTACTO</h3>

            <ContactInfoCard icon="📍" title="DIRECCIÓN">
              Calle Urban Style 123
              <br />
              28001 Madrid, España
            </ContactInfoCard>

            <ContactInfoCard icon="☎" title="TELÉFONO">
              +34 91 123 45 67
            </ContactInfoCard>

            <ContactInfoCard icon="✉" title="EMAIL">
              info@urbanthreads.com
            </ContactInfoCard>

            <ContactInfoCard icon="⏱" title="HORARIO">
              Lun - Vie: 9:00 - 18:00
              <br />
              Sáb: 10:00 - 14:00
            </ContactInfoCard>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>ENVÍANOS UN MENSAJE</h3>

            <p className="form-note">
              Demo: Este es un formulario de demostración. Los mensajes no se
              enviarán realmente.
            </p>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">NOMBRE</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">APELLIDOS</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">EMAIL</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">ASUNTO</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
              >
                <option value="">Selecciona un asunto</option>
                <option value="Consulta general">Consulta general</option>
                <option value="Información de producto">
                  Información de producto
                </option>
                <option value="Estado de pedido">Estado de pedido</option>
                <option value="Devoluciones">Devoluciones</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">MENSAJE</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>

            {successMessage && (
              <p className="success-message">{successMessage}</p>
            )}

            <button type="submit" className="submit-button">
              ENVIAR MENSAJE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;