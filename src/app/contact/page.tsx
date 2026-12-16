import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { INSTAGRAM_URL, InstagramIcon } from "@/components/instagram";
import { Phone, Mail, MapPin, Clock, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Primordial Health Services for home care inquiries, care planning, and service questions.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <PageHero
        eyebrow="Contact us"
        title="We're here to help"
        description="Questions about care, costs or getting started? Call us or send a message and a real person will get back to you."
        image="/images/contact-hero.jpg"
        imageAlt="Happy older couple sitting together on their sofa at home"
        imagePosition="70% 15%"
      />

      {/* Contact */}
      <section className="py-16 sm:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 [&>*]:min-w-0 lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-12 items-start">
            {/* Details */}
            <div className="space-y-6">
              <div className="rounded-3xl bg-brand-deep p-8 text-white shadow-xl">
                <h2 className="font-heading text-2xl font-bold">Talk to us today</h2>
                <p className="mt-2 text-white/75">
                  The quickest way to get answers is a phone call. It&apos;s free and there&apos;s no obligation.
                </p>
                <a
                  href="tel:+15715757174"
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-primary transition-colors hover:bg-health-light"
                >
                  <Phone className="h-5 w-5" />
                  (571) 575-7174
                </a>
              </div>

              <div className="rounded-3xl border bg-white p-8 shadow-sm space-y-6">
                {[
                  {
                    icon: Mail,
                    title: "Email",
                    body: (
                      <a href="mailto:info@primordialhealthservices.health" className="break-all text-health hover:underline">
                        info@primordialhealthservices.health
                      </a>
                    ),
                  },
                  {
                    icon: InstagramIcon,
                    title: "Instagram",
                    body: (
                      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="break-all text-health hover:underline">
                        @primordialhealthservices
                      </a>
                    ),
                  },
                  { icon: Clock, title: "Hours", body: "Care available 24/7. Office calls answered every day." },
                  { icon: Heart, title: "Response time", body: "We reply to messages within 1 to 2 business days." },
                  { icon: MapPin, title: "Where we work", body: "13 counties across Northern & Central Virginia." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-health-light text-health">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading font-semibold text-primary">{item.title}</h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="rounded-3xl border bg-white p-6 sm:p-10 shadow-sm">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary">Send us a message</h2>
              <p className="mt-2 mb-8 text-muted-foreground">
                Tell us a little about your situation and we&apos;ll get back to you.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
