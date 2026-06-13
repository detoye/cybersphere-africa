import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Our Services',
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