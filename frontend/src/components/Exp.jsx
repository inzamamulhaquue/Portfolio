import { experiences } from "../data";
import "../styles/expStyles.css";

export default function Experience() {

  return (
    <section id="experience" className="experience-section">
      <h2 className="experience-title">Experience</h2>

      <div className="experience-timeline">
        {experiences.map((exp, i) => (
          <div key={i} className="experience-card">
            <h3>{exp.role}</h3>
            <h4>@ {exp.company}</h4>
            <span className="duration">{exp.duration}</span>
            <ul>
              {exp.description.map((point, idx) => (
                <li key={idx}>- {point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
