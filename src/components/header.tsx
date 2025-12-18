import Link from 'next/link';
import { MountainIcon } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  const navLinks = [
    { href: '#attractions', label: 'Attractions' },
    { href: '#food', label: 'Food' },
    { href: '#chaats', label: 'Chaats' },
    { href: '#shopping', label: 'Shopping' },
    { href: '#culture', label: 'Culture' },
    { href: '#history', label: 'History' },
    { href: '#guide', label: 'Guide' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-lg shadow-sm transition-all duration-300">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex items-center gap-2 transition-transform hover:scale-105" prefetch={false}>
          <MountainIcon className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-foreground">Bengaluru Voyager</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/70 transition-colors hover:text-primary font-semibold"
              prefetch={false}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="lg" className="rounded-full shadow-lg transition-transform hover:scale-105">
          <Link href="#trip-planner">Plan Your Visit</Link>
        </Button>
      </div>
    </header>
  );
}
