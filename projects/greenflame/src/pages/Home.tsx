import Header from '../components/Header'
import Hero from '../components/Hero'
import Challenge from '../components/Challenge'
import Solution from '../components/Solution'
import Pillars from '../components/Pillars'
import Platform from '../components/Platform'
import ExpectedValue from '../components/ExpectedValue'
import Leadership from '../components/Leadership'
import Team from '../components/Team'
import Activities from '../components/Activities'
import Gallery from '../components/Gallery'
import Partner from '../components/Partner'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <Challenge />
        <Solution />
        <Pillars />
        <Platform />
        <ExpectedValue />
        <Leadership />
        <Team />
        <Activities />
        <Gallery />
        <Partner />
      </main>
      <Footer />
    </div>
  )
}
