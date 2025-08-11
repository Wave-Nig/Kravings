'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChefHat, Heart, Menu, Search, ShoppingCart, User, X, Wallet, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useToast } from '@/hooks/use-toast';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const navLinks = [
    { href: '/#browse', label: 'Browse' },
    { href: '/#sell', label: 'Sell' },
    { href: '/#about', label: 'About Us' },
    { href: '/#contact', label: 'Contact' },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged out',
        description: 'You have been successfully logged out.',
      });
      router.push('/');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'There was an error logging out.',
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <ChefHat className="h-7 w-7 text-primary" />
          <span className="font-headline">Kravings</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search products..." className="pl-9 w-48 lg:w-64" />
            </div>
             <Button variant="ghost" size="icon" aria-label="Shopping Cart">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            {user ? (
              <>
                 <Button variant="ghost" size="icon" aria-label="Watchlist">
                    <Heart className="h-5 w-5" />
                  </Button>
                <Link href="/wallet">
                  <Button variant="ghost" size="icon" aria-label="Wallet">
                    <Wallet className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost" size="icon" aria-label="User Profile">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Button onClick={handleLogout} variant="outline">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
               <Link href="/login">
                  <Button>Login</Button>
               </Link>
            )}
          </div>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm p-0">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                   <Link href="/" className="flex items-center gap-2 font-bold text-lg" onClick={() => setIsMobileMenuOpen(false)}>
                      <ChefHat className="h-7 w-7 text-primary" />
                      <span className="font-headline">Kravings</span>
                    </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                    <X className="h-6 w-6" />
                  </Button>
                </div>
                <nav className="flex-grow p-4 flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link key={link.label} href={link.href} className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                      {link.label}
                    </Link>
                  ))}
                   {user ? (
                     <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-lg font-medium text-left">
                        Logout
                      </button>
                    ) : (
                      <Link href="/login" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                        Login
                      </Link>
                    )}
                </nav>
                <div className="p-4 border-t flex items-center justify-around">
                  <Button variant="ghost" size="icon" aria-label="Shopping Cart">
                    <ShoppingCart className="h-6 w-6" />
                  </Button>
                  {user && (
                    <>
                       <Button variant="ghost" size="icon" aria-label="Watchlist">
                        <Heart className="h-6 w-6" />
                      </Button>
                      <Link href="/wallet">
                        <Button variant="ghost" size="icon" aria-label="Wallet" onClick={() => setIsMobileMenuOpen(false)}>
                          <Wallet className="h-6 w-6" />
                        </Button>
                      </Link>
                      <Link href="/profile">
                        <Button variant="ghost" size="icon" aria-label="User Profile" onClick={() => setIsMobileMenuOpen(false)}>
                          <User className="h-6 w-6" />
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
