import type { Metadata } from 'next';
import ContactForm from '@/components/shared/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: "Let's discuss how we can help you achieve your digital goals.",
};

export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-200">Let&apos;s discuss how we can help you achieve your digital goals.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">Get in Touch</h2>
              <ContactForm />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-secondary mb-4">Our Office</h3>
                <div className="space-y-3 text-gray-600">
                  <p>Lagos, Nigeria</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-secondary mb-4">Email Us</h3>
                <div className="space-y-3 text-gray-600">
                  <p>hello@cybersphereafrica.com</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-secondary mb-4">Call Us</h3>
                <div className="space-y-3 text-gray-600">
                  <p>+234 XXX XXX XXXX</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-secondary mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="https://twitter.com/cybersphereafrica" className="text-gray-600 hover:text-primary" target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                  <a href="https://linkedin.com/company/cybersphereafrica" className="text-gray-600 hover:text-primary" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href="https://instagram.com/cybersphereafrica" className="text-gray-600 hover:text-primary" target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}