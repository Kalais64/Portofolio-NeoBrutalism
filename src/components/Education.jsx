import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css'; // Reusing experience styles since they use identical layouts

const educationData = [
  {
    company: 'President University',
    role: 'Bachelor of Information System (GPA: 3.93)',
    date: 'Sep 2024 - Jun 2027 (Expected)',
    location: 'Jababeka Education Park',
    points: [
      'Coursework: ERP & Epicor, Business Process Re-engineering, DBMS, System Analysis.',
      'Key Achievement: Led a "Campus Waste Sorting" simulation system; awarded official recognition by the University Rector.'
    ]
  }
];

const Education = () => {
  return (
    <section id="education" className="experience section container">
      <motion.div
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Education</h2>
        <span className="dashes">-------</span>
      </motion.div>

      <div className="timeline">
        {educationData.map((edu, index) => (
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
                <h4 className="timeline-company">{edu.company}</h4>
                <h3 className="timeline-role">{edu.role}</h3>
              </div>
              <div className="timeline-meta">
                <span className="timeline-date">{edu.date}</span>
                <span className="timeline-location">{edu.location}</span>
              </div>
            </div>
            <ul className="timeline-points">
              {edu.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
