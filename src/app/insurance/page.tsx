import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Wallet,
  ShieldCheck,
  Medal,
  Landmark,
  Stethoscope,
  CreditCard,
  ReceiptText,
  ArrowLeftRight,
  Phone,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Insurance & Payment",
  description: "How to pay for in-home care with Primordial Health Services: private pay, long-term care insurance, veterans benefits, and Virginia Medicaid waiver services.",
};

export default function InsurancePage() {
  const paymentSources = [
    {
      icon: Wallet,
      title: "Private Pay",
      status: "Accepted",
      variant: "health" as const,
      description: "Pay directly for the care you choose. No long-term contracts, and you get clear pricing at your free consultation before care begins.",
    },
    {
      icon: ShieldCheck,
      title: "Long-Term Care Insurance",
      status: "We help you claim",
      variant: "health" as const,
      description: "If you have a long-term care policy, we provide the care plans, invoices, and visit records your insurer asks for so you can claim your benefits.",
    },
    {
      icon: Medal,
      title: "Veterans Benefits",
      status: "We can guide you",
      variant: "outline" as const,
      description: "Veterans and surviving spouses may qualify for VA pension benefits such as Aid & Attendance, which can help pay for in-home care. We can point you to the right place to apply.",
    },
    {
      icon: Landmark,
      title: "Virginia Medicaid Waivers",
      status: "Coming soon",
      variant: "secondary" as const,
      description: "We are working toward accepting Virginia Medicaid (Cardinal Care) waiver services. Call us for the latest status, or ask us to let you know as soon as we can accept Medicaid clients.",
    },
  ];

  const paymentMethods = [
    { icon: CreditCard, title: "Credit & Debit Cards" },
    { icon: ReceiptText, title: "Check" },
    { icon: ArrowLeftRight, title: "Bank Transfer (ACH)" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=1920&q=85"
            alt="Caregiver holding hands with a senior at home"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-health/90 via-health/70 to-health/20" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Insurance & Payment</h1>
            <p className="text-lg text-white/90">
              Simple ways to pay for in-home care, and honest help understanding your options.
            </p>
          </div>
        </div>
      </section>

      {/* Who Pays */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              Who Pays for In-Home Care?
            </h2>
            <p className="text-muted-foreground">
              Most families use a mix of savings, insurance, and benefits. We&apos;ll walk you
              through what applies to you during your free consultation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {paymentSources.map((source) => (
              <Card key={source.title} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-health/10 text-health flex items-center justify-center flex-shrink-0">
                      <source.icon className="w-6 h-6" />
                    </div>
                    <Badge variant={source.variant}>{source.status}</Badge>
                  </div>
                  <CardTitle className="font-heading pt-4">{source.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{source.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Medicare */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Card className="border-l-4 border-l-primary">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <CardTitle className="font-heading text-2xl">What About Medicare?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Medicare generally does not pay for non-medical in-home care such as help with
                  bathing, meals, housekeeping, or companionship. It covers short-term skilled
                  home health care that a doctor orders and a Medicare-certified agency provides.
                  If you&apos;re not sure what you qualify for, call us and we&apos;ll talk it through.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              Ways to Pay
            </h2>
            <p className="text-muted-foreground">
              Pay the way that&apos;s easiest for your family.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {paymentMethods.map((method) => (
              <Card key={method.title} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-health/10 text-health flex items-center justify-center mx-auto mb-4">
                    <method.icon className="w-6 h-6" />
                  </div>
                  <p className="font-heading font-semibold">{method.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="max-w-2xl mx-auto mt-16 text-center">
            <Card className="bg-white border border-border">
              <CardContent className="p-8">
                <h2 className="font-heading text-2xl font-bold mb-4 text-foreground">
                  Not Sure What You Qualify For?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Call us for a free consultation. We&apos;ll review your coverage and help you
                  find the most affordable way to get care.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="tel:+15715757174">
                    <Button size="lg" className="btn-health">
                      <Phone className="w-5 h-5 mr-2" />
                      Call (571) 575-7174
                    </Button>
                  </a>
                  <Link href="/contact">
                    <Button size="lg" variant="outline">
                      Send a Message
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
