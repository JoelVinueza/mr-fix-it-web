import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Metrics from './components/Metrics.jsx'
import About from './components/About.jsx'
import MissionVision from './components/MissionVision.jsx'
import Values from './components/Values.jsx'
import Strategies from './components/Strategies.jsx'
import Organization from './components/Organization.jsx'
import HumanResources from './components/HumanResources.jsx'
import Induction from './components/Induction.jsx'
import Manuals from './components/Manuals.jsx'
import FishCulture from './components/FishCulture.jsx'
import Intelligences from './components/Intelligences.jsx'
import Evaluation270 from './components/Evaluation270.jsx'
import Footer from './components/Footer.jsx'
import RevealObserver from './components/RevealObserver.jsx'
import SpecificInduction from './components/SpecificInduction.jsx'
import FormationPlan from './components/FormationPlan.jsx'
import UniformDelivery from './components/UniformDelivery.jsx'
import WellnessPlan from './components/WellnessPlan.jsx'


function App() {
  return (
    <div className="site">
      <RevealObserver />
      <a className="skip-link" href="#contenido">
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido">
        
        {/*
        <Hero />
        <Metrics />
        <About />
        <Strategies />
        <HumanResources />
        <Intelligences />
        */}
        <MissionVision />
        <Values />
        <FishCulture />
        <Organization />
        <Induction />
        <SpecificInduction />
        <Manuals />
        <UniformDelivery />
        <WellnessPlan />
        <Evaluation270 />
        <FormationPlan />
        
      </main>
      <Footer />
    </div>
  )
}

export default App