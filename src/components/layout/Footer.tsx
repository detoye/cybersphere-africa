import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Image
              src="/images/logo.jpeg"
              alt="Cybersphere Africa Logo"
              width={150}
              height={50}
              className="h-12 w-auto mb-4"
            />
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
