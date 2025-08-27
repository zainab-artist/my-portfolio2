import React, { useState } from "react";
import ContactForm from './components/contact/ContactForm';
import ThemeToggle from './components/layout/ThemeToggle';
import FeedbackWall from './components/feedback/FeedbackWall';
import ProjectGallery from './components/projects/ProjectGallery';
import { motion } from "framer-motion";

import './styles/globals.css';
import LivePreview from './components/contact/LivePreview';

function App() {
  // ← state مشترک برای فرم
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  return (
    <div className="App">
      <ThemeToggle />
      <main className="main-container">
        {/* هدر با معرفی مختصر */}
        <header className="hero-section">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            👋 Hello, I'm Zainab Haidari
          </motion.h1>
          <p>Frontend Developer & UI Designer</p>
        </header>

        {/* بخش‌ها به ترتیب منطقی */}
        <ProjectGallery />

        <div className="content-grid">
          <div className="left-column">
            {/* ← فرم رو به state وصل کن */}
            <ContactForm formData={formData} setFormData={setFormData} />
            <LivePreview formData={formData} />
          </div>
          <div className="right-column">
            <FeedbackWall />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;