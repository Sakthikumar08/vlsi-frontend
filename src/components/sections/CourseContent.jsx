import { motion } from 'framer-motion';
import SectionTitle from '../components/common/SectionTitle';
import { Chip, Server, Cpu, HardDrive, Monitor } from 'react-feather';

const InfrastructurePage = () => {
  const labs = [
    {
      name: 'VLSI Design Lab',
      description: 'State-of-the-art lab with 50 workstations equipped with Cadence, Synopsys, and Mentor Graphics tools',
      image: '/assets/images/infrastructure/lab1.jpg',
      features: ['Cadence Virtuoso', 'Synopsys Design Compiler', 'Mentor Calibre']
    },
    {
      name: 'FPGA Prototyping Lab',
      description: 'Dedicated space for FPGA-based prototyping with Xilinx and Intel development boards',
      image: '/assets/images/infrastructure/lab2.jpg',
      features: ['Xilinx Vivado', 'Intel Quartus', 'Various FPGA boards']
    },
    // Add more labs...
  ];

  const equipment = [
    { name: 'High-Performance Servers', icon: Server, count: 12 },
    { name: 'Workstations', icon: Cpu, count: 50 },
    { name: 'Storage Solutions', icon: HardDrive, count: '200TB' },
    { name: 'High-Resolution Displays', icon: Monitor, count: 30 },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-900 to-primary-700 text-white py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">World-Class Infrastructure</h1>
            <p className="text-xl opacity-90">
              Our cutting-edge facilities provide the perfect environment for VLSI design and research
            </p>
          </motion.div>
        </div>
      </section>

      {/* Labs Section */}
      <section className="py-20">
        <div className="section-container">
          <SectionTitle
            title="Our Labs"
            subtitle="Facilities"
            description="Specialized laboratories equipped with industry-standard tools"
            align="center"
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {labs.map((lab, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-dark-100"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={lab.image} 
                    alt={lab.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark-900 mb-2">{lab.name}</h3>
                  <p className="text-dark-600 mb-4">{lab.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {lab.features.map((feature, i) => (
                      <span 
                        key={i}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                      >
                        <Chip className="mr-1" size={12} />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-20 bg-dark-50">
        <div className="section-container">
          <SectionTitle
            title="Our Resources"
            subtitle="Equipment"
            description="High-performance computing infrastructure for VLSI design"
            align="center"
          />

          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {equipment.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: { y: 0, opacity: 1 }
                  }}
                  className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-primary-100 text-primary-600">
                      <Icon size={24} />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-dark-900 mb-1">{item.name}</h3>
                  <p className="text-2xl font-bold text-primary-600">{item.count}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-dark-900 mb-4">Take a Virtual Tour</h2>
            <p className="text-dark-600 mb-8">
              Explore our facilities from anywhere in the world with our 360° virtual tour
            </p>
            <button className="btn-primary px-8 py-3 text-lg">
              Start Virtual Tour
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default InfrastructurePage;