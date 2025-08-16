import { motion } from 'framer-motion';
import SectionTitle from './common/SectionTitle';
import { Briefcase, GraduationCap, Users, Clock } from 'react-feather';

const About = () => {
  const stats = [
    { value: '15+', label: 'Years Experience', icon: Briefcase },
    { value: '500+', label: 'Students Trained', icon: GraduationCap },
    { value: '50+', label: 'Industry Experts', icon: Users },
    { value: '2000+', label: 'Training Hours', icon: Clock },
  ];

  const timeline = [
    {
      year: '2010',
      title: 'Program Foundation',
      description: 'Established with focus on VLSI design fundamentals'
    },
    {
      year: '2015',
      title: 'Industry Partnerships',
      description: 'Collaboration with leading semiconductor companies'
    },
    {
      year: '2020',
      title: 'Advanced Curriculum',
      description: 'Added cutting-edge topics like AI/ML for chip design'
    },
    {
      year: '2023',
      title: 'Global Recognition',
      description: 'Ranked among top VLSI training programs worldwide'
    }
  ];

  return (
    <section id="about" className="bg-white py-20">
      <div className="section-container">
        <SectionTitle
          title="About VLSI & PEP"
          subtitle="Our Journey"
          description="Combining decades of industry experience with academic excellence to shape the future of semiconductor design."
          align="center"
        />

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 my-16"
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
                className="bg-dark-50 rounded-xl p-6 text-center"
              >
                <div className="flex justify-center mb-3">
                  <Icon className="text-primary-600" size={24} />
                </div>
                <h3 className="text-3xl font-bold text-dark-900 mb-1">{stat.value}</h3>
                <p className="text-dark-600">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto mt-20">
          {/* Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500"></div>

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative mb-12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}
              style={{
                marginLeft: index % 2 === 0 ? 0 : '50%',
                marginRight: index % 2 === 0 ? '50%' : 0
              }}
            >
              <div className={`absolute top-0 ${index % 2 === 0 ? '-right-2' : '-left-2'} w-4 h-4 rounded-full bg-primary-600 border-4 border-white shadow-md`}></div>
              <div className={`p-6 rounded-xl shadow-sm ${index % 2 === 0 ? 'bg-primary-50' : 'bg-dark-50'}`}>
                <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold rounded-full bg-primary-100 text-primary-800">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-dark-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;