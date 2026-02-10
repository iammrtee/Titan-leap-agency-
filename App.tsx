import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Work from './pages/Work';
import Pricing from './pages/Pricing';
import Services from './pages/Services';
import AuditModal from './components/AuditModal';

function App() {
  const [isAuditOpen, setIsAuditOpen] = useState(false);

  const openAudit = () => setIsAuditOpen(true);
  const closeAudit = () => setIsAuditOpen(false);

  return (
    <Router>
      <div className="min-h-screen bg-[#1a0b3c] text-white font-sans selection:bg-accent-yellow selection:text-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home onOpenAudit={openAudit} />} />
            <Route path="/portfolio" element={<Work onOpenAudit={openAudit} />} />
            <Route path="/services" element={<Services onOpenAudit={openAudit} />} />
            <Route path="/pricing" element={<Pricing onOpenAudit={openAudit} />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Audit Modal */}
        <AuditModal isOpen={isAuditOpen} onClose={closeAudit} />
      </div>
    </Router>
  );
}

export default App;