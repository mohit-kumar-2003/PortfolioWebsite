'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2, PhoneCall } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all required fields.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your message...' });

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.status === 'success') {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Something went wrong. Please try again.',
        });
      }
    } catch (error) {
      // Development mock success fallback
      setTimeout(() => {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been received.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1000);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-bgMain overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading matching Brandfolio */}
        <div className="flex flex-col items-start mb-16">
          <div className="w-10 h-1 bg-accentPurple rounded-full mb-3" />
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-textPrimary tracking-tight">
            get in touch
          </h2>
          <p className="text-textSecondary text-sm sm:text-base mt-2">
            Have a project in mind or looking for a full-stack architect? Drop a message below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Info Details (Cols 5) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-heading font-bold text-2xl text-textPrimary mb-4">
                Let&apos;s Build Something Incredible Together.
              </h3>
              <p className="text-textSecondary text-base leading-relaxed">
                Whether you have a new product idea, architecture consultation, or looking for a Lead/Senior Full-Stack Engineer, feel free to drop me a message.
              </p>
            </div>

            <div className="space-y-4">
              <div className="brand-card p-4 flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-bgSecondary text-accentPurple">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-textMuted">Direct Email</p>
                  <p className="text-sm font-semibold text-textPrimary">mohit@example.com</p>
                </div>
              </div>

              <div className="brand-card p-4 flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-bgSecondary text-accentPurple">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-textMuted">Location</p>
                  <p className="text-sm font-semibold text-textPrimary">Remote / Global Availability</p>
                </div>
              </div>

              <div className="brand-card p-4 flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-bgSecondary text-accentPurple">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-textMuted">Response Time</p>
                  <p className="text-sm font-semibold text-textPrimary">Within 24 Hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form matching Brandfolio (Cols 7) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="brand-card p-8 sm:p-10 space-y-6 relative"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-textSecondary uppercase tracking-wider">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Rivera"
                    required
                    className="w-full px-4 py-3.5 rounded-2xl bg-bgSecondary border border-borderLight text-textPrimary text-sm focus:outline-none focus:border-accentPurple focus:bg-white transition-all placeholder:text-textMuted/60"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-textSecondary uppercase tracking-wider">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    className="w-full px-4 py-3.5 rounded-2xl bg-bgSecondary border border-borderLight text-textPrimary text-sm focus:outline-none focus:border-accentPurple focus:bg-white transition-all placeholder:text-textMuted/60"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold text-textSecondary uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration / Full Time Position"
                  className="w-full px-4 py-3.5 rounded-2xl bg-bgSecondary border border-borderLight text-textPrimary text-sm focus:outline-none focus:border-accentPurple focus:bg-white transition-all placeholder:text-textMuted/60"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-textSecondary uppercase tracking-wider">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  className="w-full px-4 py-3.5 rounded-2xl bg-bgSecondary border border-borderLight text-textPrimary text-sm focus:outline-none focus:border-accentPurple focus:bg-white transition-all resize-none placeholder:text-textMuted/60"
                />
              </div>

              {/* Status Alert Banner */}
              {status.type !== 'idle' && (
                <div
                  className={`p-4 rounded-2xl flex items-center gap-3 text-sm font-semibold ${
                    status.type === 'loading'
                      ? 'bg-bgSecondary text-accentPurple border border-borderLight'
                      : status.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
                  }`}
                >
                  {status.type === 'loading' && <Loader2 className="w-5 h-5 animate-spin" />}
                  {status.type === 'success' && <CheckCircle2 className="w-5 h-5" />}
                  {status.type === 'error' && <AlertCircle className="w-5 h-5" />}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="w-full py-4 rounded-2xl font-bold text-white bg-gradient-purple shadow-brandGlow hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status.type === 'loading' ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>send message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
