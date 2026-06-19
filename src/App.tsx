import { useEffect, useState } from 'react'
import Splash from './components/Splash'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedCollection from './components/FeaturedCollection'
import PromoCarousel from './components/PromoCarousel'
import WhyChoose from './components/WhyChoose'
import Testimonials from './components/Testimonials'
import InstagramGallery from './components/InstagramGallery'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Splash visible={loading} />
      <Navbar />
      <main>
        <Hero />
        <FeaturedCollection />
        <PromoCarousel />
        <WhyChoose />
        <Testimonials />
        <InstagramGallery />
      </main>
      <Footer />
    </>
  )
}
