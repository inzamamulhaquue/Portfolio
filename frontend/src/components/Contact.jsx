import { contacts } from "../data";
import "../styles/contactStyles.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

const iconMap = {
  github: <FaGithub />,
  linkedin: <FaLinkedin />,
  email: <FaEnvelope />,
  phone: <FaPhone />
};

export default function Contact() {

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-grid">
        {contacts.map((c, i) => (
          <div key={i} className="contact-card">
            <div className="contact-icon">{iconMap[c.icon]}</div>
            <a href={c.link} target="_blank" rel="noreferrer">{c.platform}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
