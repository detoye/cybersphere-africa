import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How We Work',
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