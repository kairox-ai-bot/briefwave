"use client";

import { useState } from "react";

// ─── Icons (inline SVGs) ───────────────────────────────────────────
function IconRSS() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 00-7.5-7.5H4.5m0-6.75h.75c7.87 0 14.25 6.38 14.25 14.25v.75M6 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  );
}
function IconBrain() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );
}
function IconDualHost() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
function IconPodcast() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
    </svg>
  );
}
function IconFilter() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg className="w-5 h-5 text-blue-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}
function IconPlay() {
  return (
    <svg className="w-10 h-10 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

// ─── Data ───────────────────────────────────────────────────────────
const features = [
  {
    icon: <IconRSS />,
    title: "Custom Feeds",
    desc: "RSS, Reddit, YouTube, Substack, Twitter lists, web searches, uploaded articles — anything you read, we brief.",
  },
  {
    icon: <IconBrain />,
    title: "Deep AI Summaries",
    desc: "Multi-step reasoning that doesn't just skim — it understands context, connects dots, and cites sources in your audio.",
  },
  {
    icon: <IconDualHost />,
    title: "Dual-Host Mode",
    desc: "Two AI hosts discuss your feeds in a natural conversation — like a podcast produced just for you every morning.",
  },
  {
    icon: <IconClock />,
    title: "Scheduled Briefings",
    desc: "Morning commute, gym session, evening wind-down — set it and forget it. Your briefing is ready when you are.",
  },
  {
    icon: <IconPodcast />,
    title: "Podcast App Native",
    desc: "Your BriefWave feed appears in Apple Podcasts, Spotify, Overcast, and Pocket Casts like any other show.",
  },
  {
    icon: <IconFilter />,
    title: "Smart Filtering",
    desc: "AI learns what you care about and filters the noise. Gets smarter with every listen.",
  },
];

const testimonials = [
  {
    name: "Sarah K.",
    role: "Product Manager",
    quote: "I used to spend 45 minutes scanning newsletters and Reddit before work. Now I listen to my BriefWave on the drive. Game changer.",
    avatar: "SK",
  },
  {
    name: "Marcus R.",
    role: "Software Engineer",
    quote: "The dual-host mode is insane — it's like having two smart friends discuss the news I actually care about. Beats any podcast.",
    avatar: "MR",
  },
  {
    name: "Aisha P.",
    role: "Startup Founder",
    quote: "I track competitor blogs, industry Reddit, and tech RSS in one feed. BriefWave turns it into a 10-minute morning briefing. Sold.",
    avatar: "AP",
  },
];

const faqs = [
  {
    q: "How is BriefWave different from NotebookLM?",
    a: "NotebookLM creates one-off audio from documents you upload. BriefWave automatically monitors your favorite sources and generates recurring daily briefings — it's a habit, not a tool. Plus, your briefings appear in your podcast app.",
  },
  {
    q: "What sources can I add?",
    a: "RSS feeds, Reddit subreddits, YouTube channels, Substack newsletters, Twitter/X lists, web URLs, and any article you paste. We're adding more sources every week.",
  },
  {
    q: "Can I listen offline?",
    a: "Yes. Download any briefing for offline playback — perfect for flights, the subway, or anywhere without signal.",
  },
  {
    q: "What is Dual-Host Mode?",
    a: "Instead of a single narrator reading a summary, two AI hosts discuss your feeds in a natural conversation — asking each other questions, highlighting key points, and adding context. Like a podcast produced just for you.",
  },
  {
    q: "Will it work in my podcast app?",
    a: "Absolutely. BriefWave generates a personal RSS feed that works with Apple Podcasts, Spotify, Overcast, Pocket Casts, Castro, and any app that supports RSS.",
  },
  {
    q: "Is my data private?",
    a: "Your feeds and listening habits are yours alone. We never sell data, never train on your content, and you can delete everything at any time. GDPR and CCPA compliant.",
  },
];

// ─── Components ─────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-card-border bg-background/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span className="inline-block w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600" />
          BriefWave
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted">
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#how" className="hover:text-foreground transition">How It Works</a>
          <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
          <a href="#faq" className="hover:text-foreground transition">FAQ</a>
          <a href="#hero" className="ml-2 px-5 py-2 rounded-full bg-accent hover:bg-accent-hover text-white font-medium transition">
            Get Early Access
          </a>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-card-border bg-background px-4 py-4 flex flex-col gap-4 text-sm">
          <a href="#features" onClick={() => setOpen(false)} className="text-muted hover:text-foreground">Features</a>
          <a href="#how" onClick={() => setOpen(false)} className="text-muted hover:text-foreground">How It Works</a>
          <a href="#pricing" onClick={() => setOpen(false)} className="text-muted hover:text-foreground">Pricing</a>
          <a href="#faq" onClick={() => setOpen(false)} className="text-muted hover:text-foreground">FAQ</a>
          <a href="#hero" onClick={() => setOpen(false)} className="px-5 py-2 rounded-full bg-accent text-white text-center font-medium">Get Early Access</a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) setStatus("done");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background glows */}
      <div className="hero-glow bg-blue-500 top-1/4 left-1/4" />
      <div className="hero-glow bg-violet-500 top-1/3 right-1/4" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-card-border bg-surface text-sm text-muted mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Now in early access
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          Your World,{" "}
          <span className="gradient-text">In Audio</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Turn information overload into personalized AI audio briefings.
          Add your RSS feeds, Reddit, YouTube, newsletters — and listen to a
          daily podcast made just for you.
        </p>

        {status === "done" ? (
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium">
            <IconCheck /> You&apos;re on the list — we&apos;ll be in touch soon!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-full bg-surface border border-card-border text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition text-sm"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-white font-medium text-sm transition disabled:opacity-50"
            >
              {status === "loading" ? "Joining..." : "Get Early Access"}
            </button>
          </form>
        )}

        {/* Fake player preview */}
        <div className="mt-16 max-w-lg mx-auto bg-card border border-card-border rounded-2xl p-4 animate-float">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shrink-0">
              <IconPlay />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="font-semibold text-sm truncate">Your Morning Briefing — May 15</p>
              <p className="text-xs text-muted">AI News · Reddit r/LocalLLaMA · 3 sources · 8 min</p>
              <div className="mt-2 h-1 bg-surface rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Pick Your Sources",
      desc: "Add RSS feeds, Reddit subs, YouTube channels, newsletters, or paste any URL. Build your perfect information diet.",
    },
    {
      num: "02",
      title: "AI Creates Your Briefing",
      desc: "Our AI scrapes, summarizes, and synthesizes the latest content into an intelligent audio briefing — with source citations.",
    },
    {
      num: "03",
      title: "Listen Anywhere",
      desc: "Play in our app, your favorite podcast app, or download for offline. Your briefing, your way, every day.",
    },
  ];
  return (
    <section id="how" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">How It Works</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-16">Three steps to hands-free knowledge</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.num} className="relative">
              <span className="text-6xl font-black text-card-border absolute -top-4 -left-2 select-none">{s.num}</span>
              <div className="relative pt-12">
                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-muted leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-surface/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">Features</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything you need to stay informed</h2>
        <p className="text-muted max-w-2xl mb-16">No more doomscrolling. No more 50 open tabs. BriefWave turns your information diet into something you can listen to.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="p-6 rounded-2xl bg-card border border-card-border hover:border-accent/40 transition group">
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4 group-hover:bg-accent/20 transition">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const rows = [
    ["Source types", "RSS, Reddit", "RSS, Reddit, YouTube, newsletters, Twitter, web, uploads"],
    ["AI quality", "Basic summary", "Multi-step reasoning with source citations"],
    ["Audio format", "Single narrator TTS", "Single narrator + Dual-host conversational mode"],
    ["Podcast app", "Manual add", "Native RSS feed — auto-appears in any app"],
    ["Scheduling", "One daily", "Multiple slots: morning, evening, weekly, custom"],
    ["Smart filtering", "Keyword only", "AI learns your preferences over time"],
    ["Follow-up Q&A", "No", "Ask follow-up questions about any story"],
    ["Voice options", "1–2 voices", "20+ voices, tone control, speed control"],
    ["Offline", "No", "Download any briefing"],
    ["Price", "$4.99/mo", "Free + $7.99/mo Pro"],
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">Why BriefWave</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-16">Built to be the best in class</h2>
        <div className="space-y-0">
          {/* Header */}
          <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 pb-4 border-b border-card-border text-sm font-semibold">
            <div>Feature</div>
            <div className="text-muted text-center">Traditional Apps</div>
            <div className="text-accent text-center">BriefWave</div>
          </div>
          {rows.map(([feature, old, ours]) => (
            <div key={feature} className="grid grid-cols-[1fr_1fr_1fr] gap-4 py-4 border-b border-card-border/50 text-sm">
              <div className="font-medium">{feature}</div>
              <div className="text-muted text-center">{old}</div>
              <div className="text-foreground text-center">{ours}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-surface/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">Testimonials</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-16">Loved by people on the go</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl bg-card border border-card-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-sm font-bold text-white">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">Pricing</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-16">Start free. Go Pro when you&apos;re hooked.</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Free */}
          <div className="p-8 rounded-2xl bg-card border border-card-border">
            <h3 className="text-lg font-semibold mb-1">Free</h3>
            <p className="text-sm text-muted mb-6">Get started and see what the hype is about</p>
            <p className="text-4xl font-bold mb-6">$0<span className="text-base font-normal text-muted">/mo</span></p>
            <ul className="space-y-3 text-sm text-muted">
              {[ "3 custom feeds", "5 briefings per month", "Standard AI narrator", "Web + PWA listening", "Text summaries included", "Community feeds"].map((item) => (
                <li key={item} className="flex items-start gap-2"><IconCheck />{item}</li>
              ))}
            </ul>
          </div>
          {/* Pro */}
          <div className="p-8 rounded-2xl bg-card border-2 border-accent relative">
            <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-accent text-white text-xs font-semibold">POPULAR</div>
            <h3 className="text-lg font-semibold mb-1">Pro</h3>
            <p className="text-sm text-muted mb-6">For power users who want it all</p>
            <p className="text-4xl font-bold mb-1">$7.99<span className="text-base font-normal text-muted">/mo</span></p>
            <p className="text-xs text-muted mb-6">or $69/year — save 28%</p>
            <ul className="space-y-3 text-sm text-muted">
              {["Unlimited feeds & sources", "Unlimited briefings", "Dual-host conversational mode", "Podcast app RSS feed", "Scheduled auto-briefings", "20+ premium voices + tone control", "Follow-up Q&A", "Offline downloads", "Smart filtering & personalization"].map((item) => (
                <li key={item} className="flex items-start gap-2"><IconCheck />{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section id="faq" className="py-24 sm:py-32 bg-surface/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">FAQ</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-16">Common questions</h2>
        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-card-border">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left"
              >
                <span className="font-medium pr-4">{faq.q}</span>
                <svg className={`w-5 h-5 text-muted shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              {openIndex === i && (
                <p className="pb-5 text-sm text-muted leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-card-border py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold mb-2">
              <span className="inline-block w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-violet-600" />
              BriefWave
            </div>
            <p className="text-sm text-muted max-w-xs">Your world, in audio. Personalized AI briefings for busy people.</p>
          </div>
          <div className="flex gap-12 text-sm text-muted">
            <div className="space-y-2">
              <p className="text-foreground font-medium">Product</p>
              <a href="#features" className="block hover:text-foreground transition">Features</a>
              <a href="#pricing" className="block hover:text-foreground transition">Pricing</a>
              <a href="#how" className="block hover:text-foreground transition">How It Works</a>
              <a href="#faq" className="block hover:text-foreground transition">FAQ</a>
            </div>
            <div className="space-y-2">
              <p className="text-foreground font-medium">Company</p>
              <a href="#" className="block hover:text-foreground transition">Blog</a>
              <a href="#" className="block hover:text-foreground transition">Privacy</a>
              <a href="#" className="block hover:text-foreground transition">Terms</a>
              <a href="#" className="block hover:text-foreground transition">Contact</a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-card-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} BriefWave. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition">Twitter</a>
            <a href="#" className="hover:text-foreground transition">GitHub</a>
            <a href="#" className="hover:text-foreground transition">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ───────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Comparison />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
