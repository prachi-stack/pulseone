import React from 'react'
import { Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar'
import HeroSection from './components/Hero'
import Benefits from './components/Benefits'
import Footer from './components/Footer'
import FAQSection from './components/FAQ'
import CTASection from './components/CTA'
import HowItWorks from './components/HowITWorks'
import Problems from './components/Problems'
import Pillars from './components/Pillars'
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import OurPartners from './components/OurPartners';
import About from './pages/About';
import Blog from './pages/Blog';
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <>
      <Navbar />

      <ScrollToTop />

      <Routes>
        <Route path="/" element={
          <div className="">
            <div id="hero">
              <HeroSection />
            </div>
            <div id="problems">
              <Problems />
            </div>
            <div id="benefits">
              <Benefits />
            </div>
            <div id="pillars">
              <Pillars />
            </div>
            <div id="howitworks">
              <HowItWorks />
            </div>
            <OurPartners />
            <div id="faq">
              <FAQSection />
            </div>
            <CTASection />
          </div>
        } />

        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
        <Route path="/about" element={<About />} />  
        <Route path="/blog" element={<Blog />} />  
      </Routes>

      <Footer />
    </>
  )
}

export default App
