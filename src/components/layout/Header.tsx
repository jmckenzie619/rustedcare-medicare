"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold text-navy font-[family-name:var(--font-heading)]">
            TrustedCare<span className="text-red">Medicare</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy/80 hover:text-navy transition-colors font-[family-name:var(--font-accent)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Phone + CTA */}
        <div className="flex items-center space-x-4">
          <a
            href="tel:+16195551234"
            className="hidden sm:flex items-center space-x-2 text-navy font-semibold"
          >
            <Phone className="h-4 w-4" />
            <span className="font-[family-name:var(--font-accent)]">(619) 555-1234</span>
          </a>
          <Button className="hidden sm:inline-flex bg-red hover:bg-red-dark text-white">
            Free Consultation
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-navy hover:text-navy-light transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <hr className="my-4" />
                <a
                  href="tel:+16195551234"
                  className="flex items-center space-x-2 text-navy font-semibold"
                >
                  <Phone className="h-5 w-5" />
                  <span>(619) 555-1234</span>
                </a>
                <Button className="w-full bg-red hover:bg-red-dark text-white">
                  Free Consultation
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
