import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Training Academy',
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
          <p className="text-xl text-gray-200">Empowering Africa&apos;s Digital Workforce — One Skill at a Time.</p>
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
                  <span className="text-gray-600">Programmes tailored to Nigeria&apos;s business environment.</span>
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