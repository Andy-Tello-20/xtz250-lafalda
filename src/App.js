import "./styles/global.css"
import Hero from "./components/Hero"
import QuickStats from "./components/QuickStats"
import Description from "./components/Description"
import Gallery from "./components/Gallery"
import SpecSheet from "./components/SpecSheet"
import Features from "./components/Features"
import Video from "./components/Video"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import CTA from "./components/CTA"

export default function App() {
  return (
    <div className="container">
      <Hero />
      <main>
        <QuickStats />
        <Description />
        <Gallery />
        <SpecSheet />
        <Features />
        <Video />
        <Contact />
      </main>
      <Footer />
      <CTA />
    </div>
  )
}
