import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './common/SectionTitle';
import Card from './common/Card';
import { Award, Book, Users, Star } from 'react-feather';

const Achievements = () => {
  const [activeTab, setActiveTab] = useState('awards');

  const tabs = [
    { id: 'awards', name: 'Awards', icon: Award },
    { id: 'publications', name: 'Publications', icon: Book },
    { id: 'placements', name: 'Placements', icon: Users },
    { id: 'rankings', name: 'Rankings', icon: Star },
  ];

  const achievements = {
    awards: [
      {
        id: 1,
        title: 'Best VLSI Training Program 2023',
        description: 'Recognized by Semiconductor Industry Association for excellence in VLSI education',
        year: '2023',
        image: '/assets/images/achievements/award1.jpg'
      },
      // More awards...
    ],
    publications: [
      {
        id: 1,
        title: 'Advanced Low-Power Design Techniques',
        description: 'Published in IEEE Transactions on VLSI Systems',
        year: '2022',
        authors: 'Dr. Smith et al.',
        image: '/assets/images/achievements/publication1.jpg'
      },
      // More publications...
    ],
    // Other categories...
  };

  return (
    <section id="achievements" className="bg-white py-20">
      <div className="section-container">
        <SectionTitle
          title="Our Achievements"
          subtitle="Proud Moments"
          description="Recognitions and accomplishments that showcase our excellence in VLSI education."
          align="center"
        />

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-dark-50 rounded-lg p-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-md flex items-center space-x-2 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white shadow text-primary-600'
                      : 'text-dark-600 hover:text-dark-900'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Achievements Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {achievements[activeTab]?.map(item => (
            <Card
              key={item.id}
              title={item.title}
              description={item.description}
              image={item.image}
              variant="elevated"
              className="h-full"
            >
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  {item.year}
                </span>
                {item.authors && (
                  <span className="text-xs text-dark-500">
                    {item.authors}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
            View All Achievements
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;