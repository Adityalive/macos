import React from 'react';
import githubData from "../../assets/github.json";
import Window from './Window';

const GitCard = ({ data }) => (
  <div className="group relative bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 flex flex-col h-full shadow-lg">
    <div className="relative h-36 bg-black/40 overflow-hidden">
      <img 
        src={data.image || "/placeholder.png"} 
        alt={data.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] to-transparent opacity-60" />
    </div>
    <div className="p-5 flex flex-col flex-grow text-left">
      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">
        {data.title}
      </h3>
      <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-grow">
        {data.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {data.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/5 text-zinc-400 text-[10px] rounded-full font-semibold">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-3 mt-auto">
        <a href={data.repoLink} className="flex-1 py-2 bg-white/5 text-white text-xs text-center rounded-xl border border-white/10">Code</a>
        {data.demoLink && (
          <a href={data.demoLink} className="flex-1 py-2 bg-blue-600 text-white text-xs text-center rounded-xl shadow-lg">Demo</a>
        )}
      </div>
    </div>
  </div>
);

const Github = ({ windowName, setWindowsState }) => {
  return (
    <Window 
      title="Developer Portfolio" 
      windowName={windowName} // Lowercase to match App.js state keys
      setWindowsState={setWindowsState}
    >
      <div className="absolute inset-0 h-full w-full overflow-y-auto p-8 custom-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          {githubData.map((project) => (
            <GitCard key={project.id} data={project} />
          ))}
        </div>
      </div>
    </Window>
  );
};

export default Github;