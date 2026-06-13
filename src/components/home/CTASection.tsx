import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Transform Your Business?
        </h2>
        <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
          Let&apos;s discuss how Cybersphere Africa can help you achieve your digital goals.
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
