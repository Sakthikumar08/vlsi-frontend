import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './common/SectionTitle';
import Card from './common/Card';
import { Calendar, MapPin, Clock } from 'react-feather';

const Events = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const eventCategories = [
    { id: 'all', name: 'All Events' },
    { id: 'workshop', name: 'Workshops' },
    { id: 'seminar', name: 'Seminars' },
    { id: 'competition', name: 'Competitions' },
    { id: 'webinar', name: 'Webinars' },
  ];

  const events = [
    {
      id: 1,
      title: 'Advanced Physical Design Workshop',
      description: 'Hands-on training on latest physical design methodologies and tools used in industry.',
      date: '2023-11-15',
      time: '10:00 AM - 4:00 PM',
      location: 'Main Campus, Lab 205',
      category: 'workshop',
      image: '/assets/images/events/workshop.jpg'
    },
    {
      id: 2,
      title: 'Semiconductor Industry Trends Seminar',
      description: 'Keynote by industry leaders on emerging trends in semiconductor technologies.',
      date: '2023-11-22',
      time: '2:00 PM - 5:00 PM',
      location: 'Virtual',
      category: 'seminar',
      image: '/assets/images/events/seminar.jpg'
    },
    // Add more events...
  ];

  const filteredEvents = activeFilter === 'all' 
    ? events 
    : events.filter(event => event.category === activeFilter);

  return (
    <section id="events" className="bg-dark-50 py-20">
      <div className="section-container">
        <SectionTitle
          title="Upcoming Events"
          subtitle="Get Involved"
          description="Join our workshops, seminars and competitions to enhance your VLSI skills."
          align="center"
        />

        {/* Filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {eventCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === category.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-dark-600 hover:bg-dark-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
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
            {filteredEvents.map(event => (
              <motion.div
                key={event.id}
                variants={{
                  hidden: { y: 20, opacity: 0 },
                  visible: { y: 0, opacity: 1 }
                }}
              >
                <Card
                  title={event.title}
                  description={event.description}
                  image={event.image}
                  variant="elevated"
                  link={`/events/${event.id}`}
                >
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-sm text-dark-500">
                      <Calendar className="mr-2" size={14} />
                      {new Date(event.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center text-sm text-dark-500">
                      <Clock className="mr-2" size={14} />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-dark-500">
                      <MapPin className="mr-2" size={14} />
                      {event.location}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <p className="text-dark-500">No events found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;