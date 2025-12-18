import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-muted py-8 backdrop-blur-sm">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <div className="flex justify-center gap-6 mb-4">
          <Link href="#" aria-label="Twitter" className="hover:text-primary">
            <Twitter className="h-6 w-6" />
          </Link>
          <Link href="#" aria-label="Facebook" className="hover:text-primary">
            <Facebook className="h-6 w-6" />
          </Link>
          <Link href="#" aria-label="Instagram" className="hover:text-primary">
            <Instagram className="h-6 w-6" />
          </Link>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Bengaluru Voyager. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Crafted with ♥ in Bengaluru.
        </p>
      </div>
    </footer>
  );
}
