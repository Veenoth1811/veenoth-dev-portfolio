// contact/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Github, Linkedin, ExternalLink, Send, Quote, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import Layout from '@/components/Layout'; // Assuming '@/components/Layout' exists
import Link from 'next/link';

// Define quotes locally
const QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" }
];

// =============================================================================
// STATIC CONTACT DATA
// =============================================================================
const STATIC_CONTACT_INFO = {
  email: 'veenothsankar@gmail.com',
  location: 'Chennai, India',
  github: 'https://github.com/Veenoth1811',
  linkedin: 'https://linkedin.com/in/veenoth-m-499935251/',
  enableContactForm: true
};

// =============================================================================
// MAIN CONTACT PAGE COMPONENT
// =============================================================================

export default function ContactPage() {
  const contactInfo = STATIC_CONTACT_INFO; 

  return (
    // Assuming Layout component provides necessary structure/styling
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
              
              {/* Email Link */}
              {contactInfo.email && (
                <Link href={`mailto:${contactInfo.email}`}
                  aria-label="Send an email"  
                  target="_blank" rel="noopener noreferrer" 
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 transition-all"
                >
                  <Mail className="w-6 h-6 text-blue-400" />
                  <div>
                    <p className="text-sm text-slate-400">Emailll Me</p>
                    <p className="text-white font-semibold">{contactInfo.email}</p>
                  </div>
                </Link>
              )}

              {/* Location */}
              {contactInfo.location && (
                <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <MapPin className="w-6 h-6 text-emerald-400" />
                  <div>
                    <p className="text-sm text-slate-400">My Location</p>
                    <p className="text-white font-semibold">{contactInfo.location}</p>
                  </div>
                </div>
              )}

              {/* Social Links */}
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

// =============================================================================
// CONTACT FORM COMPONENT
// =============================================================================

function ContactForm() {
  type QuoteType = { text: string; author: string };

  const getRandomQuote = (): QuoteType => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    // Type assertion is safe here as QUOTES is defined with the correct structure
    return QUOTES[randomIndex] as QuoteType; 
  };

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: string; message: string }>({ type: '', message: '' });
  const [currentQuote, setCurrentQuote] = useState<QuoteType>(getRandomQuote());
  
  // State for form fields (basic implementation)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // Update quote every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => setCurrentQuote(getRandomQuote()), 5000);
    return () => clearInterval(interval);
  }, []);
  
  // Handle form field changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear status on input change
    if (status.message) setStatus({ type: '', message: '' });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ 
          type: 'success', 
          message: 'Message sent successfully! I will get back to you soon.' 
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ 
          type: 'error', 
          message: data.error || 'Failed to send message' 
        });
      }
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: 'An error occurred. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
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
        
        {/* Name Input */}
        <div>
          <label htmlFor="name" className="text-sm text-slate-300">Name</label>
          <input 
            type="text" 
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required 
            className="w-full px-4 py-3 rounded-lg border border-slate-800 focus:border-blue-500 outline-none transition bg-slate-950 text-white" 
            placeholder="John Doe" 
          />
        </div>

        {/* Email Input */}
        <div>
          <label htmlFor="email" className="text-sm text-slate-300">Email</label>
          <input 
            type="email" 
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required 
            className="w-full px-4 py-3 rounded-lg border border-slate-800 focus:border-blue-500 outline-none transition bg-slate-950 text-white" 
            placeholder="john@example.com" 
          />
        </div>

        {/* Message Textarea */}
        <div>
          <label htmlFor="message" className="text-sm text-slate-300">Message</label>
          <textarea 
            rows={4} 
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required 
            className="w-full px-4 py-3 rounded-lg border border-slate-800 focus:border-blue-500 outline-none transition bg-slate-950 text-white" 
            placeholder="Your message..." 
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={isLoading} 
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition disabled:bg-blue-800/50 disabled:cursor-not-allowed flex justify-center items-center gap-2 text-white font-semibold"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" /> 
              Sending...
            </>
          ) : (
            <>
              Send <Send className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Status Message */}
        {status.message && (
          <div className={`p-4 rounded-lg text-sm flex gap-2 items-center ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
            {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {status.message}
          </div>
        )}
      </form>
    </div>
  );
}