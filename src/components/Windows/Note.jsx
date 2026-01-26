import React, { useEffect, useState } from 'react'
import Window from './Window'

const Profile = ({ windowName, setWindowsState }) => {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    fetch('/note.txt')
      .then((res) => res.json())
      .then((data) => setProfile(data))
  }, [])

  if (!profile) {
    return (
      <Window 
        title="Profile" 
        windowName={windowName}
        setWindowsState={setWindowsState}
      >
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#0a0a0b] via-[#0e0e10] to-[#0a0a0b]">
          <div className="rounded-xl border border-white/10 bg-white/5 px-6 py-4 font-sans text-xs uppercase tracking-[0.2em] text-zinc-400 shadow-lg backdrop-blur-sm">
            <span className="inline-block animate-pulse">Loading profile…</span>
          </div>
        </div>
      </Window>
    )
  }

  return (
    <Window 
      title="Profile" 
      windowName={windowName}
      setWindowsState={setWindowsState}
    >
      <div className="absolute inset-0 overflow-y-auto bg-gradient-to-b from-[#0a0a0b] via-[#0e0e10] to-[#0a0a0b] text-zinc-200 selection:bg-zinc-700/60 custom-scrollbar">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 py-12 sm:py-20">
          
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-zinc-50 mb-2">{profile.name}</h1>
            <p className="text-xl text-sky-400 mb-3">{profile.title}</p>
            <p className="text-sm text-zinc-400 mb-4">📍 {profile.location}</p>
            <p className="text-base text-zinc-300 leading-relaxed max-w-2xl">{profile.summary}</p>
          </div>

          {/* Tech Stack */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-50 mb-6 flex items-center gap-2">
              <span className="text-sky-400">⚡</span> Tech Stack
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.stack.map((group, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm hover:border-white/20 transition-colors"
                >
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                    {group.group}
                  </h3>
                  <div className="space-y-3">
                    {Array.isArray(group.items[0]) || typeof group.items[0] === 'object'
                      ? group.items.map((skill, i) => (
                          <div key={i}>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-zinc-200 text-sm">{skill.name}</span>
                              {skill.level && (
                                <span className="text-xs text-zinc-500">{skill.level}%</span>
                              )}
                              {skill.note && (
                                <span className="text-xs text-sky-400 italic">{skill.note}</span>
                              )}
                            </div>
                            {skill.level && (
                              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full transition-all duration-500"
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                            )}
                          </div>
                        ))
                      : group.items.map((tool, i) => (
                          <span
                            key={i}
                            className="inline-block bg-white/10 text-zinc-200 text-xs px-3 py-1.5 rounded-lg mr-2 mb-2"
                          >
                            {tool}
                          </span>
                        ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-50 mb-6 flex items-center gap-2">
              <span className="text-emerald-400">💼</span> Experience
            </h2>
            {profile.experience.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-zinc-100">{exp.role}</h3>
                  <span className="text-sm text-zinc-400">{exp.period}</span>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-zinc-400 font-medium mb-2">Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.focus.map((item, i) => (
                      <span
                        key={i}
                        className="text-xs bg-sky-500/10 text-sky-300 px-3 py-1 rounded-full border border-sky-500/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed">{exp.outcome}</p>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-50 mb-6 flex items-center gap-2">
              <span className="text-violet-400">🚀</span> Projects
            </h2>
            <div className="space-y-4">
              {profile.projects.map((project, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm hover:border-white/20 transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-zinc-100">{project.name}</h3>
                    <span className="text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20">
                      {project.status}
                    </span>
                  </div>
                  <ul className="mb-4 space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                        <span className="text-sky-400 mt-1">→</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-white/10 text-zinc-300 px-3 py-1 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Progress */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-50 mb-6 flex items-center gap-2">
              <span className="text-orange-400">📈</span> Current Progress
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {profile.progress.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm"
                >
                  <h3 className="text-sm font-semibold text-sky-400 uppercase tracking-wider mb-3">
                    {item.area}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-2xl font-semibold text-zinc-50 mb-6 flex items-center gap-2">
              <span className="text-yellow-400">🎓</span> Education
            </h2>
            {profile.education.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-zinc-100 mb-1">{edu.program}</h3>
                <p className="text-sm text-zinc-400">{edu.field}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </Window>
  )
}

export default Profile
