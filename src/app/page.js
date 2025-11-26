"use client"; // add this at top

// src/app/page.js
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import HowItWorks from '../components/HowItWorks/HowItWorks'
import Services from '../components/Services/Services'
import Faq from '../components/Faq/Faq'
import Contact from '../components/Contact/Contact'
import Footer from '../components/Footer/Footer'
import FirstMap from '@/components/FirstMap/FirstMap';
import MapSection from '@/components/MapSection/MapSection';
import OurExperience from '@/components/OurExperience/OurExperience';
import OurCustomers from '@/components/OurCustomers/OurCustomers';
import InstaplumbersBlog from '@/components/InstaPlumbersBlog/InstaPlumbersBlog';

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
       
        <HowItWorks />
        <Services />
        <FirstMap/>
        <MapSection/>
        <OurExperience/>
        <OurCustomers/>
        <Faq />
        <InstaplumbersBlog/>
        <Contact />
      </main>
    
    </>
  )
}
