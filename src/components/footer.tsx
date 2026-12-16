"use client";

import * as React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/logo";
import { INSTAGRAM_URL, InstagramIcon } from "@/components/instagram";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Insurance & Payment", href: "/insurance" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Meet Our Founder", href: "/about/founder" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-white/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-5" aria-label="Primordial Health Services home">
              <Logo size="lg" showWordmark={false} />
            </Link>
            <p className="text-white/70 text-sm max-w-sm mb-6 leading-relaxed">
              Compassionate home health care services for your loved ones. Serving families across Northern and Central Virginia.
            </p>

            {/* Contact Info */}
            <div className="space-y-2">
              <a href="tel:+15715757174" className="inline-flex items-center gap-2 rounded-full bg-health px-5 py-2.5 text-sm font-semibold text-white hover:bg-health-dark transition-colors">
                <Phone className="h-4 w-4" />
                (571) 575-7174
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold mb-4 text-white">Quick Links</h3>
            <nav className="flex flex-col">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-1.5 text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold mb-4 text-white">Contact Us</h3>
            <div className="space-y-3">
              <a
                href="mailto:info@primordialhealthservices.health"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@primordialhealthservices.health
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
                @primordialhealthservices
              </a>
              <div className="flex items-start gap-2 text-sm text-white/70">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Northern &amp; Central Virginia, United States</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/70">
            © {currentYear} Primordial Health Services. All rights reserved.
          </p>
          <div className="flex gap-6 [&>a]:py-2">
            <Link href="/privacy" className="text-sm text-white/70 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-white/70 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
