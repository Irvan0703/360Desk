import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from './components/Features'
import YouTubeCardSlider from './components/Testimonial'
import Services from './components/Services'
import Campaign from "./components/Campaign";
import Footer from './components/Footer'
import CampaignNationwide from "./components/CampaignNation";
import CampaignToolkit from "./components/CampaignToolKit";
import CampaignExperience from "./components/CampaignExperience";
import CampaignButlerSection from "./components/CampaignButler";

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <CampaignButlerSection/>
      <YouTubeCardSlider />
      <CampaignToolkit/>
      <CampaignExperience/>
      <CampaignNationwide/>
      <Services />
      <Campaign/>
      <Footer />
    </>
  )
}

export default App
