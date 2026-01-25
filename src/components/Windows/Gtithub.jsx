import React from 'react'
import githubData from "../../assets/github.json"
import Window from './Window'

const GitCard = ({ data }) => {
  return (
    <div className="group relative bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 rounded-2xl overflow-hidden transition-all duration-500 ease-out flex flex-col h-full shadow-lg hover:shadow-2xl hover:-translate-y-1">
      
      {/* 1. Improved Image Section with Overlay */}
      <div className="relative h-36 overflow-hidden bg-black/40">
        <img 
          src={data.image || "/placeholder-project.png"} 
          alt={data.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* Subtle gradient overlay for better text contrast below */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] to-transparent opacity-60" />
      </div>

      {/* 2. Content with Better Spacing */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-white font-bold text-lg tracking-tight group-hover:text-blue-400 transition-colors">
            {data.title}
          </h3>
          {/* GitHub Icon or External Link Icon could go here */}
        </div>

        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4 flex-grow">
          {data.description}
        </p>

        {/* 3. Modern Pill Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {data.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-2.5 py-1 bg-white/5 border border-white/5 text-gray-300 text-[10px] font-semibold rounded-full backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 4. Action Buttons with Depth */}
        <div className="flex gap-3 mt-auto">
          <a 
            href={data.repoLink} 
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-xl transition-all border border-white/10 active:scale-95"
          >
            Source Code
          </a>
          {data.demoLink && (
            <a 
              href={data.demoLink} 
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              Live View
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

const Github = () => {
  return (
    <Window title="Developer Portfolio">
      <div className="absolute inset-0 overflow-y-auto p-8 custom-scrollbar bg-gradient-to-b from-transparent to-black/20">
        {/* 5. Heading Section inside the window */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white m-1">Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 pb-12">
          {githubData.map((project) => (
            <GitCard key={project.id} data={project} />
          ))}
        </div>
      </div>
    </Window>
  )
}

export default Github