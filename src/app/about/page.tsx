import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us',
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
                Born out of a recognition that Africa&apos;s digital transformation needs homegrown champions, Cybersphere Africa was established to bridge the gap between world-class technology and Africa&apos;s real-world challenges. We are not merely a technology vendor — we are a technology partner deeply invested in the growth of businesses, institutions, and communities across the continent.
              </p>
              <p className="text-gray-600 mb-4">
                Operating under the umbrella of Global Summit Technologies, we combine the institutional depth and proven track record of our parent company with the agility and innovation-first mindset of a focused digital solutions firm. Together, we represent over 20 years of technology delivery excellence across Nigeria and beyond.
              </p>
              <p className="text-gray-600">
                Headquartered in Nigeria, we serve clients ranging from emerging startups and SMEs to multinational corporations, government agencies, educational institutions, and NGOs — providing the tools, systems, and skills they need to compete in an increasingly digital world.
              </p>
            </div>
            <div className="relative h-80 lg:h-96 rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                alt="African tech team collaborating"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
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
                To be Africa&apos;s leading digital solutions partner, recognized for innovation, reliability, and commitment to continental transformation.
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