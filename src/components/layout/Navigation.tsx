import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/training', label: 'Training Academy' },
  { href: '/contact', label: 'Contact' },
];

interface NavigationProps {
  mobile?: boolean;
}

export default function Navigation({ mobile = false }: NavigationProps) {
  return (
    <nav className={mobile ? 'px-4 py-2' : ''}>
      <ul className={`flex ${mobile ? 'flex-col space-y-2' : 'space-x-8'}`}>
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-secondary hover:text-primary font-medium transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
