import React from "react";
import certificate from "../../assets/softcrowd-internship.jpeg";

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 className="section-title" id="experience-title">Experience</h2>
      <article className="education-card">
        <h3 className="internship-role">Software Developer Intern</h3>
        <p><strong>Aarya Innovtech Pvt. Ltd.</strong> · Nashik, Maharashtra</p>
        <p>
          <time dateTime="2026-08-16">16 August 2026</time> – Present (6-month internship)
        </p>
        <p>
          I build Java applications as part of the IT team at Aarya Innovtech.
          This role builds on my earlier Java training and gives me the
          opportunity to apply what I learned to software projects at work.
        </p>
        <p>
          I have also developed software for Internet of Things (IoT) projects.
          Working on these applications has helped me understand how software
          interacts with connected devices and how a device's behavior shapes
          the way an application works.
        </p>
      </article>
      <article className="education-card">
        <h3 className="internship-role">Java Trainee Intern</h3>
        <p><strong>SoftCrowd Technologies Pvt. Ltd.</strong> · Nashik, Maharashtra</p>
        <p>
          <time dateTime="2025-06-01">1 June 2025</time> –{" "}
          <time dateTime="2025-11-30">30 November 2025</time> (6 months)
        </p>
        <p>
          During my internship, I learned how the different parts of a web
          application fit together. I studied backend development with Java and
          Spring Boot, learned how to store and query data in MySQL, and explored
          how the Model-View-Controller (MVC) pattern separates application logic
          from the user interface. On the frontend, I practiced building reusable
          components with React and creating responsive layouts with Bootstrap.
        </p>
        <p>
          The assignments also helped me become a more independent learner.
          I practiced breaking problems into smaller steps, asking clear
          questions when I needed guidance, and planning my time to finish
          tasks on schedule.
        </p>
        <div className="hero-buttons">
          <a href={certificate} target="_blank" rel="noreferrer"
            aria-label="View Certificate (opens in a new tab)">
            View Certificate
          </a>
        </div>
      </article>
    </section>
  );
}

export default Experience;
