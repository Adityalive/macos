import React from 'react'
import Window from './Window'

const Pdf = ({ windowName, setWindowsState }) => {
  return (
    <Window title="Resume.pdf"  windowName={windowName} // Lowercase to match App.js state keys
      setWindowsState={setWindowsState}>
      <div className="absolute inset-0 bg-[#323639] flex flex-col overflow-hidden">
        
        {/* Optional: Minimalist Top Bar / PDF Controls Mockup */}
        <div className="h-10 bg-[#2b2b2b] border-b border-white/5 flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
             <span className="text-xs text-gray-400 font-medium">1 / 1</span>
             <div className="h-4 w-[1px] bg-white/10" />
             <div className="flex gap-2">
                <button className="w-6 h-6 flex items-center justify-center hover:bg-white/10 rounded text-gray-400 transition-colors">－</button>
                <button className="w-6 h-6 flex items-center justify-center hover:bg-white/10 rounded text-gray-400 transition-colors">＋</button>
             </div>
          </div>
          <a 
            href="/file.pdf" 
            download 
            className="text-[10px] px-2 py-1 bg-white/5 hover:bg-white/10 text-gray-300 rounded border border-white/10 transition-all uppercase tracking-wider"
          >
            Download
          </a>
        </div>

        {/* The PDF Content Area */}
        <div className="flex-grow w-full h-full relative">
          <object
            data="/file.pdf"
            type="application/pdf"
            className="w-full h-full"
          >
            {/* Fallback for browsers that don't support embedded PDFs */}
            <div className="flex flex-col items-center justify-center h-full text-white/50 p-10 text-center">
               <p className="mb-4">This browser does not support inline PDFs.</p>
               <a href="/file.pdf" className="text-blue-400 underline">Download PDF to view</a>
            </div>
          </object>
        </div>

      </div>
    </Window>
  )
}

export default Pdf