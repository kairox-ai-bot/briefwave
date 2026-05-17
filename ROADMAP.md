# BriefWave — Project Roadmap

## Brand
- **Name:** BriefWave
- **Tagline:** Your World, In Audio
- **Domain:** briefwaveapp.com ($10-12/yr, available) — buy once we validate
- **Repo:** https://github.com/kairox-ai-bot/briefwave
- **Colors:** Dark (#0A0A0F), Blue accent (#3B82F6), Violet gradient, White text
- **Font:** Inter

## Tech Stack
| Layer | Choice | Rationale |
|-------|--------|-----------|
| Frontend | Next.js 15 (App Router) + Tailwind | Fast, SSR, great DX |
| Backend | Next.js API routes (serverless) | No separate server |
| Database | Supabase (Postgres + Auth + Storage) | Free tier, scalable |
| AI Summaries | OpenAI GPT-4.1 | Best reasoning quality |
| TTS | ElevenLabs (primary) + OpenAI TTS (fallback) | Highest quality voices |
| RSS Parsing | custom parser + Jina Reader | Reliable ingestion |
| Payments | Stripe | Industry standard |
| Hosting | Vercel (free → Pro) | Zero-config deploys |
| Analytics | PostHog | Free tier: 1M events/mo |
| Email | Resend (transactional) | Free: 100/day |
| Monitoring | Sentry | Error tracking |

## Monthly Cost Estimate (0-100 users)
- Vercel: $0
- Supabase: $0
- OpenAI API: ~$20-50
- ElevenLabs: $5-22
- Stripe: $0 (pay per transaction)
- PostHog: $0
- **Total: ~$25-75/mo**

## Phase 1: Foundation (Day 0-2) ✅ IN PROGRESS
- [x] Brand name + domain research
- [x] GitHub repo created
- [x] Landing page (hero, features, pricing, FAQ, testimonials, comparison)
- [x] Email waitlist API (stub)
- [x] Mobile-responsive dark theme
- [ ] Register domain (briefwaveapp.com)
- [ ] Vercel deployment
- [ ] Professional email setup
- [ ] Social accounts (@BriefWaveApp)

## Phase 2: Core MVP (Day 3-7)
- [ ] Supabase project setup (auth, DB schema, storage)
- [ ] User authentication (email + Google OAuth)
- [ ] Onboarding wizard ("What do you care about?")
- [ ] RSS feed ingestion engine
- [ ] Reddit subreddit ingestion
- [ ] Web URL / article ingestion
- [ ] AI summarization pipeline (OpenAI GPT-4.1)
- [ ] TTS audio generation (ElevenLabs)
- [ ] Basic audio player UI (play/pause/speed/progress)
- [ ] Feed builder UI (add/remove/reorder sources)

## Phase 3: Product Polish (Day 8-14)
- [ ] YouTube transcript extraction
- [ ] Newsletter/Substack ingestion
- [ ] Stripe integration (Free + Pro)
- [ ] Daily scheduled briefing engine (cron)
- [ ] PWA manifest + offline support + download
- [ ] Podcast RSS feed output (appears in Apple Podcasts/Spotify)
- [ ] Dual-host conversational mode (MVP)
- [ ] Push notifications for new briefings
- [ ] Mobile polish (must feel native)

## Phase 4: Launch (Day 15-21)
- [ ] Product Hunt launch
- [ ] Hacker News Show HN
- [ ] Reddit posts (r/SideProject, r/podcasts, r/productivity)
- [ ] X/Twitter account + daily content
- [ ] LinkedIn articles
- [ ] TikTok demo videos
- [ ] "BriefWave Daily" free curated public feed

## Phase 5: Scale & Differentiate (Day 22-30)
- [ ] Follow-up Q&A mode
- [ ] Smart prioritization (learning preferences)
- [ ] Collaborative feeds / feed marketplace
- [ ] Multi-language support
- [ ] CarPlay / Android Auto
- [ ] Voice cloning (consent flow)
- [ ] Enterprise/white-label exploration
- [ ] SEO content strategy
- [ ] Native mobile app planning (Expo/React Native)

## Database Schema (Planned)

### users
- id (uuid, PK)
- email (text, unique)
- display_name (text)
- plan (enum: free, pro)
- stripe_customer_id (text, nullable)
- created_at (timestamptz)

### feeds
- id (uuid, PK)
- user_id (uuid, FK → users)
- name (text)
- created_at (timestamptz)

### sources
- id (uuid, PK)
- feed_id (uuid, FK → feeds)
- type (enum: rss, reddit, youtube, url, newsletter)
- url (text)
- config (jsonb)
- last_fetched (timestamptz, nullable)

### briefings
- id (uuid, PK)
- feed_id (uuid, FK → feeds)
- audio_url (text)
- duration_seconds (int)
- script_text (text)
- format (enum: single, dual_host)
- created_at (timestamptz)

## Competitive Positioning
- vs CustomPod: Better AI, more sources, dual-host mode, podcast app native
- vs NotebookLM: Recurring/scheduled, custom feeds, podcast RSS output
- vs Speechify: Content intelligence (not just TTS), feed aggregation, $7.99 vs $29
- vs Perplexity: Dedicated audio-first, custom feeds, podcast habit

## Available Domains
- briefwave.ai ✅ available ($70-100/yr)
- briefwave.io ✅ available ($30-40/yr)
- briefwaveapp.com ✅ available ($10-12/yr) ← recommended first purchase
- getbriefwave.com ✅ available ($10-12/yr)
