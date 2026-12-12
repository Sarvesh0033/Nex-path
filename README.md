# Nex-Path — AI Career Preparation & Readiness Platform

**Nex-Path** is a full-stack, AI-powered career readiness platform built with **Next.js App Router**, **PostgreSQL**, **Prisma ORM**, **Clerk**, **Inngest**, and the **Google Gemini API**. It guides job seekers from career onboarding through real-time industry analytics, AI-generated mock technical interviews, ATS-friendly resume creation, and tailored cover letter generation in one unified workflow.

---

## Key Features

- **Personalized Career Onboarding:** Captures user industry, specialization, years of experience, technical skills, and professional bio to tailor all downstream AI outputs.
- **Automated Industry Insights Dashboard:** Displays market outlook, growth rates, demand levels, top in-demand skills, and role-based salary range charts (Min, Median, Max) powered by Recharts and refreshed automatically every week via **Inngest** background cron jobs.
- **AI Mock Interview Prep:** Generates 10 industry- and skill-specific multiple-choice questions per session, grades responses, provides AI-driven improvement tips for missed questions, and tracks historical quiz scores over time.
- **AI Resume Builder & PDF Export:** Offers both structured form inputs and a live Markdown editor/preview (`@uiw/react-md-editor`), one-click AI description enhancement, and client-side PDF export (`html2pdf.js`).
- **AI Cover Letter Generator:** Generates job-specific Markdown cover letters by combining the user's saved profile with target company details and job descriptions, complete with preview and management views.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js (App Router), React, Tailwind CSS, Shadcn UI, Lucide Icons, Recharts |
| **Backend** | Next.js Server Actions, Next.js Route Handlers |
| **Database & ORM** | PostgreSQL, Prisma ORM |
| **Authentication** | Clerk (`@clerk/nextjs`) + Route Middleware |
| **AI & Background Jobs** | Google Gemini API (`@google/generative-ai`), Inngest (`inngest`) |
| **Forms & Utilities** | React Hook Form, Zod, `@uiw/react-md-editor`, `html2pdf.js`, `date-fns`, Sonner |

---

## Project Architecture

```text
nex-path/
├── actions/                  # Server Actions (user, dashboard, interview, resume, cover-letter)
├── app/
│   ├── (auth)/               # Clerk sign-in & sign-up catch-all routes
│   ├── (main)/               # Protected workspace routes
│   │   ├── onboarding/       # Career profile setup
│   │   ├── dashboard/        # Industry insights & Recharts salary analytics
│   │   ├── interview/        # Mock quiz runner, scorecards & performance charts
│   │   ├── resume/           # Interactive Markdown resume builder & PDF export
│   │   └── ai-cover-letter/  # Cover letter list, generator & dynamic [id] preview
│   ├── api/inngest/          # HTTP webhook endpoint for Inngest cron jobs
│   ├── lib/                  # Zod validation schemas & Markdown formatting helpers
│   ├── globals.css           # Tailwind CSS & Shadcn theme variables
│   ├── layout.js             # Root layout with ClerkProvider, ThemeProvider & Toaster
│   └── page.js               # Public landing page
├── components/               # Global Header, Hero section & Shadcn UI primitives
├── data/                     # Static datasets (industries, features, FAQs, testimonials)
├── hooks/                    # Custom useFetch hook for async Server Actions
├── lib/
│   ├── inngest/              # Inngest client & weekly industry insights cron function
│   ├── checkUser.js          # Lazy Clerk-to-PostgreSQL user sync helper
│   └── prisma.js             # Singleton Prisma Client instance
├── prisma/
│   ├── migrations/           # Versioned PostgreSQL migrations
│   └── schema.prisma         # Database models (User, IndustryInsight, Assessment, Resume, CoverLetter)
└── middleware.js             # Clerk route protection middleware
