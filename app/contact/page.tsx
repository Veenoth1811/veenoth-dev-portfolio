'use client';

import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Github, Linkedin, ExternalLink, Send, Quote, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import Layout from '@/components/Layout';
// Define quotes locally since we can't import from ContactForm
const QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" }
];

// =============================================================================
// MOCK DATA (Replace with Sanity fetch later if needed)
// =============================================================================
const MOCK_CONTACT_INFO = {
  email: 'hello@example.com',
  location: 'Chennai, India',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  enableContactForm: true
};

export default function ContactPage() {
  const contactInfo = MOCK_CONTACT_INFO;

  return (
    <Layout>
      <div className="min-h-screen bg-[#050511] text-slate-200 selection:bg-blue-500/30 flex flex-col transition-colors duration-300">
        
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Let's Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Conversation</span>
            </h1>
            <p className="text-lg text-slate-400">
              Have a project in mind or just want to say hi? I’d love to chat.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* LEFT SIDE INFO */}
            <div className="lg:col-span-5 space-y-8">
              {contactInfo.email && (
                <a href={`mailto:${contactInfo.email}`} className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 transition-all">
                  <Mail className="w-6 h-6 text-blue-400" />
                  <div>
                    <p className="text-sm text-slate-400">Email Me</p>
                    <p className="text-white font-semibold">{contactInfo.email}</p>
                  </div>
                </a>
              )}

              {contactInfo.location && (
                <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <MapPin className="w-6 h-6 text-emerald-400" />
                  <div>
                    <p className="text-sm text-slate-400">My Location</p>
                    <p className="text-white font-semibold">{contactInfo.location}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-4">
                {contactInfo.github && (
                  <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 transition-all text-center text-slate-300">
                    <Github className="w-8 h-8 mx-auto mb-2" />
                    GitHub
                  </a>
                )}

                {contactInfo.linkedin && (
                  <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl border border-blue-900 bg-blue-900/20 hover:bg-blue-600 transition-all text-center text-blue-400 hover:text-white">
                    <Linkedin className="w-8 h-8 mx-auto mb-2" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}

/* ========================================================================== */
/* CONTACT FORM COMPONENT                                                     */
/* ========================================================================== */

function ContactForm() {
  type QuoteType = { text: string; author: string };

  const getRandomQuote = (): QuoteType => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    return QUOTES[randomIndex] as QuoteType;
  };

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: string; message: string }>({ type: '', message: '' });
  const [currentQuote, setCurrentQuote] = useState<QuoteType>(getRandomQuote());

  // 🕒 Auto-change every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => setCurrentQuote(getRandomQuote()), 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStatus({ type: 'success', message: 'Message Sent Successfully!' });
    }, 1500);
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 rounded-xl border border-slate-800 bg-slate-900/50 shadow-xl">

      {/* QUOTE AREA */}
      <div className="mb-8 p-4 rounded-lg bg-slate-900 border border-slate-800 relative">
        <Quote className="absolute top-2 right-2 h-12 w-12 text-blue-500 opacity-10 rotate-12" />
        <p className="text-sm italic text-slate-200">"{currentQuote.text}"</p>
        <p className="text-xs text-slate-500 mt-2 text-right">— {currentQuote.author}</p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm text-slate-300">Name</label>
          <input type="text" required className="w-full px-4 py-3 rounded-lg border bg-slate-950 text-white" placeholder="John Doe" />
        </div>

        <div>
          <label className="text-sm text-slate-300">Email</label>
          <input type="email" required className="w-full px-4 py-3 rounded-lg border bg-slate-950 text-white" placeholder="john@example.com" />
        </div>

        <div>
          <label className="text-sm text-slate-300">Message</label>
          <textarea rows={4} required className="w-full px-4 py-3 rounded-lg border bg-slate-950 text-white" placeholder="Your message..." />
        </div>

        <button type="submit" disabled={isLoading} className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition flex justify-center gap-2">
          {isLoading ? <Loader2 className="animate-spin" /> : <>Send <Send className="w-4 h-4" /></>}
        </button>

        {status.message && (
          <div className={`p-4 rounded-lg text-sm flex gap-2 ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
            {status.type === 'success' ? <CheckCircle /> : <AlertCircle />}
            {status.message}
          </div>
        )}
      </form>
    </div>
  );
}
