import Link from 'next/link';
import { MountainIcon } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  const navLinks = [
    { href: '#attractions', label: 'Attractions' },
    { href: '#food', label: 'Food' },
    { href: '#culture', label: 'Culture' },
    { href: '#history', label: 'History' },
    { href: '#guide', label: 'Guide' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex items-center gap-2" prefetch={false}>
          <MountainIcon className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold text-foreground">Bengaluru Voyager</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/70 transition-colors hover:text-foreground"
              prefetch={false}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button asChild>
          <Link href="#trip-planner">Plan Your Visit</Link>
        </Button>
      </div>
    </header>
  );
}