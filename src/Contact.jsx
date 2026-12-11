import "./Contact.css";

const email = "harshitonloop@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="dot-band" aria-hidden="true" />
      <div className="divider" aria-hidden="true" />

      <h2 className="section-title" id="contact-title">
        Contact
      </h2>

      <div className="contact-content">
        <p>
          Have a project, opportunity, or idea to discuss? I’d be glad to hear
          from you.
        </p>
        <a className="contact-email" href={`mailto:${email}`}>
          {email}
          <span aria-hidden="true"> ↗</span>
        </a>
      </div>

      <div className="divider" aria-hidden="true" />
    </section>
  );
}
