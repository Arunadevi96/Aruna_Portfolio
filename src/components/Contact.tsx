import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-6 md:px-16 py-24 md:py-32">
      <div className="mb-6 font-mono text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase">
        06 // INQUIRIES
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-12 max-w-[600px]">
        Initiate a project discussion or technical request.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 bg-white border border-slate-200 p-8 md:p-12 rounded-sm">
        
        {/* Info Column (5 columns) */}
        <div className="md:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <h3 className="font-sans text-lg font-semibold text-slate-900 mb-4">Availability</h3>
            <p className="font-sans text-sm text-slate-600 leading-relaxed mb-6">
              Currently a 3rd year B.E. ECE student at RMK Engineering College, open to internships, collaborative student projects, and part-time opportunities in web development and embedded systems.
            </p>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary-container bg-primary-fixed/30 px-3 py-1 rounded-sm border border-primary-container/10">
              Q3_STATUS // OPEN_TO_INTERNSHIPS
            </span>
          </div>

          <div className="font-mono text-xs text-slate-400 space-y-2">
            <div>LOC // BANGALORE, IN</div>
            <div>GPG // E9F1 2D8B A0B4 1C1C</div>
            <div>NET // contact@syntacticprism.dev</div>
          </div>
        </div>

        {/* Form Column (7 columns) */}
        <form onSubmit={handleSubmit} className="md:col-span-7 flex flex-col gap-6">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center p-8 bg-emerald-50/50 border border-emerald-200 rounded-sm text-center">
              <CheckCircle className="h-10 w-10 text-emerald-600 mb-4 animate-bounce" />
              <h4 className="font-sans text-base font-bold text-emerald-950 mb-2">Message Received</h4>
              <p className="font-sans text-sm text-emerald-700 max-w-[400px]">
                Your system inquiry has been logged. Our relay queue will transmit a response within 12 standard hours.
              </p>
            </div>
          ) : (
            <>
              {/* Name Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  NAME // IDENTIFIER
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#f8fafc] border border-[#e2e8f0] px-4 py-3 text-sm text-slate-900 rounded-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/10 transition-all placeholder-slate-400"
                />
              </div>

              {/* Email Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  EMAIL // DESTINATION
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="username@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#f8fafc] border border-[#e2e8f0] px-4 py-3 text-sm text-slate-900 rounded-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/10 transition-all placeholder-slate-400"
                />
              </div>

              {/* Message Textarea */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  MESSAGE // PAYLOAD
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Describe your design system, timeline, or engineering task..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#f8fafc] border border-[#e2e8f0] px-4 py-3 text-sm text-slate-900 rounded-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/10 transition-all placeholder-slate-400 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-container hover:bg-primary text-white font-sans text-sm font-semibold rounded-sm transition-colors cursor-pointer self-start w-full md:w-auto"
              >
                <span>Transmit Message</span>
                <Send className="h-4 w-4" />
              </button>
            </>
          )}
        </form>

      </div>
    </section>
  );
}
