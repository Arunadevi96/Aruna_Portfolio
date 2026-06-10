import { Cpu, Terminal, Globe, Shield } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages & Core Systems',
    icon: <Cpu className="h-4 w-4 text-primary-container" />,
    skills: ['Rust', 'TypeScript', 'Go', 'C++', 'Python', 'WebAssembly']
  },
  {
    title: 'Frontend & UI Engineering',
    icon: <Globe className="h-4 w-4 text-primary-container" />,
    skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'CSS/CSS4', 'Web performance']
  },
  {
    title: 'Backend & Databases',
    icon: <Terminal className="h-4 w-4 text-primary-container" />,
    skills: ['Node.js', 'PostgreSQL', 'Redis', 'gRPC', 'GraphQL', 'Docker']
  },
  {
    title: 'Security & CI/CD',
    icon: <Shield className="h-4 w-4 text-primary-container" />,
    skills: ['GitHub Actions', 'Terraform', 'OAuth 2.0', 'Linux Sysops', 'eBPF', 'AWS']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1200px] px-6 md:px-16 py-24 md:py-32">
      <div className="mb-6 font-mono text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase">
        02 // TECH_STACK_OVERVIEW
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-16 max-w-[600px]">
        Technologies and frameworks verified in production environments.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="border border-slate-200 bg-white p-6 md:p-8 rounded-sm">
            <div className="flex items-center gap-2.5 mb-6">
              {category.icon}
              <h3 className="font-sans font-semibold text-slate-900 text-base">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className="font-mono text-xs md:text-sm px-3 py-1.5 bg-slate-100 text-slate-700 rounded-sm border border-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
