import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const skillsList = [
  { name: 'Epicor Kinetic', highlight: true },
  { name: 'SAP & Odoo', highlight: true },
  { name: 'ERP Architecture', highlight: true },
  { name: 'Flutter & SwiftUI', highlight: true },
  { name: 'React.js', highlight: true },
  { name: 'LuaU Scripting', highlight: true },
  { name: 'BPR & Gap Analysis', highlight: false },
  { name: 'WMS', highlight: false },
  { name: 'Firebase & Supabase', highlight: false },
  { name: 'RDBMS & APIs', highlight: false },
  { name: 'Agile & SDLC', highlight: false },
  { name: 'Git/GitHub', highlight: false },
  { name: 'MVVM Architecture', highlight: false },
  { name: 'SOP Development', highlight: false },
  { name: 'Business-to-Technical Translation', highlight: false },
  { name: 'On-Site Troubleshooting', highlight: false },
  { name: 'End-User Empathy & Training', highlight: false },
  { name: 'Cross-Functional Leadership', highlight: false },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 }
};

const Skills = () => {
  return (
    <section id="skills" className="skills section container">
      <motion.div 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Skills</h2>
        <span className="dashes">-------</span>
      </motion.div>
      
      <motion.div 
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {skillsList.map((skill, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`skill-badge b-border b-shadow ${skill.highlight ? 'highlight' : ''}`}
          >
            {skill.name}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
