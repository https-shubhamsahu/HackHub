"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Sparkles } from 'lucide-react';
import { Logo } from '@/components/icons/logo';

const navLinks = [
  { href: '/competitions', label: 'Competitions' },
  { href: '/tsec', label: 'TSEC', icon: Sparkles, highlight: true },
  { href: '/events', label: 'Events' },
  { href: '/teammates', label: 'Feed' },
  { href: '/hackers', label: 'Hackers' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-500/20 bg-black/20 backdrop-blur-[0.5px] text-primary-foreground">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        {/* Desktop Nav */}
        <div className="mr-auto hidden md:flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-medium transition-all hover:text-primary hover:drop-shadow-[0_0_5px_hsl(var(--primary))] ${link.highlight
                    ? 'text-primary flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full animate-pulse hover:animate-none'
                    : 'text-foreground'
                    }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="size-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="grid gap-6 text-lg font-medium mt-6">
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                  <Logo />
                </Link>
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`hover:text-primary flex items-center gap-2 ${link.highlight ? 'text-primary font-semibold' : 'text-foreground'
                        }`}
                    >
                      {Icon && <Icon className="w-5 h-5" />}
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Mobile Logo */}
        <div className="flex md:hidden flex-1 items-center justify-center">
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
          </Link>
        </div>

        {/* Right side - Empty now */}
        <div className="flex items-center gap-4">
        </div>
      </div>
    </header>
  );
}

