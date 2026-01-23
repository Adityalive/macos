import React from 'react'
import Dock from './components/Dock'
import Navbar from './components/Navbar'
import Window from './components/Window'

const App = () => {
  return (
    <main 
      className='relative w-screen h-screen overflow-hidden bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: "url('/Wallpaper.jpg')" }}
    >
      <Navbar />
      <section className="relative z-10 w-full h-full">
        <Window />
      </section>

      {/* The Dock floats at the bottom */}
      <Dock />
    </main>
  )
}

export default App