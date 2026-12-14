import About from './components/About'
import Achievements from './components/Achievements'
import Chatbot from './components/Chatbot'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import HowIWork from './components/HowIWork'
import Journey from './components/Journey'
import LeetCode from './components/LeetCode'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Numbers from './components/Numbers'
import Projects from './components/Projects'
import ResumeCV from './components/ResumeCV'
import Skills from './components/Skills'
import Story from './components/Story'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Numbers />
        <Story />
        <Achievements />
        <Projects />
        <HowIWork />
        <Skills />
        <LeetCode />
        <Journey />
        <ResumeCV />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
