import { Calendar, Briefcase } from 'lucide-react';

interface Position {
  role: string;
  company: string;
  period: string;
  description: string[];
}

const history: Position[] = [
  {
    role: 'Senior Compiler & Tooling Engineer',
    company: 'Stitch & Bold Systems',
    period: '2024 - Present',
    description: [
      'Designed and compiled design-system translation engines producing zero-dependency CSS sheets (Syntactic Prism v1-v4).',
      'Improved compiler CLI performance by 75% via optimized AST caching and parallel thread execution in Rust.',
      'Mentored frontend and backend teams in applying type-safe paradigms and strict ESLint modules.'
    ]
  },
  {
    role: 'Systems Architecture Engineer',
    company: 'Monolithic Infrastructures',
    period: '2022 - 2024',
    description: [
      'Maintained low-latency WebSockets messaging brokers (AeroFlow) serving 50k concurrent connection sockets.',
      'Restructured databases, writing specialized GraphQL AST rewriters that bypassed relational N+1 joins.',
      'Authored custom eBPF monitoring rules to isolate and profile network interface traffic spikes.'
    ]
  },
  {
    role: 'Full Stack Software Developer',
    company: 'Veloce Web Studio',
    period: '2020 - 2022',
    description: [
      'Engineered responsive dashboards using React, Vite, and Tailwind CSS structures.',
      'Configured secure OAuth 2.0 authentication protocols and Dockerized Node.js API structures.',
      'Reduced initial bundle load sizes by 35% through custom code-splitting and asset compression.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="border-t border-slate-100 bg-slate-50/50 py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-16">
        
        {/* Monospace label */}
        <div className="mb-6 font-mono text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase">
          05 // WORK_HISTORY
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-16 max-w-[600px]">
          Engineering contributions at scaling infrastructure companies.
        </h2>

        {/* Timeline */}
        <div className="relative border-l border-slate-200 ml-4 pl-8 md:pl-12 flex flex-col gap-16">
          {history.map((job, idx) => (
            <div key={idx} className="relative">
              {/* Timeline marker (Icon/Badge) */}
              <div className="absolute -left-[53px] md:-left-[69px] top-1.5 flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white text-primary-container shadow-sm">
                <Briefcase className="h-4 w-4" />
              </div>

              {/* Job Metadata */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-sans text-lg font-bold text-slate-900">
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase block mt-1">
                    {job.company}
                  </span>
                </div>
                
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 bg-slate-100/80 px-2.5 py-1.5 border border-slate-200 rounded-sm w-fit self-start md:self-center">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{job.period}</span>
                </div>
              </div>

              {/* Description Bullet Items (using custom bullet styles) */}
              <ul className="flex flex-col gap-3 font-sans text-sm text-slate-600 leading-relaxed max-w-[900px]">
                {job.description.map((bullet, bIdx) => (
                  <li key={bIdx} className="custom-list-bullet">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
