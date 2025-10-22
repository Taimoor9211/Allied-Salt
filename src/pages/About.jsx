import AboutHeroSection from '../components/About/AboutHeroSection';
import OurJourney from '../components/About/OurJourney';
import ReadytoExperienceQuality from '../components/About/ReadytoExperienceQuality';

const About = () => {
  return (
    <div className="overflow-hidden">
      <AboutHeroSection/>
      <OurJourney/>
      <ReadytoExperienceQuality/>
    </div>
  );
};

export default About;