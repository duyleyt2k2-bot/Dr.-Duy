// App = khung tổng, ghép các phần (component) lại theo thứ tự từ trên xuống
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Journey from './components/Journey.jsx'
import Certificates from './components/Certificates.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Journey />
        <Certificates />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
