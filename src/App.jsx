import useSmoothScroll from './hooks/useSmoothScroll'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Contrast from './sections/Contrast'
import Calls from './sections/Calls'
import Reasons from './sections/Reasons'
import LiveTranscribe from './sections/LiveTranscribe'
import Articles from './sections/Articles'
import Waitlist from './sections/Waitlist'
import Faq from './sections/Faq'
import Footer from './sections/Footer'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Contrast />
        <Calls />
        <Reasons />
        <LiveTranscribe />
        <Articles />
        <Waitlist />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
