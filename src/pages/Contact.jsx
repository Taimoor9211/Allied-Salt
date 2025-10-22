import React from 'react';
import ContactDetails from "../components/Contact/ContactDetails";
import ContactHeroSection from "../components/Contact/ContactHeroSection";
import MapSection from "../components/Contact/MapSection";
import WeeklyRouteSchedule from "../components/Contact/WeeklyRouteSchedule";

const Contact = () => {
  return (
    <div>
      <ContactHeroSection/>
      <ContactDetails/>
      <WeeklyRouteSchedule/>
      <MapSection/>
    </div>
  );
};

export default Contact;