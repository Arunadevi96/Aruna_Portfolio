import { GraduationCap, BookOpen, Code2, Cpu } from 'lucide-react';

const education = {
  degree: 'B.E. — Electronics and Communication Engineering',
  institution: 'RMK Engineering College',
  period: '2022 – 2028 (Expected)',
  year: '3rd Year (Currently Pursuing)',
  description: 'Currently in the 3rd year of the Bachelor of Engineering program in Electronics and Communication Engineering. Gaining hands-on experience in embedded systems, signal processing, communication networks, and software development.',
};

const coursework = [
  'Digital Electronics & Logic Design',
  'Embedded Systems & Microcontrollers',
  'Signals & Systems',
  'Communication Systems',
  'Data Structures & Algorithms',
  'Computer Networks',
  'IoT Architecture & Protocols',
  'VLSI Design',
];

const activities = [
  {
    icon: <Code2 className="h-4 w-4" />,
    title: 'Web & App Development',
    description: 'Building personal projects using React, TypeScript, and Tailwind CSS, exploring the intersection of frontend engineering and embedded system interfaces.',
  },
  {
    icon: <Cpu className="h-4 w-4" />,
    title: 'Embedded Systems Projects',
    description: 'Hands-on projects using Arduino and Raspberry Pi for sensor interfacing, real-time data acquisition, and IoT device communication protocols.',
  },
  {
    icon: <BookOpen className="h-4 w-4" />,
    title: 'Academic Research',
    description: 'Exploring topics in VLSI design, signal processing, and communication networks as part of the core B.E. curriculum at RMK Engineering College.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-t border-slate-100 bg-slate-50/50 py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-16">

        {/* Monospace label */}
        <div className="mb-6 font-mono text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase">
          05 // EDUCATION &amp; BACKGROUND
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-16 max-w-[600px]">
          Academic journey and engineering foundations.
        </h2>

        {/* Education Card */}
        <div className="relative border-l border-slate-200 ml-4 pl-8 md:pl-12 mb-16">
          {/* Timeline marker */}
          <div className="absolute -left-[53px] md:-left-[69px] top-1.5 flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white text-primary-container shadow-sm">
            <GraduationCap className="h-4 w-4" />
          </div>

          {/* Degree Info */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              <h3 className="font-sans text-lg font-bold text-slate-900">
                {education.degree}
              </h3>
              <span className="font-mono text-xs font-semibold tracking-wider text-primary-container uppercase block mt-1">
                {education.institution}
              </span>
            </div>
            <div className="flex flex-col gap-2 items-start md:items-end">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 bg-slate-100/80 px-2.5 py-1.5 border border-slate-200 rounded-sm w-fit">
                {education.period}
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 border border-emerald-200 rounded-sm w-fit">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                {education.year}
              </span>
            </div>
          </div>

          <p className="font-sans text-sm text-slate-600 leading-relaxed max-w-[800px] mb-8">
            {education.description}
          </p>

          {/* Coursework Tags */}
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-slate-500 uppercase block mb-4">
              CORE_COURSEWORK
            </span>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course, idx) => (
                <span
                  key={idx}
                  className="font-mono text-[11px] px-3 py-1.5 bg-white text-slate-600 rounded-sm border border-slate-200"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Activities & Projects Grid */}
        <div>
          <div className="mb-6 font-mono text-[11px] font-semibold tracking-[0.1em] text-slate-500 uppercase">
            PROJECTS &amp; ACTIVITIES
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activities.map((activity, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 hover:border-primary-container transition-colors duration-300 p-6 rounded-sm"
              >
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-primary-container w-fit mb-4">
                  {activity.icon}
                </div>
                <h4 className="font-sans text-sm font-bold text-slate-900 mb-2">
                  {activity.title}
                </h4>
                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
