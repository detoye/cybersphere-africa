# Cybersphere Africa Website Design Spec

## [S1] Problem Statement
Build a modern, clean business website for Cybersphere Africa - a tech company offering software development, cybersecurity, training, and other digital solutions. The site needs 8 pages with full backend functionality including contact forms, user authentication, and database storage.

## [S2] Solution Overview
**Tech Stack:**
- **Frontend:** Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend:** Firebase (Authentication, Firestore Database, Cloud Functions)
- **Hosting:** Netlify with custom domain (cybersphereafrica.com)
- **Forms:** Netlify Forms for contact submissions
- **Email:** Firebase Cloud Functions + SendGrid for email notifications

**Key Features:**
1. **8-page website** with clean, modern design
2. **Responsive layout** for mobile/desktop
3. **Contact forms** with email notifications
4. **User authentication** for training academy portal
5. **Database** for storing inquiries, training registrations
6. **SEO optimization** with meta tags, structured data
7. **Performance** with image optimization, lazy loading

## [S3] Architecture
```
┌─────────────────────────────────────────┐
│              Netlify CDN                │
│         (Static Assets + HTML)          │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│           Next.js Frontend              │
│    (React, Tailwind, Client-side)       │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         Firebase Backend                │
│  ┌─────────────┐  ┌─────────────────┐  │
│  │   Auth      │  │   Firestore     │  │
│  │ (Users)     │  │ (Data Storage)  │  │
│  └─────────────┘  └─────────────────┘  │
│  ┌─────────────────────────────────┐   │
│  │   Cloud Functions               │   │
│  │ (Email, API endpoints)          │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## [S4] Page Structure
1. **Home** - Hero, services overview, trust bar, CTA
2. **About** - Company story, mission/vision, values
3. **Services** - 8 detailed service pages
4. **Industries** - Sector-specific solutions
5. **How We Work** - Process methodology
6. **Training Academy** - Courses, corporate training
7. **Contact** - Form, map, contact info
8. **FAQ** - Common questions

## [S5] Backend Integration
- **Contact Forms:** Netlify Forms → Firebase Cloud Function → SendGrid email
- **User Auth:** Firebase Authentication (email/password, Google sign-in)
- **Database:** Firestore collections:
  - `inquiries` - Contact form submissions
  - `training-registrations` - Training signups
  - `users` - User profiles (optional)
- **Email:** SendGrid transactional emails (contact confirmations, training confirmations)

## [S6] Performance & SEO
- Image optimization with Next.js Image component
- Static generation for most pages
- SEO meta tags from your document
- Structured data for rich snippets
- Fast loading with Netlify CDN

## [S7] Implementation Phases
1. **Phase 1:** Project setup, core layout, home page
2. **Phase 2:** About, Services, Industries pages
3. **Phase 3:** How We Work, Training Academy, Contact, FAQ
4. **Phase 4:** Backend integration (Firebase, forms, auth)
5. **Phase 5:** SEO optimization, performance tuning, deployment

## [S8] Design Tokens
**Color Palette (from logo):**
- **Primary Green:** #538349 (Logo green)
- **Dark Gray/Black:** #2c2c2c (Logo text)
- **White:** #ffffff (Background)

**Extended Palette:**
- **Primary:** #538349 (Green from logo)
- **Primary Light:** #6b9c5e (Lighter green for hover states)
- **Primary Dark:** #3d6235 (Darker green for active states)
- **Secondary:** #2c2c2c (Dark gray from logo)
- **Accent:** #f0f7ed (Light green tint for backgrounds)
- **Text:** #1a1a1a (Near-black for body text)
- **Text Light:** #666666 (Gray for secondary text)
- **Background:** #ffffff (White)
- **Background Alt:** #f8faf7 (Very light green tint)

**Typography:**
- **Headings:** Plus Jakarta Sans (Bold, 700)
- **Body:** Inter (Regular, 400)
- **Font Sizes:** 16px base, 14px small, 18px large, 24px h3, 32px h2, 48px h1

**Spacing:**
- **Base Unit:** 4px
- **Spacing Scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96px

**Border Radius:**
- **Small:** 4px (buttons, inputs)
- **Medium:** 8px (cards)
- **Large:** 12px (modals, large cards)

## [S9] Success Criteria
1. All 8 pages implemented with responsive design
2. Contact forms functional with email notifications
3. User authentication working for training portal
4. Lighthouse score > 90 for performance
5. SEO meta tags implemented for all pages
6. Deployed to Netlify with custom domain