import Features from "./components/Features"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Testimonials from "./components/Testimonials"

const App = () => {
  return (
    <div className='relative w-screen h-dvh overflow-x-hidden bg-Navy-850'>
      <Header />
      <main>
        <Hero />
        <Features />
        <Testimonials />
      </main>
    </div>
  )
}

export default App