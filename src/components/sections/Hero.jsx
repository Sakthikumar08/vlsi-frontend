import { motion } from 'framer-motion';
import { ArrowRight, Chip } from 'react-feather';
import Button from './common/Button';

const Hero = () => {
  const technologies = ['VLSI Design', 'ASIC Flow', 'Physical Design', 'Verification', 'DFT'];

  return (
    <section className="relative bg-gradient-to-br from-primary-900 to-primary-700 text-white overflow-hidden">
      <div className="section-container relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Mastering <span className="text-secondary-400">VLSI</span> & Professional Excellence
              </h1>
              <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto lg:mx-0">
                Cutting-edge training in Very Large Scale Integration design and professional skills development for semiconductor engineers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button variant="secondary" icon={ArrowRight} iconPosition="right">
                Explore Programs
              </Button>
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20">
                Meet Our Mentors
              </Button>
            </motion.div>
          </div>

          {/* Tech Chips Animation */}
          <motion.div 
            className="grid grid-cols-3 gap-4 mt-12 lg:mt-0"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.3
                }
              }
            }}
          >
            {technologies.map((tech, index) => (
              <motion.div
                key={tech}
                variants={{
                  hidden: { y: 20, opacity: 0 },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: { type: 'spring', stiffness: 100 }
                  }
                }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center justify-center border border-white/20"
              >
                <Chip className="mr-2" size={18} />
                <span className="text-sm font-medium">{tech}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [0, 100 * (i % 2 === 0 ? 1 : -1)],
              y: [0, 50 * (i % 3 === 0 ? 1 : -1)],
              rotate: [0, 180],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'linear',
            }}
            className="absolute opacity-5"
            style={{
              width: `${100 + i * 30}px`,
              height: `${100 + i * 30}px`,
              left: `${10 + i * 10}%`,
              top: `${10 + i * 5}%`,
              background: 'radial-gradient(circle, currentColor 0%, transparent 70%)',
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;