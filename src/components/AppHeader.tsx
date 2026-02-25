'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Ticket, Home, User, CircleUserRound } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

const navLinks = [
  { href: '/', label: 'Turnos', icon: Home },
  { href: '/customer', label: 'Cliente', icon: User },
  { href: '/teller', label: 'Cajero', icon: CircleUserRound },
];

export default function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Ticket className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary">
            BancoTurno
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Button
                key={link.href}
                variant={isActive ? 'secondary' : 'ghost'}
                size="sm"
                asChild
              >
                <Link href={link.href} className="flex items-center gap-2">
                  <link.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              </Button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
