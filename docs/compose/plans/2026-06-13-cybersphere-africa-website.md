# Cybersphere Africa Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use compose:subagent (recommended) or compose:execute to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a modern, clean business website for Cybersphere Africa with 8 pages, contact forms, user authentication, and database storage.

**Architecture:** Next.js 14 with App Router, Tailwind CSS, Firebase backend, Netlify hosting. Static generation for content pages, server-side rendering for dynamic content.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, Firebase (Auth, Firestore, Cloud Functions), Netlify, SendGrid

---

## File Structure

```
cybersphere-africa/
├── public/
│   ├── images/
│   │   ├── logo.png
│   │   ├── hero-bg.jpg
│   │   └── services/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (Home)
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── industries/
│   │   │   └── page.tsx
│   │   ├── how-we-work/
│   │   │   └── page.tsx
│   │   ├── training/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── faq/
│   │   │   └── page.tsx
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── ServicesOverview.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   └── CTASection.tsx
│   │   ├── shared/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   └── ContactForm.tsx
│   │   └── icons/
│   │       └── index.tsx
│   ├── lib/
│   │   ├── firebase.ts
│   │   ├── constants.ts
│   │   └── utils.ts
│   └── styles/
│       └── globals.css
├── tailwind.config.ts
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## Task 1: Project Setup & Configuration

**Covers:** [S2, S8]

**Files:**
- Create: `package.json`
- Create: `next.config.js`
- Create: `tailwind.config.ts`
- Create: `tsconfig.json`
- Create: `src/styles/globals.css`

- [ ] **Step 1: Initialize Next.js project**

```bash
npx create-next-app@latest cybersphere-africa --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

- [ ] **Step 2: Install dependencies**

```bash
cd cybersphere-africa
npm install firebase sendgrid @sendgrid/mail
npm install -D @types/node
```

