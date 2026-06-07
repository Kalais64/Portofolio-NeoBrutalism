import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const experienceData = [
  {
    company: 'Losi Studio',
    role: 'System Logic Developer',
    date: 'Mar 2026 - Present',
    location: 'Jakarta (Hybrid)',
    points: [
      'Engineered dynamic automation scripts using LuaU, streamlining complex system logic and accelerating operational efficiency by ~40%.',
      'Designed robust state machines and end-to-end workflows (mirroring enterprise business logic), ensuring seamless data transitions.',
      'Executed deadline-driven development within a cross-functional Agile team, leveraging ClickUp to achieve 100% on-time deployment.',
      'Optimized backend architecture to support AI integration, demonstrating strong adaptability.'
    ]
  },
  {
    company: 'Apple Student Swift Challenge',
    role: 'iOS Developer (Project-Based)',
    date: 'Feb 2026 - Mar 2026',
    location: 'Cupertino, United States',
    points: [
      'Engineered a functional iOS prototype using SwiftUI and MVVM architecture within a tight 3-week timeframe.',
      'Complied strictly with Apple\'s HIG, optimizing front-end data flow and achieving a zero-crash rate during local testing.'
    ]
  },
  {
    company: 'PT Jababeka Tbk',
    role: 'Project Leader (System Development)',
    date: 'Aug 2025 - Feb 2026',
    location: 'Jababeka Education Park, Indonesia',
    points: [
      'Led a 6+ member cross-functional team through the full SDLC to deploy a scalable interactive platform within strict deadlines.',
      'Acted as the primary liaison between technical developers and corporate stakeholders, reducing project miscommunications by 90%.',
      'Drove system adoption, generating thousands of initial user engagements and earning official recognition from Roblox USA executives.'
    ]
  },
  {
    company: 'Waresys ERP Mobile',
    role: 'Junior Developer',
    date: 'Aug 2024 - May 2025',
    location: 'Cikarang, Indonesia',
    points: [
      'Engineered a cross-platform Flutter ERP app, optimizing warehouse operations and reducing manual data entry time by ~30% for SMEs.',
      'Integrated Firebase backend APIs for real-time data sync across 4 core modules with sub-second retrieval.',
      'Designed an intuitive UI for field workers, translating business logic into workflows that decreased user onboarding time by 40%.',
      'Developed offline capabilities using local storage to ensure 100% system availability during field connectivity drops.'
    ]
  },
  {
    company: 'President University Roblox Developer',
    role: 'Head of Technical Dev Division',
    date: 'Sep 2025 - Apr 2026',
    location: 'Jababeka Education Park',
    points: [
      'Managed Agile SDLC for 5+ concurrent technical modules, orchestrating sprints to ensure 100% on-time deployment.',
      'Established strict QA protocols, minimizing technical debt and reducing system latency by 35% across a team of 15+ developers.'
    ]
  },
  {
    company: 'Shutter Photography',
    role: 'Chairperson (President)',
    date: 'Aug 2025 - Apr 2026',
    location: 'Jababeka Education Park',
    points: [
      'Directed operations and strategic resource management for 120+ personnel, improving team output efficiency by 40%.',
      'Implemented strict SOPs, significantly accelerating cross-functional, on-field decision-making speed by 50%.',
      'Managed budget forecasting for large-scale events, reducing overhead costs by 15% through strategic vendor integration.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="experience section container">
      <motion.div
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Experience</h2>
        <span className="dashes">-------</span>
      </motion.div>

      <div className="timeline">
        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="timeline-header">
              <div className="timeline-title-group">
                <h4 className="timeline-company">{exp.company}</h4>
                <h3 className="timeline-role">{exp.role}</h3>
              </div>
              <div className="timeline-meta">
                <span className="timeline-date">{exp.date}</span>
                <span className="timeline-location">{exp.location}</span>
              </div>
            </div>
            <ul className="timeline-points">
              {exp.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
