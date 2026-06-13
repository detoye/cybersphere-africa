import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently Asked Questions',
};

const faqs = [
  {
    question: 'What services does Cybersphere Africa offer?',
    answer: 'We offer comprehensive digital solutions including custom software development, mobile and web applications, SaaS development, cybersecurity services, hardware procurement, and training programmes.',
  },
  {
    question: 'Do you work with startups or only large enterprises?',
    answer: 'We work with businesses of all sizes — from emerging startups and SMEs to multinational corporations, government agencies, and educational institutions.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We are technology-agnostic and match the right tools to each project. Our engineers are proficient in Python, JavaScript/TypeScript, Dart/Flutter, Java, PHP, and more, with cloud expertise across AWS, GCP, and Azure.',
  },
  {
    question: 'Do you offer training programmes?',
    answer: 'Yes, we have a Training Academy offering courses in software development, cybersecurity, data analysis, cloud computing, UI/UX design, and digital marketing. We also offer corporate training.',
  },
  {
    question: 'How can I get a quote for my project?',
    answer: 'You can contact us through our contact page or email us at hello@cybersphereafrica.com. We will schedule a consultation to understand your needs and provide a detailed proposal.',
  },
  {
    question: 'Where are you located?',
    answer: 'We are headquartered in Nigeria and serve clients across Nigeria, Africa, and beyond.',
  },
];

export default function FAQ() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-200">Have questions? We have answers.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-secondary mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}