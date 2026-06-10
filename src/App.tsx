import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Projects from './components/Projects';
import Skills from './components/Skills';
import InteractivePlayground from './components/InteractivePlayground';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-primary-container/20 selection:text-primary-container">
      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Design and Architecture Philosophy */}
      <Philosophy />

      {/* Projects and Spec Drawer */}
      <Projects />

      {/* Categorized Mono Stack Skills */}
      <Skills />

      {/* Live Compiling Code Playground */}
      <InteractivePlayground />

      {/* Timeline of roles and details */}
      <Experience />

      {/* Inquiries / Contact form */}
      <Contact />

      {/* Technical Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-[1200px] px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-mono text-xs text-slate-500">
            © {currentYear} SYNTACTIC_PRISM // DESIGNED_IN_CODE
          </div>
          
          <div className="flex gap-6 font-mono text-[11px] text-slate-400">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-container transition-colors">GITHUB</a>
            <span>/</span>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-container transition-colors">LINKEDIN</a>
            <span>/</span>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-container transition-colors">TWITTER</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
