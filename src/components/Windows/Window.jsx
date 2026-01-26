import React from 'react';
import { Rnd } from 'react-rnd';

const Window = ({ children, title = "Window", windowName, setWindowsState }) => {
  return (
    <Rnd
      default={{ x: 100, y: 100, width: 600, height: 400 }}
      bounds="window"
      dragHandleClassName="window-drag-handle"
      className="z-20 flex flex-col bg-[#1e1e1e]/90 backdrop-blur-xl shadow-2xl rounded-lg overflow-hidden border border-white/10"
    >
      {/* Header / Title Bar */}
      <div className="window-drag-handle h-10 bg-white/5 flex items-center justify-between px-4 shrink-0 cursor-grab active:cursor-grabbing">
        <div className="flex gap-2 min-w-[50px] z-30">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setWindowsState(state => ({ ...state, [windowName]: false }));
            }}
            className="w-3 h-3 bg-[#ff5f56] rounded-full border border-black/10 shadow-inner hover:brightness-110 transition-all hover:cursor-pointer"
            aria-label="Close"
          />
          <div className="w-3 h-3 bg-[#ffbd2e] rounded-full border border-black/10 shadow-inner" />
          <div className="w-3 h-3 bg-[#27c93f] rounded-full border border-black/10 shadow-inner" />
        </div>
        
        <span className="text-white/50 text-xs font-medium select-none truncate">
          {title}
        </span>
        
        <div className="min-w-[50px]" />
      </div>

      {/* Body */}
      <div className="flex-grow relative w-full h-full overflow-hidden bg-transparent">
        {children}
      </div>
    </Rnd>
  );
};

export default Window;
