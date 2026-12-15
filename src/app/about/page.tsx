import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Heart, Target, Eye, Compass, CheckCircle, Quote, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Our Mission & Values",
  description: "Learn about Primordial Health Services's mission, values, and commitment to excellence in home health care.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <PageHero
        eyebrow="About us"
        title="Care rooted in compassion"
        description="We deliver personalized home care that helps your loved ones stay safe, comfortable and independent in the home they love."
        image="/images/about-hero.jpg"
        imageAlt="Caregiver sharing a happy moment with older adults"
        imagePosition="60% 35%"
      />

      {/* Mission & Vision */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="rounded-2xl">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To deliver exceptional care that improves lives and strengthens 
                  families. We bring dedication, expertise, and integrity to every 
                  home we serve.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To be recognized as the home care provider of choice—known for 
                  compassionate care that families rely on. We aim to set the 
                  standard for quality in home health services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="pb-20 sm:pb-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center rounded-[2rem] bg-brand-deep p-8 sm:p-12 text-white">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
              <Quote className="h-10 w-10 text-secondary" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">A message from our founder</span>
              <p className="mt-3 font-heading text-xl sm:text-2xl font-semibold leading-snug">
                &ldquo;Care is more than a service. It is a responsibility, a commitment, and a promise to
                make a difference—one person, one family, and one day at a time.&rdquo;
              </p>
              <p className="mt-4 text-white/75">Caleb O. Hart, Founder &amp; Chief Executive Officer</p>
              <Link
                href="/about/founder"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary hover:bg-health-light transition-colors"
              >
                Meet our founder
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground">
              These principles guide every decision we make and every service we deliver.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: Target, title: "Excellence", color: "bg-primary/10 text-primary", border: "border-l-primary", description: "We pursue the highest standards in every service we deliver and every family we serve." },
              { icon: Heart, title: "Compassion", color: "bg-health/10 text-health", border: "border-l-health", description: "We approach every interaction with empathy and understanding, recognizing the human impact of our work." },
              { icon: Compass, title: "Integrity", color: "bg-primary/10 text-primary", border: "border-l-primary", description: "We operate with transparency, honesty, and unwavering ethical standards in all our business practices." },
              { icon: CheckCircle, title: "Reliability", color: "bg-health/10 text-health", border: "border-l-health", description: "We show up consistently and dependably, giving families peace of mind day after day." }
            ].map((value) => (
              <Card key={value.title} className={`border-l-4 ${value.border} hover:shadow-md transition-shadow`}>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className={`w-12 h-12 rounded-xl ${value.color} flex items-center justify-center flex-shrink-0`}>
                    <value.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-heading">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              What We Do
            </h2>
            <p className="text-muted-foreground">
              Compassionate in-home care, delivered with a common commitment to excellence.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="border-health/20">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-health-light flex items-center justify-center mb-4">
                  <Heart className="w-7 h-7 text-health" />
                </div>
                <CardTitle className="font-heading text-xl">Home Health Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Primordial Health Services provides compassionate, personalized in-home care 
                  services for seniors and individuals who need assistance with daily 
                  living. We help families keep their loved ones safe, comfortable, and 
                  independent in their own homes.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Personal care and companionship</li>
                  <li>• Health monitoring and medication management</li>
                  <li>• Transportation and specialized care services</li>
                  <li>• 24/7 care coordination and support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 sm:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
                Why Choose Primordial Health Services?
              </h2>
              <p className="text-muted-foreground mb-8">
                We bring genuine care, trained professionals, and a family-first mindset 
                to every home we serve. When you are seeking care for a loved one, 
                we show up with compassion and dedication.
              </p>
              <div className="space-y-4">
                {[
                  "Background-checked and trained caregivers",
                  "Licensed, bonded, and insured",
                  "24/7 care coordination and support",
                  "Personalized care plans for every client",
                  "Single trusted partner for your family's care needs"
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-health flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4 lg:mt-0">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-xl ring-1 ring-black/5 aspect-[3/4] relative">
                  <Image
                    src="/images/about-caregiver.jpg"
                    alt="Caregiver in scrubs talking with an older woman"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden shadow-xl ring-1 ring-black/5 aspect-[3/4] relative">
                  <Image
                    src="/images/about-activity.jpg"
                    alt="Caregiver helping two older women with knitting"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations/Coverage */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              Coverage & Operations
            </h2>
            <p className="text-muted-foreground">
              Based in Virginia, United States, we proudly serve families across Northern and Central Virginia.
            </p>
          </div>

          <div className="bg-white border border-border rounded-3xl p-8 sm:p-10 shadow-sm">
            <div className="grid sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">Virginia</div>
                <p className="text-sm text-muted-foreground">United States</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Care availability</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">13 Counties</div>
                <p className="text-sm text-muted-foreground">Northern & Central Virginia coverage</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border text-center">
              <h3 className="font-heading font-semibold mb-4">Counties We Serve</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "Fairfax County",
                  "Loudoun County",
                  "Prince William County",
                  "Arlington County",
                  "Stafford County",
                  "Culpeper County",
                  "Spotsylvania County",
                  "Chesterfield County",
                  "Henrico County",
                  "Powhatan County",
                  "Amelia County",
                  "Dinwiddie County",
                  "Goochland County",
                ].map((county) => (
                  <span key={county} className="px-4 py-2 rounded-full bg-health-light text-health-dark text-sm font-medium">
                    {county}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
