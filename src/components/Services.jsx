import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const servicesData = [
  {
    icon: '01',
    title: 'AI & Workflow Automation',
    description: 'Engineering dynamic automation scripts and robust state machines to streamline complex system logic and accelerate operational efficiency.',
    bgColor: '#FFFDF0'
  },
  {
    icon: '02',
    title: 'Mobile App Development',
    description: 'Developing cross-platform (Flutter) and native iOS (SwiftUI/MVVM) applications optimized for performance and intuitive user experiences.',
    bgColor: '#FFFDF0'
  },
  {
    icon: '03',
    title: 'ERP Architecture',
    description: 'Specializing in Epicor, SAP, and Odoo to deliver scalable system solutions and bridge technical constraints with business operations.',
    bgColor: '#FFFDF0'
  }
];

const Services = () => {
  return (
    <section id="services" className="services section container">
      <motion.div 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>What Do I Do?</h2>
        <span className="dashes">-------</span>
      </motion.div>
      
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <motion.div 
            key={index} 
            className="service-card b-border b-shadow" 
            style={{ backgroundColor: service.bgColor }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="service-icon b-border">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
