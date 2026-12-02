import { useState, type FormEvent } from "react";
import { Mail, Send, CheckCircle2, Info, MessageSquare } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  appendLocalFeedback,
  loadLocalFeedback,
  type LocalFeedbackEntry
} from "../utils/storage";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Platform Feedback");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSuccess, setSubmittedSuccess] = useState<LocalFeedbackEntry | null>(null);
  const [demoSubmissions, setDemoSubmissions] = useState<LocalFeedbackEntry[]>(() =>
    loadLocalFeedback()
  );

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address (e.g., student@college.edu).";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedSuccess(null);
      return;
    }

    const entry: LocalFeedbackEntry = {
      id: `fb-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      submittedAt: new Date().toLocaleString()
    };

    const updated = appendLocalFeedback(entry);
    setDemoSubmissions(updated);
    setSubmittedSuccess(entry);
    setErrors({});
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Contact & Feedback"
        title="Share Your Feedback or Questions"
        subtitle="Have suggestions to improve this cybersecurity awareness platform or want to share a campus cyber safety seminar idea? Use the feedback form below."
        accent="cyan"
        rightSlot={
          <div className="rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-3 text-center">
            <Mail className="h-7 w-7 text-cyan-300 mx-auto mb-1" />
            <span className="block text-xs font-mono text-cyan-200">Local Demo Form</span>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Feedback Form */}
        <section className="lg:col-span-7 cyber-card rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3.5 text-xs text-cyan-100 flex items-start gap-2.5">
            <Info className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" />
            <span>
              <strong>Local Demonstration Mode:</strong> No external backend server is configured.
              Submitted feedback is validated and stored safely in your browser’s{" "}
              <code className="text-cyan-200">localStorage</code> for live project demonstration.
            </span>
          </div>

          {submittedSuccess && (
            <div
              role="status"
              className="rounded-xl border border-emerald-400/45 bg-emerald-500/15 p-4 text-sm text-emerald-100 flex items-start gap-3"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">Thank you, {submittedSuccess.name}!</div>
                <p className="text-xs text-emerald-200 mt-0.5">
                  Your feedback has been recorded in the local demonstration log ({submittedSuccess.submittedAt}).
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="fb-name" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Name <span className="text-rose-400">*</span>
              </label>
              <input
                id="fb-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-300" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="fb-email" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Email <span className="text-rose-400">*</span>
              </label>
              <input
                id="fb-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-300" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="fb-topic" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Topic
              </label>
              <select
                id="fb-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="Platform Feedback">Platform Feedback</option>
                <option value="Report a New Scam Pattern">Suggest an Educational Scam Example</option>
                <option value="College Workshop / Demo">College Awareness Session Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="fb-message" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Message <span className="text-rose-400">*</span>
              </label>
              <textarea
                id="fb-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your feedback, suggestion, or question (min 10 characters)..."
                className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-300" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Submit Feedback (Local Demo)</span>
            </button>
          </form>
        </section>

        {/* Recent Local Demo Submissions */}
        <section className="lg:col-span-5 cyber-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-purple-300">
            <MessageSquare className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-white">
              Local Demo Submission Log
            </h2>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Entries submitted during this browser session appear here to verify form validation and
            confirmation state without pretending data was sent to a remote server.
          </p>

          {demoSubmissions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700 bg-[#050914] p-6 text-center text-xs text-slate-500">
              No local demo feedback submitted yet. Fill out the form to test it.
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {demoSubmissions.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-800 bg-[#060b19] p-4 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">{item.name}</span>
                    <span className="font-mono text-[10px] text-cyan-300">{item.topic}</span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">{item.email}</div>
                  <p className="text-slate-300 pt-1 leading-relaxed">{item.message}</p>
                  <div className="text-[10px] text-slate-500 pt-1">{item.submittedAt}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
