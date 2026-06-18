import Navbar from '@/components/Navbar'
import NameHeader from '@/components/NameHeader'
import About from '@/components/About'
import Work from '@/components/Work'
import Experience from '@/components/Experience'
import Stack from '@/components/Stack'
import Research from '@/components/Research'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <NameHeader />
        <About />
        <Work />
        <Experience />
        <Stack />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
