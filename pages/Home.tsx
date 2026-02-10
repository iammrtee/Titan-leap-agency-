import React from 'react';
import Hero from '../components/Hero';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

interface HomeProps {
    onOpenAudit: () => void;
}

const Home: React.FC<HomeProps> = ({ onOpenAudit }) => {
  return (
    <>
      <Hero onOpenAudit={onOpenAudit} />
      {/* Expertise moved to dedicated /services page */}
      <Process />
      <Testimonials />
      <Contact onOpenAudit={onOpenAudit} />
    </>
  );
};

export default Home;