import { useStore } from '../store';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, User, Wrench, Mail, X } from 'lucide-react';

export function UI() {
  const activeSection = useStore((state) => state.activeSection);
  const hasStarted = useStore((state) => state.hasStarted);
  const startGame = useStore((state) => state.startGame);

  if (!hasStarted) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#2d1b4d]/90 to-[#1a1c2c]/90 z-50 text-white font-sans pointer-events-auto">
        <h1 className="text-6xl font-black mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#1dd1a1] text-center">
            AYUSH PANDYA
        </h1>
        <h2 className="text-xl font-bold italic text-cyan-400 mb-8 opacity-80 uppercase tracking-widest text-center max-w-2xl">
          Building Games, AI Systems, and Interactive Worlds.
        </h2>
        
        <div className="flex gap-8 mb-12 opacity-70">
            <div className="flex flex-col items-center">
                <div className="flex gap-1 mb-2">
                    <kbd className="w-10 h-10 flex items-center justify-center bg-white/10 rounded border border-white/20">W</kbd>
                </div>
                <div className="flex gap-1">
                    <kbd className="w-10 h-10 flex items-center justify-center bg-white/10 rounded border border-white/20">A</kbd>
                    <kbd className="w-10 h-10 flex items-center justify-center bg-white/10 rounded border border-white/20">S</kbd>
                    <kbd className="w-10 h-10 flex items-center justify-center bg-white/10 rounded border border-white/20">D</kbd>
                </div>
                <span className="mt-2 text-sm">Drive</span>
            </div>
            
             <div className="flex flex-col items-center justify-center">
                <div className="flex gap-1">
                    <kbd className="w-24 h-10 flex items-center justify-center bg-white/10 rounded border border-white/20">Space</kbd>
                </div>
                <span className="mt-2 text-sm">Brake</span>
            </div>
        </div>

        <button 
            onClick={startGame}
            className="px-8 py-4 bg-[#1dd1a1] hover:bg-[#10ac84] text-[#011627] font-black rounded-xl transition-colors uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(29,209,161,0.4)]"
        >
            Start Engine
        </button>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-10 font-sans text-white select-none">
      {/* HUD: Top Left - Navigation */}
      <div className="absolute top-8 left-8">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-cyan-500 rounded-full border-2 border-white/50 flex items-center justify-center font-black text-xl text-[#011627]">A</div>
          <div>
            <div className="text-xs uppercase tracking-widest text-cyan-400 font-bold">Driver Mode</div>
            <div className="text-2xl font-black italic">THE WORKSHOP</div>
          </div>
        </div>
      </div>

      {/* HUD: Top Right - Stats */}
      <div className="absolute top-8 right-8 flex space-x-6">
        <div className="text-right">
          <div className="text-[10px] text-white/40 uppercase">Experience</div>
          <div className="text-lg font-mono text-white">5,240 <span className="text-cyan-400">XP</span></div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-white/40 uppercase">Sections Found</div>
          <div className="text-lg font-mono text-white">{activeSection ? 1 : 0} / 4</div>
        </div>
      </div>

      {/* HUD: Top Center - Respawn Button */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 pointer-events-auto">
        <button 
          onClick={useStore.getState().triggerRespawn}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 rounded-lg text-xs font-bold text-white uppercase tracking-widest transition-colors shadow-lg"
        >
          Respawn (R)
        </button>
      </div>

      {/* HUD: Bottom Left - Controls Guide */}
      <div className="absolute bottom-8 left-8 pointer-events-auto">
        <div className="flex items-end gap-12">
          {/* Left part: WS */}
          <div className="flex flex-col gap-2">
            <button 
              onPointerDown={() => useStore.getState().setVirtualKey('forward', true)}
              onPointerUp={() => useStore.getState().setVirtualKey('forward', false)}
              onPointerLeave={() => useStore.getState().setVirtualKey('forward', false)}
              className="w-12 h-12 border-2 bg-black/20 border-white/20 rounded flex items-center justify-center text-sm font-bold hover:bg-white/10 active:bg-white/20 transition-colors select-none touch-none"
            >W</button>
            <button 
              onPointerDown={() => useStore.getState().setVirtualKey('backward', true)}
              onPointerUp={() => useStore.getState().setVirtualKey('backward', false)}
              onPointerLeave={() => useStore.getState().setVirtualKey('backward', false)}
              className="w-12 h-12 border-2 bg-black/20 border-white/20 rounded flex items-center justify-center text-sm font-bold hover:bg-white/10 active:bg-white/20 transition-colors select-none touch-none text-cyan-400"
            >S</button>
          </div>

          {/* Right part: AD */}
          <div className="flex gap-2">
            <button 
              onPointerDown={() => useStore.getState().setVirtualKey('left', true)}
              onPointerUp={() => useStore.getState().setVirtualKey('left', false)}
              onPointerLeave={() => useStore.getState().setVirtualKey('left', false)}
              className="w-12 h-12 border-2 bg-black/20 border-white/20 rounded flex items-center justify-center text-sm font-bold hover:bg-white/10 active:bg-white/20 transition-colors select-none touch-none"
            >A</button>
            <button 
              onPointerDown={() => useStore.getState().setVirtualKey('right', true)}
              onPointerUp={() => useStore.getState().setVirtualKey('right', false)}
              onPointerLeave={() => useStore.getState().setVirtualKey('right', false)}
              className="w-12 h-12 border-2 bg-black/20 border-white/20 rounded flex items-center justify-center text-sm font-bold hover:bg-white/10 active:bg-white/20 transition-colors select-none touch-none"
            >D</button>
          </div>

          <div className="flex flex-col justify-center pb-2">
            <div className="text-[10px] text-white/40 uppercase">Movement</div>
            <div className="text-[10px] text-white/60">
              <button
                onPointerDown={() => useStore.getState().setVirtualKey('jump', true)}
                onPointerUp={() => useStore.getState().setVirtualKey('jump', false)}
                onPointerLeave={() => useStore.getState().setVirtualKey('jump', false)}
                className="px-2 py-1 bg-white/5 border border-white/10 rounded hover:text-white hover:bg-white/10 transition-colors cursor-pointer mr-1 pointer-events-auto"
              >[Space] Jump</button>
              <button
                onPointerDown={() => useStore.getState().setVirtualKey('brake', true)}
                onPointerUp={() => useStore.getState().setVirtualKey('brake', false)}
                onPointerLeave={() => useStore.getState().setVirtualKey('brake', false)}
                className="px-2 py-1 bg-white/5 border border-white/10 rounded hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1 pointer-events-auto"
              >[Shift] Brake</button>
            </div>
          </div>
        </div>
      </div>

      {/* HUD: Bottom Right */}
      <SpeedHUD />

      {/* Portfolio Content Panels */}
      <div className="absolute top-0 right-0 bottom-0 pr-32 pt-32 pb-32 flex flex-col justify-center w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {activeSection && (
            <motion.div 
              key={activeSection}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="pointer-events-auto self-end w-full"
            >
               {activeSection === 'about' && <AboutPanel />}
               {activeSection === 'projects' && <ProjectsPanel />}
               {activeSection === 'ai_lab' && <AILabPanel />}
               {activeSection === 'cinema' && <CinemaPanel />}
               {activeSection === 'trophies' && <TrophiesPanel />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!activeSection && (
        <div className="absolute top-32 right-32 flex items-center space-x-3 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 animate-pulse">
            <span className="bg-cyan-500 text-[#011627] px-2 py-0.5 rounded font-black text-xs uppercase">Tip</span>
            <span className="text-xs uppercase tracking-widest font-bold text-cyan-400">Drive into glowing zones to view sections</span>
        </div>
      )}
    </div>
  );
}

function SpeedHUD() {
  const carSpeed = useStore((state) => state.carSpeed);
  const displaySpeed = Math.round(carSpeed * 3);
  return (
    <div className="absolute bottom-8 right-8 flex flex-col items-end pointer-events-none text-white">
        <div className="flex items-baseline space-x-1">
            <span className="text-6xl font-black italic tracking-tighter">{displaySpeed}</span>
            <span className="text-xl font-bold text-cyan-400 uppercase tracking-tighter italic">MPH</span>
        </div>
        <div className="w-48 h-1 bg-white/10 rounded-full mt-2 relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-500 to-green-400 shadow-[0_0_10px_#22d3ee]" style={{ width: `${Math.min(displaySpeed / 60 * 100, 100)}%` }}></div>
        </div>
    </div>
  );
}

function AboutPanel() {
    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl text-white relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
                <span className="px-2 py-1 bg-cyan-500 text-[10px] font-bold rounded uppercase text-[#011627]">Garage Area</span>
                <span className="text-white/40 text-xs font-mono">ID: #0001</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
                <h2 className="text-3xl font-black mb-1 leading-none tracking-tight">AYUSH PANDYA</h2>
            </div>
            <p className="text-white/60 text-sm mb-6 italic">"Passionate Game Developer & AI Builder..."</p>
            <div className="space-y-4 text-white leading-relaxed text-sm relative z-10 mb-6">
                <p>
                    I am Ayush Pandya, an engineer passionate about game development, AI systems, machine learning, and immersive experiences. 
                </p>
                <p>
                    I'm focused on combining creativity, storytelling, automation, and interactive systems. I love building cinematic gameplay experiences and AI-powered applications that push boundaries.
                </p>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-white/5 p-2 rounded">
                    <div className="text-[10px] text-white/40 uppercase font-bold">Role 1</div>
                    <div className="text-xs font-mono text-cyan-400">Game Dev</div>
                </div>
                <div className="bg-white/5 p-2 rounded">
                    <div className="text-[10px] text-white/40 uppercase font-bold">Role 2</div>
                    <div className="text-xs font-mono text-cyan-400">AI Engineer</div>
                </div>
                <div className="bg-white/5 p-2 rounded">
                    <div className="text-[10px] text-white/40 uppercase font-bold">Role 3</div>
                    <div className="text-xs font-mono text-cyan-400">Tech Lead</div>
                </div>
            </div>
        </div>
    )
}

