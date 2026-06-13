import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-dark to-primary py-20 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Powering Africa&apos;s Digital Future — One Solution at a Time.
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
      </div>
      
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
        <Image
          src="/images/homepage.jpg"
          alt="Professional working on digital solutions"
          fill
          className="object-cover object-right"
          sizes="50vw"
          priority
        />
      </div>
    </section>
  );
}
