'use client';

import { useState, useEffect } from 'react';
import { Send, User, Mail, MessageSquare, Loader2, CheckCircle, AlertCircle, Quote } from 'lucide-react';

const QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" }
];


export default function ContactForm() {  
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [currentQuote, setCurrentQuote] = useState(QUOTES[0]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setCurrentQuote(QUOTES[randomIndex]);
  }, []);

  const handleSubmit = async (e) => {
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
      console.error('Contact form error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 rounded-xl border border-slate-200 bg-white shadow-xl dark:bg-slate-900 dark:border-slate-800">
      
      {/* Quote Section */}
      <div className="mb-8 p-4 rounded-lg bg-slate-50 border border-slate-200 relative overflow-hidden animate-in fade-in duration-700 dark:bg-slate-800 dark:border-slate-700">
        <Quote className="absolute top-2 right-2 h-12 w-12 text-blue-500 opacity-10 -rotate-12" />
        <div className="relative z-10">
          <p className="text-sm italic text-slate-800 font-medium dark:text-slate-200">
            "{currentQuote.text}"
          </p>
          <p className="text-xs text-slate-500 mt-2 text-right font-semibold dark:text-slate-400">
            — {currentQuote.author}
          </p>
        </div>
      </div>

      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-2 dark:text-white">
          <Send className="w-6 h-6 text-blue-600" />
          Get in Touch
        </h2>
        <p className="text-slate-500 mt-2 text-sm dark:text-slate-400">
          Have a question or want to work together? Drop me a message.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Name Input */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-slate-700 ml-1 dark:text-slate-300">
            Name
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            </div>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder-slate-500"
            />
          </div>
        </div>

        {/* Email Input */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700 ml-1 dark:text-slate-300">
            Email
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder-slate-500"
            />
          </div>
        </div>

        {/* Message Input */}
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-slate-700 ml-1 dark:text-slate-300">
            Message
          </label>
          <div className="relative group">
            <div className="absolute top-3 left-3 pointer-events-none">
              <MessageSquare className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            </div>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Your message here..."
              value={formData.message}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder-slate-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-[0.98] transition-all duration-200"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Status Messages */}
        {status.message && (
          <div
            className={`flex items-center gap-3 p-4 rounded-lg text-sm animate-in fade-in slide-in-from-top-2 duration-300 ${
              status.type === 'success'
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-900'
                : 'bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/20 dark:border-red-900'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle className="w-5 h-5 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0" />
            )}
            <p>{status.message}</p>
          </div>
        )}
      </form>
    </div>
  );
}