function ProjectsPanel() {
    const projects = [
        { title: "3D Rubik's Cube", genre: "Puzzle Sim", engine: "Python", desc: "Colorful 3D simulation with logic-based rotations." },
        { title: "AI Personal OS", genre: "AI Assistant", engine: "Local LLM", desc: "Automates tasks, reads screen, helps coding." },
        { title: "Exam System", genre: "Education", engine: "Web/DB", desc: "Smart app for exams and automated reports." },
        { title: "Cartoon Generator", genre: "Tool", engine: "AI/Scripting", desc: "AI-assisted cartoon storytelling system." },
        { title: "Java CRUD App", genre: "Software", engine: "Java/MySQL", desc: "Desktop software using Java Swing." },
    ];

    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl text-white relative overflow-hidden">
             <div className="flex justify-between items-start mb-6">
                <span className="px-2 py-1 bg-[#ff6b6b] text-[10px] font-bold rounded uppercase text-[#011627]">Arcade Zone</span>
                <span className="text-white/40 text-xs font-mono">ID: #0002</span>
            </div>
             <div className="flex items-center gap-4 mb-6 relative z-10">
                <h2 className="text-3xl font-black mb-1 leading-none tracking-tight">GAME & APP PROJECTS</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 relative z-10 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                {projects.map((p, i) => (
                    <div key={i} className="group relative rounded border border-white/20 hover:border-[#ff6b6b] transition-colors cursor-pointer outline-none focus:ring-2 focus:ring-[#ff6b6b] overflow-hidden shadow-lg p-4 bg-black/40">
                        <h3 className="font-bold text-sm tracking-widest uppercase text-white mb-2">{p.title}</h3>
                        <p className="text-xs text-white/70 mb-4 h-12 leading-relaxed">{p.desc}</p>
                        <div className="flex justify-between items-center text-[10px]">
                            <span className="text-[#ff6b6b] font-bold uppercase">{p.genre}</span>
                            <span className="font-mono text-white/50">{p.engine}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function AILabPanel() {
     return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl text-white relative overflow-hidden">
             <div className="flex justify-between items-start mb-6">
                <span className="px-2 py-1 bg-purple-500 text-[10px] font-bold rounded uppercase text-[#011627]">Futuristic Lab</span>
                <span className="text-white/40 text-xs font-mono">ID: #0003</span>
            </div>
             <div className="flex items-center gap-4 mb-6 relative z-10">
                <h2 className="text-3xl font-black mb-1 leading-none tracking-tight">AI LABORATORY</h2>
            </div>
            <p className="text-white/60 text-sm mb-6 relative z-10 italic">
                Focusing on machine learning, automation, AI assistants, and intelligent workflows.
            </p>
            <div className="space-y-6 relative z-10">
                <div>
                    <h3 className="text-[10px] text-white/40 uppercase font-bold mb-3">Core Focus</h3>
                    <div className="flex flex-wrap gap-2">
                        {['Local LLMs', 'Voice Systems', 'Workflow Automation', 'Computer Vision', 'Data Streams'].map(s => (
                             <span key={s} className="px-3 py-1.5 font-mono text-xs text-purple-400 bg-white/5 rounded border border-white/10 font-bold uppercase tracking-widest">{s}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

function CinemaPanel() {
    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl text-white relative overflow-hidden">
             <div className="flex justify-between items-start mb-6">
                <span className="px-2 py-1 bg-blue-500 text-[10px] font-bold rounded uppercase text-[#011627]">Screening Room</span>
                <span className="text-white/40 text-xs font-mono">ID: #0004</span>
            </div>
             <div className="flex items-center gap-4 mb-4 relative z-10">
                <h2 className="text-3xl font-black mb-1 leading-none tracking-tight">CINEMA HALL</h2>
            </div>
            <div className="w-full h-48 bg-black/80 border border-white/10 rounded overflow-hidden flex items-center justify-center mb-6">
                <span className="text-white/30 tracking-widest uppercase font-bold text-sm">Select Trailer to Play</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
                 <button className="flex justify-center text-[10px] text-white/70 hover:text-blue-400 hover:bg-white/10 transition-colors uppercase font-bold bg-white/5 p-3 rounded text-center">Gameplay Video</button>
                 <button className="flex justify-center text-[10px] text-white/70 hover:text-blue-400 hover:bg-white/10 transition-colors uppercase font-bold bg-white/5 p-3 rounded text-center">AI Demo</button>
            </div>
        </div>
    )
}

function TrophiesPanel() {
    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl text-white relative overflow-hidden">
             <div className="flex justify-between items-start mb-6">
                <span className="px-2 py-1 bg-[#feca57] text-[10px] font-bold rounded uppercase text-[#011627]">Hall of Fame</span>
                <span className="text-white/40 text-xs font-mono">ID: #0005</span>
            </div>
             <div className="flex items-center gap-4 mb-4 relative z-10">
                <h2 className="text-3xl font-black mb-1 leading-none tracking-tight">ACHIEVEMENTS</h2>
            </div>
            <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-4 p-3 bg-white/5 rounded border border-white/10">
                    <div className="w-8 h-8 rounded-full bg-[#feca57]/20 flex items-center justify-center text-[#feca57] font-bold shrink-0">1</div>
                    <div>
                        <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-1">Learning Journey</h4>
                        <p className="text-xs text-white/60">Mastered foundational AI & Game Engine physics within a year.</p>
                    </div>
                </li>
                 <li className="flex items-start gap-4 p-3 bg-white/5 rounded border border-white/10">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold shrink-0">2</div>
                    <div>
                        <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-1">Creative Milestones</h4>
                        <p className="text-xs text-white/60">Built several fully functional playable projects and utilities.</p>
                    </div>
                </li>
            </ul>
        </div>
    )
}
