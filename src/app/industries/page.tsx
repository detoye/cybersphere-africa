import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description: 'Technology Solutions Across Every Sector.',
};

const industries = [
  { name: 'Banking & Finance', description: 'Secure, compliant solutions for financial institutions.', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop' },
  { name: 'Healthcare', description: 'Digital health systems and patient management.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop' },
  { name: 'Education', description: 'E-learning platforms and school management systems.', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop' },
  { name: 'Government', description: 'E-government solutions and public sector digitization.', image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&h=300&fit=crop' },
  { name: 'Manufacturing', description: 'Automation and IoT solutions for production.', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop' },
  { name: 'Retail & E-commerce', description: 'Point-of-sale systems and online stores.', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop' },
  { name: 'Telecommunications', description: 'Network management and customer platforms.', image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&h=300&fit=crop' },
  { name: 'Oil & Gas', description: 'Asset management and operational technology.', image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=400&h=300&fit=crop' },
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
            Our experience spans the full breadth of Nigeria&apos;s economy. Whatever your sector, we understand its unique regulatory, operational, and technology challenges — and we know how to solve them.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-100 hover:border-primary/30 transition-colors overflow-hidden">
                <div className="relative h-40">
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-secondary mb-2">{industry.name}</h3>
                  <p className="text-gray-600 text-sm">{industry.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}