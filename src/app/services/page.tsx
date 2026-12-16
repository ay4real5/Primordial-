import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ServicesExplorer } from "@/components/services-explorer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Comprehensive home health care services including bundled packages for daily living support, health management, companionship, and specialized care.",
};

export default function HealthServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <PageHero
        eyebrow="Our services"
        title="Care that fits your family"
        description="Combine services into one simple plan, or choose just what you need. Tap any service to learn more."
        image="/images/services-hero.jpg"
        imageAlt="Caregiver helping older women with a knitting activity"
        imagePosition="65% 35%"
      />

      {/* Services explorer */}
      <section className="py-16 sm:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow">Explore</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary text-balance">
              Pick a service to see what&apos;s included
            </h2>
          </div>
          <ServicesExplorer />
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-20 sm:pb-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-brand-deep px-6 py-14 sm:px-14 sm:py-16 text-center text-white">
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-5 text-balance">
              Need a custom care plan?
            </h2>
            <p className="text-lg text-white/75 mb-8 max-w-2xl mx-auto">
              Every family&apos;s needs are different. Talk to us and we&apos;ll build a plan around your loved one.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+15715757174" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-14 px-7 text-base rounded-full bg-white text-primary hover:bg-health-light">
                  <Phone className="!size-5" />
                  Call (571) 575-7174
                </Button>
              </a>
              <Link href="/contact" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-14 px-7 text-base rounded-full bg-transparent text-white ring-1 ring-white/40 hover:bg-white/10">
                  Get a free consultation
                  <ArrowRight className="!size-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
