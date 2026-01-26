import React from 'react';
import Window from './Window';

const Spotify = ({ windowName, setWindowsState }) => {
  return (
    <Window title="Spotify — Now Playing"  windowName={windowName} // Lowercase to match App.js state keys
      setWindowsState={setWindowsState}>
      <div className="absolute inset-0 bg-[#000000] flex items-center justify-center p-6 overflow-hidden">
        
        {/* Subtle glow effect in the background */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#1DB954]/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative w-full max-w-[400px] z-10">
          {/* Header detail */}
          <div className="flex items-center gap-2 mb-4 opacity-80">
            <div className="w-5 h-5 bg-[#1DB954] rounded-full flex items-center justify-center">
               <div className="w-2 h-2 bg-black rounded-full" />
            </div>
            <span className="text-[10px] text-white font-bold uppercase tracking-[0.2em]">Spotify Premium</span>
          </div>

          <iframe
        data-testid="embed-iframe"
        style={{ borderRadius: '12px' }}
        src="https://open.spotify.com/embed/playlist/7IeeodNGXHntna6eRh1vE6?utm_source=generator"
        width="100%"
        height="352"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        loading="lazy"
      ></iframe>

          
          <p className="text-center text-[10px] text-zinc-500 mt-6 tracking-wide">
            Control playback directly from the widget
          </p>
        </div>
      </div>
    </Window>
  );
};

export default Spotify;