import AboutHeroSection from '../components/About/AboutHeroSection';
import OurJourney from '../components/About/OurJourney';
import OwnerDetails from '../components/About/OwnerDetails';
import ReadytoExperienceQuality from '../components/About/ReadytoExperienceQuality';

const About = () => {
  return (
    <div className="overflow-hidden">
      <AboutHeroSection/>
      <OwnerDetails/>
      <OurJourney/>
      <ReadytoExperienceQuality/>
    </div>
  );
};

export default About;