- [ ] **Step 3: Configure Tailwind with custom colors**

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#538349',
          light: '#6b9c5e',
          dark: '#3d6235',
        },
        secondary: {
          DEFAULT: '#2c2c2c',
        },
        accent: {
          DEFAULT: '#f0f7ed',
        },
      },
      fontFamily: {
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
```

- [ ] **Step 4: Configure global styles**

```css
/* src/styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

body {
  font-family: 'Inter', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Plus Jakarta Sans', sans-serif;
}
```

- [ ] **Step 5: Create Firebase configuration**

```typescript
// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
```

- [ ] **Step 6: Create environment variables template**

```bash
# .env.local
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
SENDGRID_API_KEY=
SENDGRID_FROM_EMAIL=
```

- [ ] **Step 7: Commit initial setup**

```bash
git add .
git commit -m "feat: initialize Next.js project with Tailwind and Firebase"
```

---

## Task 2: Layout Components (Header, Footer, Navigation)

**Covers:** [S4, S8]

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/Navigation.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create Header component**

```tsx
// src/components/layout/Header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navigation from './Navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary">CyberSphere</span>
            <span className="text-2xl font-bold text-secondary ml-1">Africa</span>
          </Link>
          
          <div className="hidden md:block">
            <Navigation />
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <Navigation mobile />
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 2: Create Navigation component**

```tsx
// src/components/layout/Navigation.tsx
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/training', label: 'Training Academy' },
  { href: '/contact', label: 'Contact' },
];

interface NavigationProps {
  mobile?: boolean;
}

export default function Navigation({ mobile = false }: NavigationProps) {
  return (
    <nav className={mobile ? 'px-4 py-2' : ''}>
      <ul className={`flex ${mobile ? 'flex-col space-y-2' : 'space-x-8'}`}>
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-secondary hover:text-primary font-medium transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 3: Create Footer component**

```tsx
// src/components/layout/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-primary">CyberSphere</span> Africa
            </h3>
            <p className="text-gray-400 text-sm">
              Digital solutions company and software development arm of Global Summit Technologies.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary">Services</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/services/custom-software" className="hover:text-primary">Software Development</Link></li>
              <li><Link href="/services/mobile-web" className="hover:text-primary">Mobile & Web Apps</Link></li>
              <li><Link href="/services/cybersecurity" className="hover:text-primary">Cybersecurity</Link></li>
              <li><Link href="/training" className="hover:text-primary">Training Academy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Lagos, Nigeria</li>
              <li>+234 XXX XXX XXXX</li>
              <li>hello@cybersphereafrica.com</li>
              <li>www.cybersphereafrica.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 Cybersphere Africa. All rights reserved. A subsidiary of Global Summit Technologies.</p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Update root layout**

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cybersphere Africa | Digital Solutions for Real-World Problems',
  description: 'From cutting-edge software and mobile apps to cybersecurity, hardware infrastructure, and professional digital training.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Test layout renders**

```bash
npm run dev
```

Open http://localhost:3000 - should see header and footer.

- [ ] **Step 6: Commit layout components**

```bash
git add .
git commit -m "feat: add header, navigation, and footer components"
```

---

## Task 3: Home Page

**Covers:** [S4]

**Files:**
- Create: `src/app/page.tsx`
- Create: `src/components/home/Hero.tsx`
- Create: `src/components/home/ServicesOverview.tsx`
- Create: `src/components/home/TrustBar.tsx`
- Create: `src/components/home/CTASection.tsx`

- [ ] **Step 1: Create Hero component**

```tsx
// src/components/home/Hero.tsx
export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Powering Africa's Digital Future — One Solution at a Time.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8">
            From cutting-edge software and mobile apps to cybersecurity, hardware infrastructure, and professional digital training — Cybersphere Africa delivers end-to-end technology solutions built for Nigerian businesses and African enterprises ready to lead in the digital economy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/services"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
            >
              Our Services
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors text-center"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create ServicesOverview component**

```tsx
// src/components/home/ServicesOverview.tsx
import Link from 'next/link';

const services = [
  {
    title: 'Custom Software Development',
    description: 'Tailored solutions for your exact workflows and goals.',
    icon: '💻',
  },
  {
    title: 'Mobile & Web Applications',
    description: 'Beautiful, fast apps that connect your brand to your audience.',
    icon: '📱',
  },
  {
    title: 'Cybersecurity Services',
    description: 'Protect your business from cyber threats and data breaches.',
    icon: '🔒',
  },
  {
    title: 'Training & Capacity Building',
    description: 'World-class technology education for individuals and teams.',
    icon: '📚',
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">What We Do</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Cybersphere Africa is a full-spectrum digital solutions company. Whether you are a startup building your first product or an enterprise modernising your operations, we have the technology and talent to take you further.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-secondary mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create TrustBar component**

```tsx
// src/components/home/TrustBar.tsx
export default function TrustBar() {
  return (
    <section className="py-8 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-600">
          Trusted by businesses, government agencies, and institutions across Nigeria and Africa.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create CTASection component**

```tsx
// src/components/home/CTASection.tsx
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Transform Your Business?
        </h2>
        <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
          Let's discuss how Cybersphere Africa can help you achieve your digital goals.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Contact Us Today
        </Link>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create Home page**

```tsx
// src/app/page.tsx
import Hero from '@/components/home/Hero';
import TrustBar from '@/components/home/TrustBar';
import ServicesOverview from '@/components/home/ServicesOverview';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <CTASection />
    </>
  );
}
```

- [ ] **Step 6: Test Home page**

```bash
npm run dev
```

Verify home page displays correctly with all sections.

- [ ] **Step 7: Commit Home page**

```bash
git add .
git commit -m "feat: add home page with hero, services overview, and CTA"
```

---

## Task 4: About Page

**Covers:** [S4]

**Files:**
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: Create About page**

```tsx
// src/app/about/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Cybersphere Africa',
  description: 'Technology With Purpose. Innovation With Roots.',
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Cybersphere Africa</h1>
          <p className="text-xl text-gray-200">Technology With Purpose. Innovation With Roots.</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-secondary mb-6">Who We Are</h2>
              <p className="text-gray-600 mb-4">
                Born out of a recognition that Africa's digital transformation needs homegrown champions, Cybersphere Africa was established to bridge the gap between world-class technology and Africa's real-world challenges. We are not merely a technology vendor — we are a technology partner deeply invested in the growth of businesses, institutions, and communities across the continent.
              </p>
              <p className="text-gray-600 mb-4">
                Operating under the umbrella of Global Summit Technologies, we combine the institutional depth and proven track record of our parent company with the agility and innovation-first mindset of a focused digital solutions firm. Together, we represent over 20 years of technology delivery excellence across Nigeria and beyond.
              </p>
              <p className="text-gray-600">
                Headquartered in Nigeria, we serve clients ranging from emerging startups and SMEs to multinational corporations, government agencies, educational institutions, and NGOs — providing the tools, systems, and skills they need to compete in an increasingly digital world.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-2">20+</div>
                <div className="text-gray-600">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold text-secondary mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To empower African businesses and institutions with world-class technology solutions that drive growth, efficiency, and competitiveness in the digital economy.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold text-secondary mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be Africa's leading digital solutions partner, recognized for innovation, reliability, and commitment to continental transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary mb-8 text-center">Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Innovation', description: 'We constantly push boundaries to deliver cutting-edge solutions.' },
              { title: 'Excellence', description: 'We maintain the highest standards in everything we do.' },
              { title: 'Integrity', description: 'We build trust through transparency and ethical practices.' },
            ].map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-primary">✦</span>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Test About page**

```bash
npm run dev
```

Navigate to http://localhost:3000/about and verify content displays.

- [ ] **Step 3: Commit About page**

```bash
git add .
git commit -m "feat: add about page with company story, mission, and values"
```

---

## Task 5: Services Page

**Covers:** [S4]

**Files:**
- Create: `src/app/services/page.tsx`
- Create: `src/app/services/[slug]/page.tsx`
- Create: `src/lib/constants.ts`

- [ ] **Step 1: Create services constants**

```typescript
// src/lib/constants.ts
export const services = [
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    description: 'Technology should work for your business — not the other way around.',
    features: [
      'Enterprise Resource Planning (ERP) and Management Information Systems (MIS)',
      'Business process automation software and workflow tools',
      'Custom CRM (Customer Relationship Management) platforms',
      'Backend systems, APIs, and microservices architectures',
      'Database design, management, and optimisation',
      'Legacy system modernisation and migration',
      'Third-party software integration and API bridging',
      'IoT (Internet of Things) software and device-connected applications',
    ],
    techStack: ['Python', 'JavaScript/TypeScript', 'Node.js', 'React', 'Next.js', 'Dart/Flutter', 'Java', 'PHP'],
  },
  {
    slug: 'mobile-web',
    title: 'Mobile & Web Application Development',
    description: 'Your users are on mobile. Your clients are on the web.',
    features: [
      'Native Android and iOS application development',
      'Cross-platform mobile apps (Flutter, React Native)',
      'Mobile app UI/UX design with user-centred principles',
      'App Store and Play Store submission and optimisation',
      'Corporate websites and branded landing pages',
      'E-commerce platforms with full payment integration',
      'Progressive Web Apps (PWAs)',
      'Search Engine Optimisation (SEO)',
    ],
    techStack: ['Flutter', 'React Native', 'React', 'Next.js', 'Node.js'],
  },
  {
    slug: 'saas',
    title: 'SaaS Product Development',
    description: 'Software-as-a-Service is one of the most powerful business models.',
    features: [
      'Multi-tenant SaaS architecture design and build',
      'Subscription management and billing integration',
      'Role-based access control (RBAC)',
      'Cloud-native deployment on scalable infrastructure',
      'Real-time features using WebSockets',
      'Admin dashboards and analytics',
      'SaaS product strategy and MVP scoping',
    ],
    techStack: ['Firebase', 'Supabase', 'AWS', 'GCP', 'React', 'Next.js'],
  },
  {
    slug: 'office-setup',
    title: 'Professional Office Technology Setup',
    description: 'A well-configured office is a productive office.',
    features: [
      'Office network design and Wi-Fi infrastructure',
      'Server room planning and setup',
      'Workstation procurement and configuration',
      'Cloud workspace setup (Microsoft 365, Google Workspace)',
      'CCTV and access control systems',
      'VOIP and unified communications',
      'IT policy development',
    ],
    techStack: ['Microsoft 365', 'Google Workspace', 'VMware', 'Hyper-V'],
  },
  {
    slug: 'hardware',
    title: 'Hardware Procurement & Setup',
    description: 'The right hardware is the backbone of your digital operations.',
    features: [
      'Desktop computers, laptops, workstations',
      'Servers (rack-mounted, tower, blade)',
      'Networking equipment (routers, switches, firewalls)',
      'Biometric attendance devices',
      'UPS and power management',
      'Printers and scanners',
      'POS hardware and barcode systems',
      'Audio-visual equipment',
    ],
    techStack: ['Dell', 'HP', 'Lenovo', 'Cisco', 'Fortinet'],
  },
  {
    slug: 'software-config',
    title: 'Software Setup & Configuration',
    description: 'Great software is only valuable when properly deployed.',
    features: [
      'Operating systems (Windows Server, Ubuntu/Linux, macOS)',
      'ERP platforms (Odoo, SAP Business One)',
      'Accounting software (QuickBooks, Sage, Zoho Books)',
      'CRM tools (Zoho CRM, HubSpot, Freshdesk)',
      'Productivity suites (Microsoft 365, Google Workspace)',
      'Database management systems',
      'Virtualisation platforms (VMware, Hyper-V, Proxmox)',
      'Custom software integration',
    ],
    techStack: ['Windows Server', 'Ubuntu', 'Odoo', 'SAP', 'QuickBooks'],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity Services',
    description: 'Cyber threats are not a future problem — they are happening right now.',
    features: [
      'Vulnerability assessment and penetration testing (VAPT)',
      'Security audit and compliance review',
      'Firewall deployment and management',
      'Endpoint detection and response (EDR)',
      'Email security and phishing protection',
      'Security Information and Event Management (SIEM)',
      'Data backup and disaster recovery',
      'Security awareness training',
      'Incident response and forensics',
    ],
    techStack: ['Fortinet', 'Palo Alto', 'CrowdStrike', 'Splunk'],
  },
  {
    slug: 'training',
    title: 'Training & Capacity Building',
    description: 'Technology tools are only as powerful as the people using them.',
    features: [
      'Software Development training',
      'Cybersecurity training',
      'Data Analysis and Business Intelligence',
      'Cloud Computing training',
      'UI/UX Design training',
      'Office Productivity training',
      'IT Support training',
      'Digital Marketing training',
      'Corporate training programmes',
    ],
    techStack: ['Various platforms and tools'],
  },
];
```

- [ ] **Step 2: Create Services listing page**

```tsx
// src/app/services/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Our Services | Cybersphere Africa',
  description: 'Comprehensive Digital Solutions, Under One Roof.',
};

export default function Services() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-200">Comprehensive Digital Solutions, Under One Roof.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl font-bold text-primary">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-secondary mb-2">{service.title}</h2>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Create individual service page**

```tsx
// src/app/services/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services } from '@/lib/constants';

interface ServicePageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: 'Service Not Found' };
  
  return {
    title: `${service.title} | Cybersphere Africa`,
    description: service.description,
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find((s) => s.slug === params.slug);
  
  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="text-gray-300 hover:text-white mb-4 inline-block">
            ← Back to Services
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
          <p className="text-xl text-gray-200">{service.description}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-secondary mb-6">What We Offer</h2>
              <ul className="space-y-4">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-xl font-bold text-secondary mb-4">Technology Stack</h3>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech, index) => (
                  <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="block w-full bg-primary text-white text-center py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 4: Test Services pages**

```bash
npm run dev
```

Navigate to http://localhost:3000/services and verify all services list. Click on individual services to verify detail pages.

- [ ] **Step 5: Commit Services pages**

```bash
git add .
git commit -m "feat: add services listing and individual service pages"
```

---

## Task 6: Industries, How We Work, Training, FAQ Pages

**Covers:** [S4]

**Files:**
- Create: `src/app/industries/page.tsx`
- Create: `src/app/how-we-work/page.tsx`
- Create: `src/app/training/page.tsx`
- Create: `src/app/faq/page.tsx`

- [ ] **Step 1: Create Industries page**

```tsx
// src/app/industries/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industries We Serve | Cybersphere Africa',
  description: 'Technology Solutions Across Every Sector.',
};

const industries = [
  { name: 'Banking & Finance', description: 'Secure, compliant solutions for financial institutions.' },
  { name: 'Healthcare', description: 'Digital health systems and patient management.' },
  { name: 'Education', description: 'E-learning platforms and school management systems.' },
  { name: 'Government', description: 'E-government solutions and public sector digitization.' },
  { name: 'Manufacturing', description: 'Automation and IoT solutions for production.' },
  { name: 'Retail & E-commerce', description: 'Point-of-sale systems and online stores.' },
  { name: 'Telecommunications', description: 'Network management and customer platforms.' },
  { name: 'Oil & Gas', description: 'Asset management and operational technology.' },
];

export default function Industries() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Who We Serve</h1>
          <p className="text-xl text-gray-200">Technology Solutions Across Every Sector.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-600 text-lg mb-12 max-w-3xl">
            Our experience spans the full breadth of Nigeria's economy. Whatever your sector, we understand its unique regulatory, operational, and technology challenges — and we know how to solve them.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:border-primary/30 transition-colors">
                <h3 className="text-xl font-bold text-secondary mb-2">{industry.name}</h3>
                <p className="text-gray-600 text-sm">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create How We Work page**

```tsx
// src/app/how-we-work/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How We Work | Cybersphere Africa',
  description: 'A Process Built on Clarity, Collaboration, and Delivery.',
};

const steps = [
  {
    number: '01',
    title: 'Discovery & Consultation',
    description: 'We begin with a thorough understanding of your business needs, challenges, and objectives.',
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description: 'We develop a comprehensive roadmap with clear milestones, timelines, and deliverables.',
  },
  {
    number: '03',
    title: 'Design & Prototyping',
    description: 'Our designers create intuitive interfaces and experiences that your users will love.',
  },
  {
    number: '04',
    title: 'Development & Testing',
    description: 'Agile development with continuous testing to ensure quality at every stage.',
  },
  {
    number: '05',
    title: 'Deployment & Launch',
    description: 'Smooth deployment with minimal disruption to your operations.',
  },
  {
    number: '06',
    title: 'Support & Maintenance',
    description: 'Ongoing support and maintenance to keep your systems running optimally.',
  },
];

export default function HowWeWork() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h1>
          <p className="text-xl text-gray-200">A Process Built on Clarity, Collaboration, and Delivery.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-600 text-lg mb-12 max-w-3xl">
            We follow a structured, client-inclusive methodology that keeps you informed and in control at every stage — from the first conversation to post-launch support.
          </p>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">{step.number}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-secondary mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Create Training Academy page**

```tsx
// src/app/training/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Training Academy | Cybersphere Africa',
  description: "Empowering Africa's Digital Workforce — One Skill at a Time.",
};

const programmes = [
  { name: 'Software Development', duration: '12 weeks', format: 'Virtual/In-person' },
  { name: 'Cybersecurity', duration: '10 weeks', format: 'Virtual/In-person' },
  { name: 'Data Analysis', duration: '8 weeks', format: 'Virtual/In-person' },
  { name: 'Cloud Computing', duration: '8 weeks', format: 'Virtual/In-person' },
  { name: 'UI/UX Design', duration: '10 weeks', format: 'Virtual/In-person' },
  { name: 'Digital Marketing', duration: '6 weeks', format: 'Virtual/In-person' },
];

export default function Training() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Training Academy</h1>
          <p className="text-xl text-gray-200">Empowering Africa's Digital Workforce — One Skill at a Time.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-secondary mb-6">Why Train with Us?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-gray-600">Learn from active practitioners — not just theorists.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-gray-600">Hands-on, project-based learning with portfolio pieces.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-gray-600">Flexible delivery formats — classroom, virtual, on-site, or hybrid.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-gray-600">Programmes tailored to Nigeria's business environment.</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-secondary mb-6">Training Programmes</h2>
              <div className="space-y-4">
                {programmes.map((programme, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-secondary">{programme.name}</h3>
                      <p className="text-sm text-gray-600">{programme.duration} • {programme.format}</p>
                    </div>
                    <Link href="/contact" className="text-primary font-semibold hover:underline">
                      Enroll →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-4">Corporate Training</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We design bespoke training programmes for companies and institutions based on their specific technology stack and operational needs.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            Contact for Corporate Training
          </Link>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 4: Create FAQ page**

```tsx
// src/app/faq/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ | Cybersphere Africa',
  description: 'Frequently Asked Questions',
};

const faqs = [
  {
    question: 'What services does Cybersphere Africa offer?',
    answer: 'We offer comprehensive digital solutions including custom software development, mobile and web applications, SaaS development, cybersecurity services, hardware procurement, and training programmes.',
  },
  {
    question: 'Do you work with startups or only large enterprises?',
    answer: 'We work with businesses of all sizes — from emerging startups and SMEs to multinational corporations, government agencies, and educational institutions.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We are technology-agnostic and match the right tools to each project. Our engineers are proficient in Python, JavaScript/TypeScript, Dart/Flutter, Java, PHP, and more, with cloud expertise across AWS, GCP, and Azure.',
  },
  {
    question: 'Do you offer training programmes?',
    answer: 'Yes, we have a Training Academy offering courses in software development, cybersecurity, data analysis, cloud computing, UI/UX design, and digital marketing. We also offer corporate training.',
  },
  {
    question: 'How can I get a quote for my project?',
    answer: 'You can contact us through our contact page or email us at hello@cybersphereafrica.com. We will schedule a consultation to understand your needs and provide a detailed proposal.',
  },
  {
    question: 'Where are you located?',
    answer: 'We are headquartered in Nigeria and serve clients across Nigeria, Africa, and beyond.',
  },
];

export default function FAQ() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-200">Have questions? We have answers.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-secondary mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 5: Test all new pages**

```bash
npm run dev
```

Navigate to each page and verify content displays correctly.

- [ ] **Step 6: Commit all new pages**

```bash
git add .
git commit -m "feat: add industries, how we work, training, and FAQ pages"
```

---

## Task 7: Contact Page & Form

**Covers:** [S4, S5]

**Files:**
- Create: `src/app/contact/page.tsx`
- Create: `src/components/shared/ContactForm.tsx`
- Create: `src/app/api/contact/route.ts`

- [ ] **Step 1: Create ContactForm component**

```tsx
// src/components/shared/ContactForm.tsx
'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
            Subject *
          </label>
          <select
            id="subject"
            required
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select a subject</option>
            <option value="general">General Inquiry</option>
            <option value="services">Services</option>
            <option value="training">Training</option>
            <option value="partnership">Partnership</option>
            <option value="support">Support</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          Message *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {submitStatus === 'success' && (
        <div className="bg-green-50 text-green-700 p-4 rounded-lg">
          Thank you! Your message has been sent. We'll get back to you within one business day.
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg">
          Sorry, there was an error sending your message. Please try again or contact us directly.
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors disabled:opacity-50"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
```

- [ ] **Step 2: Create Contact page**

```tsx
// src/app/contact/page.tsx
import type { Metadata } from 'next';
import ContactForm from '@/components/shared/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | Cybersphere Africa',
  description: "Let's Start a Conversation.",
};

export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-200">Let's Start a Conversation.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Whether you have a specific project in mind, want to explore our services, or simply need expert advice on a technology challenge — we are here to help. Reach out and a member of our team will respond within one business day.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary">📍</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary">Address</h3>
                    <p className="text-gray-600">Lagos, Nigeria</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary">📞</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary">Phone</h3>
                    <p className="text-gray-600">+234 XXX XXX XXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary">✉️</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary">Email</h3>
                    <p className="text-gray-600">hello@cybersphereafrica.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-secondary mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Create API route for contact form**

```typescript
// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Save to Firestore
    await addDoc(collection(db, 'inquiries'), {
      name,
      email,
      phone: phone || '',
      subject,
      message,
      createdAt: new Date().toISOString(),
      status: 'new',
    });

    // TODO: Send email notification using SendGrid
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send({
    //   to: 'hello@cybersphereafrica.com',
    //   from: 'noreply@cybersphereafrica.com',
    //   subject: `New Contact: ${subject}`,
    //   text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
    // });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 4: Test Contact form**

```bash
npm run dev
```

Navigate to http://localhost:3000/contact and test form submission.

- [ ] **Step 5: Commit Contact page and form**

```bash
git add .
git commit -m "feat: add contact page with form and API route"
```

---

## Task 8: Firebase Setup & Configuration

**Covers:** [S5]

**Files:**
- Modify: `.env.local`

- [ ] **Step 1: Create Firebase project**

Go to https://console.firebase.google.com and create a new project.

- [ ] **Step 2: Enable Firestore**

In Firebase console, go to Firestore Database and create a database.

- [ ] **Step 3: Enable Authentication**

In Firebase console, go to Authentication and enable Email/Password sign-in.

- [ ] **Step 4: Get Firebase config**

In Firebase console, go to Project Settings > General > Your apps > Web app > Config.

- [ ] **Step 5: Update environment variables**

```bash
# .env.local
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@cybersphereafrica.com
```

- [ ] **Step 6: Commit Firebase configuration**

```bash
git add .env.local
git commit -m "feat: add Firebase configuration"
```

---

## Task 9: SEO Optimization

**Covers:** [S6]

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`
- Modify: All page files for meta tags

- [ ] **Step 1: Create sitemap**

```typescript
// src/app/sitemap.ts
import { MetadataRoute } from 'next';
import { services } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://cybersphereafrica.com';

  const serviceUrls = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...serviceUrls,
    {
      url: `${baseUrl}/industries`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/how-we-work`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/training`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
```

- [ ] **Step 2: Create robots.txt**

```typescript
// src/app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://cybersphereafrica.com/sitemap.xml',
  };
}
```

- [ ] **Step 3: Add Open Graph metadata to layout**

```tsx
// src/app/layout.tsx (update metadata)
export const metadata: Metadata = {
  title: {
    default: 'Cybersphere Africa | Digital Solutions for Real-World Problems',
    template: '%s | Cybersphere Africa',
  },
  description: 'From cutting-edge software and mobile apps to cybersecurity, hardware infrastructure, and professional digital training.',
  metadataBase: new URL('https://cybersphereafrica.com'),
  openGraph: {
    title: 'Cybersphere Africa',
    description: 'Digital Solutions for Real-World Problems',
    url: 'https://cybersphereafrica.com',
    siteName: 'Cybersphere Africa',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cybersphere Africa',
    description: 'Digital Solutions for Real-World Problems',
  },
};
```

- [ ] **Step 4: Commit SEO optimization**

```bash
git add .
git commit -m "feat: add SEO optimization with sitemap and robots.txt"
```

---

## Task 10: Performance Optimization

**Covers:** [S6]

**Files:**
- Modify: `next.config.js`
- Modify: Various page files for image optimization

- [ ] **Step 1: Configure Next.js for performance**

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['@heroicons/react'],
  },
};

module.exports = nextConfig;
```

- [ ] **Step 2: Add lazy loading for images**

Update any `<img>` tags to use Next.js Image component:

```tsx
import Image from 'next/image';

<Image
  src="/images/hero-bg.jpg"
  alt="Hero background"
  width={1920}
  height={1080}
  priority
  className="object-cover"
/>
```

- [ ] **Step 3: Test performance**

```bash
npm run build
npm run start
```

Run Lighthouse audit to verify performance score > 90.

- [ ] **Step 4: Commit performance optimization**

```bash
git add .
git commit -m "feat: add performance optimization"
```

---

## Task 11: Netlify Deployment

**Covers:** [S2]

**Files:**
- Create: `netlify.toml`

- [ ] **Step 1: Create Netlify configuration**

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[functions]
  directory = ".netlify/functions"
```

- [ ] **Step 2: Push to GitHub**

```bash
git remote add origin https://github.com/your-username/cybersphere-africa.git
git push -u origin main
```

- [ ] **Step 3: Connect to Netlify**

1. Go to https://app.netlify.com
2. Click "New site from Git"
3. Select your GitHub repository
4. Deploy site

- [ ] **Step 4: Configure custom domain**

1. In Netlify dashboard, go to Domain settings
2. Add custom domain: cybersphereafrica.com
3. Configure DNS:
   - Add CNAME record: www → your-site.netlify.app
   - Add A record: @ → 75.2.60.5

- [ ] **Step 5: Enable HTTPS**

Netlify automatically provisions SSL certificate for custom domains.

- [ ] **Step 6: Commit Netlify configuration**

```bash
git add netlify.toml
git commit -m "feat: add Netlify deployment configuration"
```

---

## Task 12: Final Testing & Launch

**Covers:** [S9]

**Files:**
- None

- [ ] **Step 1: Test all pages**

```bash
npm run dev
```

Test all 8 pages:
- [ ] Home page loads correctly
- [ ] About page displays company info
- [ ] Services listing works
- [ ] Individual service pages load
- [ ] Industries page displays
- [ ] How We Work page shows process
- [ ] Training Academy page works
- [ ] Contact form submits
- [ ] FAQ page displays

- [ ] **Step 2: Test responsive design**

Test on mobile, tablet, and desktop viewports.

- [ ] **Step 3: Test form submission**

Submit contact form and verify:
- [ ] Form validates required fields
- [ ] Success message displays
- [ ] Data saved to Firestore

- [ ] **Step 4: Verify SEO**

Check:
- [ ] Meta titles and descriptions present
- [ ] Sitemap.xml accessible
- [ ] Robots.txt accessible
- [ ] Open Graph tags working

- [ ] **Step 5: Verify performance**

Run Lighthouse audit:
- [ ] Performance score > 90
- [ ] Accessibility score > 90
- [ ] Best Practices score > 90
- [ ] SEO score > 90

- [ ] **Step 6: Deploy to production**

```bash
git push origin main
```

Verify deployment on Netlify.

- [ ] **Step 7: Final commit**

```bash
git add .
git commit -m "feat: complete Cybersphere Africa website"
```

---

## Summary

This plan covers:
1. Project setup and configuration
2. Layout components (Header, Footer, Navigation)
3. All 8 pages (Home, About, Services, Industries, How We Work, Training, Contact, FAQ)
4. Contact form with API integration
5. Firebase backend setup
6. SEO optimization
7. Performance optimization
8. Netlify deployment

**Total Tasks:** 12
**Estimated Time:** 8-12 hours for experienced developer