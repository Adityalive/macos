import React, { useState } from 'react';
import Dock from './components/Dock';
import Navbar from './components/Navbar';
import Window from './components/Windows/Window';
import Github from './components/Windows/Github';
import Profile from './components/Windows/Note';
import Pdf from "./components/Windows/Pdf"
import Spotify from './components/Windows/Spotify';
import Cli from './components/Windows/Cli';

const App = () => {
  const [windowsState, setWindowsState] = useState({
    github: false,
    profile: false,
    pdf: false,
    spotify: false,
    cli: false,
  });

  return (
    <main
      className="relative w-screen h-screen overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/Wallpaper.jpg')" }}
    >
      <Navbar />
      <section className="relative z-10 w-full h-full">
        {windowsState.cli && (
          <Cli windowName="cli" setWindowsState={setWindowsState} />
        )}
        {windowsState.spotify && (
          <Spotify windowName="spotify" setWindowsState={setWindowsState} />
        )}
        {windowsState.github && (
          <Github windowName="github" setWindowsState={setWindowsState} />
        )}
        {windowsState.profile && (
          <Profile windowName="profile" setWindowsState={setWindowsState} />
        )}
        {windowsState.pdf && (
          <Pdf windowName="pdf" setWindowsState={setWindowsState} />
        )}
      </section>

      {/* The Dock floats at the bottom */}
      <Dock windowsState={windowsState} setWindowsState={setWindowsState} />
    </main>
  );
};

export default App;
