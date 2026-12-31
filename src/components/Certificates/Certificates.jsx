import React from "react";
import internship from "../../assets/softcrowd-internship.jpeg";
import advancedMobile from "../../assets/MKCL Adv Mobile App Dev.jpeg";
import mobile from "../../assets/MKCL Mobile App Dev.jpeg";
import basicIT from "../../assets/MKCL Tech Skill.jpeg";

const program = "MKCL · SARTHI CSMS-DEEP";
const certificates = [
  {
    title: "Java Trainee Internship",
    issuer: "SoftCrowd Technologies",
    details: "6 months · 30 November 2025",
    file: internship,
  },
  {
    title: "Advanced Mobile App Development",
    issuer: program,
    details: "Module IV · 92% · 15 April 2024",
    file: advancedMobile,
  },
  {
    title: "Mobile App Development",
    issuer: program,
    details: "Module III · 87% · 10 January 2024",
    file: mobile,
  },
  {
    title: "Basic Information Technology Skills",
    issuer: program,
    details: "Module II · 96% · 10 January 2024",
    file: basicIT,
  },
];

export default function Certificates() {
  return (
    <section id="certificates" aria-labelledby="certificates-title">
      <h2 className="section-title" id="certificates-title">Certificates</h2>
      <div className="certificate-grid">
        {certificates.map(({ title, issuer, details, file }) => (
          <article key={title} className="certificate-card">
            <h3>{title}</h3>
            <p>{issuer}</p>
            <p>{details}</p>
            <div className="hero-buttons">
              <a href={file} target="_blank" rel="noreferrer"
                aria-label={`View Certificate for ${title} (opens in a new tab)`}>
                View Certificate
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
