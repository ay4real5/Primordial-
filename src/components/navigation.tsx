"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { TextSizeToggle } from "@/components/text-size-toggle";
import { INSTAGRAM_URL, InstagramIcon } from "@/components/instagram";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Insurance", href: "/insurance" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  // Hide the floating help button while the phone menu is open
  React.useEffect(() => {
    document.body.toggleAttribute("data-menu-open", mobileMenuOpen);
  }, [mobileMenuOpen]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-md transition-shadow duration-300 supports-[backdrop-filter]:bg-white/75", scrolled ? "border-black/5 shadow-[0_8px_30px_-12px_rgba(7,61,71,0.25)]" : "border-transparent")}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo size="sm" showWordmark={true} className="hidden sm:flex" />
            <Logo size="sm" showWordmark={true} className="sm:hidden" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
                  item.href === "/"
                    ? pathname === "/"
                      ? "bg-health-light text-health-dark"
                      : "text-foreground/70 hover:text-primary hover:bg-health-light/60"
                    : pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "bg-health-light text-health-dark"
                    : "text-foreground/70 hover:text-primary hover:bg-health-light/60"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <TextSizeToggle className="hidden xl:flex" />
            <a
              href="tel:+15715757174"
              className={cn(
                "hidden sm:flex items-center gap-2 px-4 h-10 rounded-full text-sm font-semibold transition-colors",
                "text-primary ring-1 ring-primary/15 hover:bg-health-light"
              )}
            >
              <Phone className="h-4 w-4" />
              (571) 575-7174
            </a>
            <Link href="/contact" className="hidden lg:flex">
              <Button variant="health" size="sm" className="h-10 rounded-full px-5 font-semibold">
                Free Consultation
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
                  item.href === "/"
                    ? pathname === "/"
                      ? "bg-health-light text-health-dark"
                      : "text-foreground/70 hover:text-primary hover:bg-health-light/60"
                    : pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "bg-health-light text-health-dark"
                    : "text-foreground/70 hover:text-primary hover:bg-health-light/60"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-2 flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2">
              <span className="text-sm font-medium text-muted-foreground">Text size</span>
              <TextSizeToggle />
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary"
            >
              <InstagramIcon className="h-4 w-4" /> Follow us on Instagram
            </a>

            {/* Mobile CTAs */}
            <a
              href="tel:+15715757174"
              className="flex items-center justify-center gap-2 px-4 py-3 mt-2 rounded-full text-sm font-semibold bg-health text-white"
            >
              <Phone className="h-4 w-4" />
              Call (571) 575-7174
            </a>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full mt-2 rounded-full">
                Free Consultation
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
