import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', href: '/', type: 'route' },
  { label: 'Portfolio', href: '/portfolio', type: 'route' },
  { label: 'Services', href: '/services', type: 'route' },
  { label: 'Pricing', href: '/pricing', type: 'route' },
  { label: 'Contacts', href: '#contact', type: 'scroll' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (e: React.MouseEvent, item: typeof navItems[0]) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (item.type === 'scroll') {
      if (location.pathname !== '/') {
        // If not on home, navigate to home then scroll
        navigate('/');
        // We need to wait for navigation, but hash in URL usually handles it or we can try timeout
        setTimeout(() => {
            const element = document.querySelector(item.href);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        // If already on home, just scroll
        const element = document.querySelector(item.href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(item.href);
      if (item.href === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-titan-950/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
            className="flex items-center gap-2 font-bold text-2xl tracking-tight cursor-pointer" 
            onClick={() => navigate('/')}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-white to-gray-400 rounded-lg flex items-center justify-center text-titan-900">
            T
          </div>
          <span>Titan<span className="font-light">Leap</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 bg-white/5 px-8 py-2 rounded-full border border-white/10 backdrop-blur-sm">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavigation(e, item)}
              className={`text-sm font-medium hover:text-accent-yellow transition-colors ${
                location.pathname === item.href ? 'text-accent-yellow' : 'text-gray-300'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button 
            onClick={() => {
                if(location.pathname !== '/') {
                    navigate('/');
                    setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
                } else {
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }
            }}
            className="px-5 py-2 rounded-full border border-white/30 hover:bg-white hover:text-titan-900 transition-all font-medium text-sm"
          >
            Let's talk
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-titan-950 border-t border-white/10 p-6 flex flex-col gap-4 shadow-2xl h-screen">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-lg font-medium hover:text-accent-yellow ${location.pathname === item.href ? 'text-accent-yellow' : 'text-gray-300'}`}
              onClick={(e) => handleNavigation(e, item)}
            >
              {item.label}
            </a>
          ))}
          <button 
             onClick={() => {
                setMobileMenuOpen(false);
                if(location.pathname !== '/') {
                    navigate('/');
                    setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
                } else {
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }
            }}
            className="mt-4 w-full py-3 rounded-lg bg-white text-titan-900 font-bold"
          >
            Let's talk
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;