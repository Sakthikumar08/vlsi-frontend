import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Events from '../components/sections/Events';
import Achievements from '../components/sections/Achievements';
import Infrastructure from '../components/sections/Infrastructure';
import CourseContent from '../components/sections/CourseContent';
import Mentors from '../components/sections/Mentors';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <div className="pt-20">
      <Hero />
      <About />
      <Events />
      <Achievements />
      <Infrastructure />
      <CourseContent />
      <Mentors />
      <Contact />
    </div>
  );
};

export default Home;