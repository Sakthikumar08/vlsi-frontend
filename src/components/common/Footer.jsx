import { Link } from 'react-router-dom';
//import { motion } from 'framer-motion';
import { 
  Facebook, Twitter, LinkedIn, Instagram, Mail, Phone, MapPin 
} from 'react-feather';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Events', path: '/events' },
        { name: 'Achievements', path: '/achievements' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Course Content', path: '/course' },
        { name: 'Infrastructure', path: '/infrastructure' },
        { name: 'Mentors', path: '/mentors' },
        { name: 'Contact Us', path: '/contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Cookie Policy', path: '/cookies' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, url: 'https://facebook.com' },
    { icon: Twitter, url: 'https://twitter.com' },
    { icon: LinkedIn, url: 'https://linkedin.com' },
    { icon: Instagram, url: 'https://instagram.com' },
  ];

  return (
    <footer className="bg-dark-800 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Column */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-4">VLSI & PEP</h3>
            <p className="text-dark-300 mb-4">
              Advancing VLSI design and professional enhancement through cutting-edge research and comprehensive training.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="text-dark-300 hover:text-white transition-colors"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((column, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-dark-300 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail className="mt-1 mr-3 flex-shrink-0" size={18} />
                <span>contact@vlsipep.edu</span>
              </li>
              <li className="flex items-start">
                <Phone className="mt-1 mr-3 flex-shrink-0" size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start">
                <MapPin className="mt-1 mr-3 flex-shrink-0" size={18} />
                <span>
                  123 Tech Park Drive<br />
                  Silicon Valley, CA 94000
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-dark-700 text-center text-dark-400">
          <p>
            &copy; {currentYear} VLSI & Professional Enhancement Program. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;