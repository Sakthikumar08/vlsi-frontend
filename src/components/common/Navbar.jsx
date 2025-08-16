import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../../constants';
//import { motion } from 'framer-motion';
import { Menu, X, ChevronDown } from 'react-feather';
//import logo from '../../public/assets/images/logo.svg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/90 backdrop-blur-sm'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="" 
              alt="VLSI & PEP Logo" 
              className="h-10 w-auto"
            />
            <span className="text-dark-800 font-heading font-bold text-xl hidden sm:block">
              VLSI & PEP
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <div key={link.id} className="relative group">
                {link.subLinks ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(link.id)}
                      className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                        location.pathname.includes(link.path) 
                          ? 'text-primary-600' 
                          : 'text-dark-600 hover:text-primary-600'
                      }`}
                    >
                      {link.title}
                      <ChevronDown 
                        size={16} 
                        className={`ml-1 transition-transform ${
                          activeDropdown === link.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {activeDropdown === link.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 mt-2 w-56 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-dark-100 ring-opacity-5 focus:outline-none z-50"
                      >
                        <div className="py-1">
                          {link.subLinks.map((subLink) => (
                            <Link
                              key={subLink.id}
                              to={subLink.path}
                              className={`block px-4 py-2 text-sm ${
                                location.pathname === subLink.path
                                  ? 'bg-primary-50 text-primary-600'
                                  : 'text-dark-700 hover:bg-dark-50 hover:text-dark-900'
                              }`}
                              onClick={() => setActiveDropdown(null)}
                            >
                              {subLink.title}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.path}
                    className={`px-3 py-2 text-sm font-medium rounded-md relative ${
                      location.pathname === link.path
                        ? 'text-primary-600'
                        : 'text-dark-600 hover:text-primary-600'
                    }`}
                  >
                    {link.title}
                    {location.pathname === link.path && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 bottom-0 h-0.5 w-full bg-primary-600"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </Link>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              className="ml-4 btn-primary px-4 py-2 text-sm"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark-600 hover:text-dark-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg overflow-hidden"
        >
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.id}>
                {link.subLinks ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(link.id)}
                      className={`flex justify-between w-full px-3 py-2 rounded-md text-base font-medium ${
                        location.pathname.includes(link.path)
                          ? 'bg-primary-50 text-primary-600'
                          : 'text-dark-600 hover:bg-dark-50 hover:text-dark-900'
                      }`}
                    >
                      {link.title}
                      <ChevronDown 
                        size={16} 
                        className={`ml-1 transition-transform ${
                          activeDropdown === link.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {activeDropdown === link.id && (
                      <div className="pl-4">
                        {link.subLinks.map((subLink) => (
                          <Link
                            key={subLink.id}
                            to={subLink.path}
                            className={`block px-3 py-2 rounded-md text-base font-medium ${
                              location.pathname === subLink.path
                                ? 'bg-primary-50 text-primary-600'
                                : 'text-dark-600 hover:bg-dark-50 hover:text-dark-900'
                            }`}
                            onClick={() => setIsOpen(false)}
                          >
                            {subLink.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.path}
                    className={`block px-3 py-2 rounded-md text-base font-medium ${
                      location.pathname === link.path
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-dark-600 hover:bg-dark-50 hover:text-dark-900'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.title}
                  </Link>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              className="block btn-primary w-full text-center mt-2"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;