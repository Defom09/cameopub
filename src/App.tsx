import { useState } from 'react'
import { useLenis } from './hooks/useLenis'
import PageLoader from './components/PageLoader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import WhyCameoPub from './components/WhyCameoPub'
import Statistics from './components/Statistics'
import Timeline from './components/Timeline'
import Services from './components/Services'
import CoverageMap from './components/CoverageMap'
import Portfolio from './components/Portfolio'
import CampaignVideos from './components/CampaignVideos'
import ClientsCarousel from './components/ClientsCarousel'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingBooking from './components/FloatingBooking'

function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis()

  return (
    <>
      {!loaded && <PageLoader onComplete={() => setLoaded(true)} />}
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <WhyCameoPub />
        <Statistics />
        <Timeline />
        <Services />
        <CoverageMap />
        <Portfolio />
        <CampaignVideos />
        <ClientsCarousel />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingBooking />
    </>
  )
}

export default App
