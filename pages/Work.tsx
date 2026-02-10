import React, { useEffect } from 'react';
import Portfolio from '../components/Portfolio';
import Contact from '../components/Contact';

interface WorkProps {
  onOpenAudit: () => void;
}

const Work: React.FC<WorkProps> = ({ onOpenAudit }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Portfolio />
      <Contact onOpenAudit={onOpenAudit} />
    </>
  );
};

export default Work;