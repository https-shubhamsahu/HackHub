"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, User, MessageSquare, Sparkles, Shield } from 'lucide-react';
import { Logo } from '@/components/icons/logo';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { isAdmin } from '@/lib/admin';

const navLinks = [
  { href: '/competitions', label: 'Competitions' },
  { href: '/tsec', label: 'TSEC', icon: Sparkles, highlight: true },
  { href: '/events', label: 'Events' },
  { href: '/teammates', label: 'Feed' },
  { href: '/hackers', label: 'Hackers' },
];

export function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const UserAvatar = () => (
    <Avatar className="h-9 w-9">
      <AvatarImage src={user?.photoURL || PlaceHolderImages.find(p => p.id === 'user1')?.imageUrl} data-ai-hint="person avatar" />
      <AvatarFallback>
        <User />
      </AvatarFallback>
    </Avatar>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background text-primary-foreground">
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
                  className={`font-medium transition-all hover:text-primary hover:drop-shadow-[0_0_5px_hsl(var(--primary))] ${
                    link.highlight 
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
                      className={`hover:text-primary flex items-center gap-2 ${
                        link.highlight ? 'text-primary font-semibold' : 'text-foreground'
                      }`}
                    >
                      {Icon && <Icon className="w-5 h-5" />}
                      {link.label}
                    </Link>
                  );
                })}
                {user && (
                    <Link href="/profile" className="hover:text-primary text-foreground">My Profile</Link>
                )}
                 {user && (
                    <Link href="/chat" className="hover:text-primary text-foreground">My Chats</Link>
                )}
                 {user && isAdmin(user.email) && (
                    <Link href="/admin" className="hover:text-primary text-primary font-semibold flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Admin Dashboard
                    </Link>
                )}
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

        {/* Right side */}
        <div className="flex items-center gap-4">
          {isUserLoading ? (
            <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
          ) : user ? (
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <UserAvatar />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/chat">My Chats</Link>
                </DropdownMenuItem>
                {isAdmin(user?.email) && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
