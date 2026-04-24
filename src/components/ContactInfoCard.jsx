function ContactInfoCard({ icon, title, children }) {
  return (
    <article className="contact-info-card">
      <div className="contact-info-icon">{icon}</div>

      <div>
        <h4>{title}</h4>
        <p>{children}</p>
      </div>
    </article>
  );
}

export default ContactInfoCard;