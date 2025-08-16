import { useState } from 'react';
//import { motion } from 'framer-motion';
import SectionTitle from './common/SectionTitle';
import { Server, Cpu, HardDrive, Monitor, ZoomIn } from 'react-feather';

const Infrastructure = () => {
  const [selectedLab, setSelectedLab] = useState(null);

  const labs = [
    {
      id: 1,
      name: 'VLSI Design Lab',
      description: 'Equipped with Cadence, Synopsys, and Mentor Graphics tools for full-chip design',
      image: '/assets/images/infrastructure/lab1.jpg',
      equipment: [
        '50 High-end Workstations',
        'Cadence Virtuoso Suite',
        'Synopsys Design Compiler',
        'Mentor Calibre'
      ]
    },
    {
      id: 2,
      name: 'FPGA Prototyping Lab',
      description: 'Xilinx and Intel FPGA boards for hardware emulation and prototyping',
      image: '/assets/images/infrastructure/lab2.jpg',
      equipment: [
        'Xilinx Virtex Ultrascale+',
        'Intel Stratix 10',
        'Vivado & Quartus Prime',
        'High-speed Logic Analyzers'
      ]
    },
    // Add more labs...
  ];

  const stats = [
    { value: '50+', label: 'Workstations', icon: Cpu },
    { value: '200TB', label: 'Storage', icon: HardDrive },
    { value: '12', label: 'Servers', icon: Server },
    { value: '30', label: 'Displays', icon: Monitor },
  ];

  return (
    <section id="infrastructure" className="py-20 bg-dark-50">
      <div className="section-container">
        <SectionTitle
          title="Our Infrastructure"
          subtitle="State-of-the-Art Facilities"
          description="Cutting-edge labs equipped with industry-standard tools for VLSI design and research"
          align="center"
        />

        {/* Lab Showcase */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {labs.map((lab) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-dark-200"
            >
              <div className="relative h-64 overflow-hidden group">
                <img
                  src={lab.image}
                  alt={lab.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  onClick={() => setSelectedLab(lab)}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="text-white" size={32} />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark-900 mb-2">{lab.name}</h3>
                <p className="text-dark-600 mb-4">{lab.description}</p>
                <ul className="space-y-2">
                  {lab.equipment.map((item, i) => (
                    <li key={i} className="flex items-start text-dark-600">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-600 mt-2 mr-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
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
          {stats.map((stat, index) => {
            const Icon = stat.icon;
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
                <h3 className="text-2xl font-bold text-primary-600 mb-1">{stat.value}</h3>
                <p className="text-dark-600">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Lab Modal */}
        {selectedLab && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto"
            >
              <div className="relative h-96">
                <img
                  src={selectedLab.image}
                  alt={selectedLab.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedLab(null)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-dark-900 mb-2">{selectedLab.name}</h3>
                <p className="text-dark-600 mb-6">{selectedLab.description}</p>
                <h4 className="font-semibold text-dark-900 mb-3">Key Equipment:</h4>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {selectedLab.equipment.map((item, i) => (
                    <li key={i} className="flex items-start bg-dark-50 rounded-lg p-3">
                      <Check className="text-primary-600 mr-2 mt-0.5 flex-shrink-0" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Infrastructure;