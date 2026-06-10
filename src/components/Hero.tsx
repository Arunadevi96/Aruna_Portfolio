import { ArrowUpRight, Code2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] px-6 md:px-16 py-20 md:py-32 flex flex-col items-start justify-center">
      {/* MONOSPACE METADATA LABEL */}
      <div className="flex items-center gap-2 mb-6 font-mono text-xs font-semibold tracking-[0.1em] text-primary-container uppercase">
        <Code2 className="h-3.5 w-3.5" />
        <span>INITIALIZING_SYSTEM_INTERFACE</span>
      </div>

      {/* HEADLINE-XL */}
      <h1 className="text-4xl md:text-[60px] font-bold text-slate-900 tracking-[-0.04em] leading-[1.1] max-w-[900px] mb-8">
        We build high-performance systems with mathematical clarity.
      </h1>

      {/* BODY-LG */}
      <p className="text-lg md:text-xl font-normal text-slate-600 leading-relaxed max-w-[700px] mb-12">
        I am an Electronics and Communication Engineering student at RMK Engineering College, passionate about embedded systems, IoT architecture, and high-performance software development. 
        Bridging the gap between hardware and software with clean code and a <span className="font-semibold text-slate-900">"code-as-art"</span> philosophy.
      </p>

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-4">
        {/* Primary Action */}
        <a 
          href="#projects" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary-container text-white font-medium text-sm rounded-sm transition-all hover:bg-primary hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2"
        >
          <span>View Source & Work</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>

        {/* Secondary Ghost Action */}
        <a 
          href="#contact" 
          className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 bg-white text-slate-800 font-medium text-sm rounded-sm transition-all hover:border-primary-container hover:text-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2"
        >
          <span>Get In Touch</span>
        </a>
      </div>
    </section>
  );
}
