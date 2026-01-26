import React from 'react'
import Window from './Window'
import Terminal from 'react-console-emulator'

const Cli = ({ windowName, setWindowsState}) => {
  const commands = {
    about: {
      description: 'Who is Aditya?',
      fn: () => "I'm Aditya Kumar, a CSE student and MERN stack developer. I build AI tools and web apps."
    },
    skills: {
      description: 'Tech stack',
      fn: () => "Frontend: React, Tailwind | Backend: Node, Express, MongoDB | CS: DSA, Networking"
    },
    ls: {
      description: 'List files',
      fn: () => 'projects.json  experience.md  about_me.txt  secret_key.env'
    }
    // ... add your other commands here
  }

  const welcomeMessage = `AdityaOS(v1.0.4) - ttys001\nType 'help' to see available commands.`

  return (
    <Window title="zsh — aditya@portfolio"  windowName={windowName} // Lowercase to match App.js state keys
      setWindowsState={setWindowsState}>
      {/* 1. We use 'bg-zinc-950/90' for that deep, professional dark look.
        2. 'backdrop-blur-xl' makes it feel like a real macOS window.
      */}
      <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-xl flex flex-col font-mono">
        <Terminal
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel={'aditya:~$'}
          autoFocus={true}
          
          // These props override the library's default inline styles
          style={{
            background: 'transparent',
            height: '100%',
            width: '100%',
            padding: '1.5rem',
            boxShadow: 'none',
          }}
          // Text color styling
          contentStyle={{ color: '#d4d4d8' }} // zinc-300
          promptLabelStyle={{ color: '#4ade80' }} // green-400
          inputStyle={{ color: '#f4f4f5', outline: 'none' }} // zinc-100
          messageStyle={{ color: '#a1a1aa' }} // zinc-400
        />
      </div>
    </Window>
  )
}

export default Cli