import React from 'react'
import { Rnd } from 'react-rnd'

const Window = ({ children, title = "Window" }) => {
  return (
    <Rnd
      default={{ x: 100, y: 100, width: 600, height: 400 }}
      bounds="window"
      // Added 'max-h-full' to prevent the window from being taller than the screen
      className="z-20 flex flex-col bg-[#1e1e1e]/90 backdrop-blur-xl shadow-2xl rounded-lg overflow-hidden border border-white/10 max-h-[90vh]"
    >
      {/* 1. Header: shrink-0 keeps it from squishing */}
      <div className="h-9 bg-white/5 flex items-center justify-between px-3 shrink-0 cursor-grab active:cursor-grabbing">
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-[#ff5f56] rounded-full" />
          <div className="w-3 h-3 bg-[#ffbd2e] rounded-full" />
          <div className="w-3 h-3 bg-[#27c93f] rounded-full" />
        </div>
        <span className="text-white/50 text-xs font-medium select-none">{title}</span>
        <div className="w-12" />
      </div>

      {/* 2. Body: flex-grow fills space, overflow-hidden keeps the Window rounded */}
      <div className="flex-grow overflow-hidden">
        {children}
      </div>
    </Rnd>
  )
}

export default Window