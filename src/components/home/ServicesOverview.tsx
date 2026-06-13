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
