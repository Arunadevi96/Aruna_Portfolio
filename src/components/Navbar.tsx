import { Terminal, Cpu } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-16">
        {/* Brand */}
        <div className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-slate-900">
          <Terminal className="h-4 w-4 text-primary-container" />
          <span>SYNTACTIC_PRISM</span>
        </div>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#about" className="transition-colors hover:text-primary-container">About</a>
          <a href="#philosophy" className="transition-colors hover:text-primary-container">Philosophy</a>
          <a href="#projects" className="transition-colors hover:text-primary-container">Projects</a>
          <a href="#skills" className="transition-colors hover:text-primary-container">Skills</a>
          <a href="#experience" className="transition-colors hover:text-primary-container">Experience</a>
          <a href="#contact" className="transition-colors hover:text-primary-container">Contact</a>
        </nav>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-sm border border-slate-200 font-mono text-[11px] text-slate-500">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <Cpu className="h-3 w-3 text-slate-400" />
          <span className="hidden sm:inline">SYS_OK // ALL_SYSTEMS_OPERATIONAL</span>
          <span className="sm:hidden">SYS_OK</span>
        </div>
      </div>
    </header>
  );
}
