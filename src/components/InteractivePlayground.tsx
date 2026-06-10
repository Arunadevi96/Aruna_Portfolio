import { useState } from 'react';
import { Play, RotateCcw, CheckCircle2, Terminal } from 'lucide-react';

interface LanguagePreset {
  name: string;
  extension: string;
  defaultCode: string;
  simulatedOutput: string;
  compileLog: string;
}

const presets: Record<string, LanguagePreset> = {
  Rust: {
    name: 'Rust',
    extension: 'rs',
    defaultCode: `fn main() {
    let message = "Syntactic Prism compiles successfully.";
    let version = 4;
    println!("{} v{}", message, version);
}`,
    simulatedOutput: 'Syntactic Prism compiles successfully. v4',
    compileLog: '   Compiling syntactic-prism v0.1.0\n    Finished release [optimized] target(s) in 0.42s\n     Running `target/release/main`',
  },
  TypeScript: {
    name: 'TypeScript',
    extension: 'ts',
    defaultCode: `interface Portfolio {
  owner: string;
  stack: string[];
}

const printStats = (p: Portfolio) => {
  console.log(\`Owner: \${p.owner} | Tech: \${p.stack.join(", ")}\`);
};

printStats({
  owner: "Syntactic Prism Developer",
  stack: ["Rust", "TypeScript", "React", "Go"]
});`,
    simulatedOutput: 'Owner: Syntactic Prism Developer | Tech: Rust, TypeScript, React, Go',
    compileLog: 'tsc --noEmit // Type verification passed.\nvite-node src/playground.ts\n[vite-node] hot module replacement enabled.',
  },
  Go: {
    name: 'Go',
    extension: 'go',
    defaultCode: `package main

import "fmt"

func main() {
	ch := make(chan string, 1)
	ch <- "AeroFlow Broker channel packet arrived."
	close(ch)

	fmt.Println(<-ch)
}`,
    simulatedOutput: 'AeroFlow Broker channel packet arrived.',
    compileLog: 'go build -o playground main.go\n./playground\nExecution finished successfully.',
  }
};

export default function InteractivePlayground() {
  const [selectedLang, setSelectedLang] = useState<string>('Rust');
  const [code, setCode] = useState<string>(presets['Rust'].defaultCode);
  const [output, setOutput] = useState<string>('Click "Run Compiler" to execute the source above.');
  const [logs, setLogs] = useState<string>('System compiler idle. Ready for instruction.');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleLanguageChange = (lang: string) => {
    setSelectedLang(lang);
    setCode(presets[lang].defaultCode);
    setOutput('Code reset to preset. Click "Run Compiler" to compile and execute.');
    setLogs('System compiler idle. Ready for instruction.');
    setStatus('idle');
  };

  const handleRun = () => {
    setIsRunning(true);
    setStatus('idle');
    setLogs(`$ compile_${selectedLang.toLowerCase()} -o build/output_${selectedLang.toLowerCase()}...\n`);
    
    setTimeout(() => {
      setIsRunning(false);
      setStatus('success');
      setLogs(prev => prev + presets[selectedLang].compileLog);
      
      // Basic runtime override simulation
      if (code.includes('println!') || code.includes('console.log') || code.includes('fmt.Println')) {
        setOutput(presets[selectedLang].simulatedOutput);
      } else {
        setOutput('Program executed with code 0 (Output empty or print statements modified).');
      }
    }, 1200);
  };

  const handleReset = () => {
    setCode(presets[selectedLang].defaultCode);
    setOutput('Code reset to preset. Click "Run Compiler" to execute.');
    setLogs('System compiler idle. Ready for instruction.');
    setStatus('idle');
  };

  return (
    <section id="playground" className="mx-auto max-w-[1200px] px-6 md:px-16 py-24 md:py-32">
      <div className="mb-6 font-mono text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase">
        04 // INTERACTIVE_COMPILER
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-12 max-w-[600px]">
        Test-run source logic directly from your web browser.
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-slate-200 bg-white p-2 rounded-sm">
        
        {/* Editor Area (8 columns) */}
        <div className="lg:col-span-7 flex flex-col border border-slate-200 rounded-sm overflow-hidden bg-slate-950">
          {/* Editor Header */}
          <div className="flex justify-between items-center bg-slate-900 px-4 py-3 border-b border-slate-800">
            <div className="flex gap-2">
              {Object.keys(presets).map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  className={`font-mono text-xs font-medium px-2.5 py-1 rounded-sm cursor-pointer transition-colors ${
                    selectedLang === lang 
                      ? 'bg-primary-container text-white' 
                      : 'text-slate-400 hover:text-slate-200 bg-slate-800/40 hover:bg-slate-800'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-slate-500">
              playground.{presets[selectedLang].extension}
            </span>
          </div>

          {/* Textarea */}
          <div className="relative flex-1 min-h-[300px] flex">
            {/* Line numbers (mock) */}
            <div className="font-mono text-[11px] text-slate-600 bg-slate-900/40 px-3 py-4 text-right select-none w-10 border-r border-slate-900">
              {Array.from({ length: code.split('\n').length || 5 }).map((_, i) => (
                <div key={i} className="h-5">{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 font-mono text-xs md:text-sm text-slate-100 bg-transparent p-4 focus:outline-none resize-none leading-5 caret-primary-container"
              spellCheck={false}
            />
          </div>

          {/* Editor Footer Actions */}
          <div className="flex justify-between items-center bg-slate-900/60 px-4 py-3 border-t border-slate-900">
            <button
              onClick={handleReset}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 hover:text-slate-200 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Template</span>
            </button>

            <button
              onClick={handleRun}
              disabled={isRunning}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-container hover:bg-primary disabled:bg-primary/50 text-white font-mono text-xs font-semibold rounded-sm transition-colors cursor-pointer"
            >
              <Play className={`h-3 w-3 ${isRunning ? 'animate-pulse' : ''}`} />
              <span>{isRunning ? 'Compiling...' : 'Run Compiler'}</span>
            </button>
          </div>
        </div>

        {/* Terminal/Output Area (5 columns) */}
        <div className="lg:col-span-5 flex flex-col gap-4 bg-slate-50 p-4 rounded-sm border border-slate-100">
          {/* Compilation Logs */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500 font-semibold mb-2 uppercase">
              <Terminal className="h-3.5 w-3.5 text-slate-400" />
              <span>Compilation Logs</span>
            </div>
            
            <div className="flex-1 font-mono text-[11px] p-3 bg-slate-950 border border-slate-900 rounded-sm text-slate-400 whitespace-pre-wrap min-h-[120px] max-h-[160px] overflow-y-auto leading-relaxed">
              {logs}
            </div>
          </div>

          {/* Program Output */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] text-slate-500 font-semibold uppercase">Standard Output (stdout)</span>
              
              {status === 'success' && (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>EXIT 0</span>
                </span>
              )}
            </div>

            <div className="flex-1 font-mono text-xs p-4 bg-slate-900 border border-slate-950 rounded-sm text-emerald-400 min-h-[120px] max-h-[160px] overflow-y-auto leading-relaxed shadow-inner">
              {isRunning ? (
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-500"></span>
                  </span>
                  <span>Executing binary target...</span>
                </div>
              ) : (
                output
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
