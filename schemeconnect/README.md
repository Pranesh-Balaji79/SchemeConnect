# SchemeConnect (தமிழ்நாடு மாணவ நலத் திட்டம்)

> **Discover. Understand. Connect.**  
> *A modern full-stack web platform helping students in Tamil Nadu discover government scholarships, educational assistance, financial support, and student welfare schemes.*

---

## 🌟 Key Features

1. **Fixed Responsive Bottom Navigation with Centered ConnectAI Dock**
   - **Desktop:** Centered, floating elevated navigation dock (`Home | Explore | Eligibility | ✨ ConnectAI | Saved | Profile`).
   - **Mobile / Tablet:** Fixed bottom navigation bar optimized for touch with safe-area support.
   - **ConnectAI Center Button:** Prominent circular/pill styling with emerald glow, sparkle indicator, hover scaling, and active state.

2. **ConnectAI Bilingual Intelligent Assistant**
   - **Multilingual:** Full native support for **English** and **Tamil (தமிழ்)** with session persistence.
   - **Speech & Voice:** Browser Web Speech API recognition (English + Tamil input) and Speech Synthesis voice output.
   - **Database Grounded:** Strictly grounded on the SchemeConnect database to eliminate hallucinations.
   - **Action-Oriented Intent System:** Recognizes natural requests (`SEARCH_SCHEMES`, `CHECK_ELIGIBILITY`, `SAVE_SCHEME`, `TRACK_APPLICATION`, `SHOW_DEADLINES`, `SHOW_DOCUMENTS`, etc.) and renders rich interactive UI action buttons (`[View Scheme]`, `[Check Eligibility]`, `[Save Scheme]`, `[Track Application]`, `[Official Website]`).
   - **Context-Aware:** Direct integration from any scheme page ("Ask ConnectAI about this Scheme").

3. **Deterministic Eligibility Engine**
   - 100% rule-based evaluation based on official Tamil Nadu Government criteria:
     - Education level & course
     - 6th to 12th Government school background
     - Family income threshold
     - Community category (OC, BC, BCM, MBC, DNC, SC, SCA, ST)
     - First-generation graduate status
     - Benchmark disability (UDID >= 40%)
   - Transparent scoring breakdown showing **Matched criteria (✓)**, **Missing details**, and **Verification notes**.

4. **Scheme Catalog & Discovery**
   - Comprehensive seed dataset with verified Tamil Nadu & Central schemes:
     - *Moovalur Ramamirtham Ammaiyar Pudhumai Penn Scheme* (₹1,000/mo)
     - *Tamil Pudhalvan Scheme* (₹1,000/mo)
     - *7.5% Government School Student Horizontal Reservation Scheme* (100% Free College + Hostel)
     - *First Generation Graduate Tuition Fee Concession*
     - *Post-Matric Scholarship for SC/ST/SCC*
     - *BC/MBC/DNC Welfare Scholarship & Free Hostels*
     - *AICTE Pragati Scholarship for Girls* (₹50,000/yr)
     - *Chief Minister Research Fellowship (CMRF)* (₹25,000/mo)
     - *Free Laptop Scheme, NMMS, Disability Grants, etc.*
   - Real-time search, multi-faceted filtering, and sorting (Relevance, Deadline, Most Popular, Benefit Amount).

5. **Saved Schemes & Application Progress Tracker**
   - Bookmark favorite scholarships.
   - Track application stages: `Interested` → `Planning to Apply` → `Documents Preparing` → `Applied` → `Under Review` → `Approved`.
   - Add personal document checklists and notes per scheme.

6. **Student Profile & Preferences**
   - Profile completion score meter.
   - Socio-economic and academic preferences synchronized with eligibility checking.

7. **Government Administration Dashboard**
   - Real-time metrics: Total Schemes, Active Portals, Expiring Soon, Student Discoveries.
   - Scheme CRUD modal, deadline editor, and verification status manager.

8. **Design & Theming**
   - Professional White + Dark Green palette (`#064E3B`, `#047857`, `#10B981`, `#F8FAFC`).
   - True application-wide Light & Dark mode support.

---

## 🛠️ Technology Stack

- **Framework:** Next.js (App Router, TypeScript, React 19)
- **Styling:** Tailwind CSS, shadcn/ui design patterns, Lucide Icons
- **Database & Auth:** Supabase PostgreSQL with Row Level Security (RLS) policies
- **AI & Intent Engine:** Deterministic intent parser & LLM abstraction layer with bilingual prompt templates
- **Voice:** HTML5 Web Speech API (Recognition + Synthesis)
- **Deployment:** Vercel

---

## 🚀 Getting Started

### 1. Installation

```bash
cd schemeconnect
npm install
```

### 2. Environment Variables

Create `.env.local` using `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

AI_API_KEY=your-ai-key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

*(Note: SchemeConnect includes a complete in-memory fallback store so it runs instantly out-of-the-box even without active cloud API keys.)*

### 3. Database Migration

Run `scripts/migrate.sql` inside your Supabase SQL editor to create all required tables (`profiles`, `student_profiles`, `schemes`, `saved_schemes`, `scheme_applications`, `notifications`, `chat_history`) with complete Row Level Security (RLS).

### 4. Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build

```bash
npm run build
npm run start
```
