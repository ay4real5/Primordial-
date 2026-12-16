import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Phone, CheckCircle } from "lucide-react";
import { servicesData } from "@/lib/services";

interface ServiceDetailProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ServiceDetailProps): Promise<Metadata> {
  const service = servicesData[params.slug];
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }
  return {
    title: `${service.title}`,
    description: service.shortDesc,
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailProps) {
  const service = servicesData[params.slug];
  
  if (!service) {
    notFound();
  }

  const IconComponent = service.icon;

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 sm:py-24 bg-brand-deep text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/75 hover:text-white mb-8 text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>
          
          <div className="max-w-3xl">
            <div className="w-16 h-16 rounded-2xl bg-white/10 ring-1 ring-white/15 flex items-center justify-center mb-6">
              <IconComponent className="w-8 h-8 text-secondary" />
            </div>
            <h1 className="font-heading text-4xl sm:text-6xl font-bold mb-4">
              {service.title}
            </h1>
            <p className="text-lg sm:text-xl text-white/80">
              {service.shortDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="rounded-3xl">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                    What It Includes
                  </h2>
                  <p className="text-muted-foreground mb-6">{service.fullDescription}</p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-health flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                    Who It&apos;s For
                  </h2>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                    {service.forWho.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-health flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                    What to Expect
                  </h2>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                    {service.whatToExpect.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-health flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                    Safety & Trust
                  </h2>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                    {service.safety.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-health flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="rounded-3xl bg-health text-white border-0 shadow-xl lg:sticky lg:top-28">
                <CardHeader>
                  <CardTitle className="font-heading text-xl">Get Started Today</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-health-foreground/90">
                    Contact us to learn more about {service.title} and how we can help.
                  </p>
                  <a href="tel:+15715757174" className="block">
                    <Button className="w-full h-12 rounded-full bg-white text-primary hover:bg-health-light">
                      <Phone className="w-5 h-5 mr-2" />
                      Call (571) 575-7174
                    </Button>
                  </a>
                  <Link href="/contact" className="block">
                    <Button className="w-full h-12 rounded-full bg-transparent ring-1 ring-white/40 text-white hover:bg-white/10">
                      Send a Message
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardHeader>
                  <CardTitle className="font-heading text-lg text-primary">Other Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <nav className="flex flex-col gap-2">
                    {Object.entries(servicesData)
                      .filter(([key]) => key !== params.slug)
                      .slice(0, 4)
                      .map(([key, svc]) => (
                        <Link
                          key={key}
                          href={`/services/${key}`}
                          className="text-sm text-muted-foreground hover:text-health transition-colors"
                        >
                          {svc.title}
                        </Link>
                      ))}
                  </nav>
                  <Link href="/services" className="text-health hover:text-health-dark text-sm font-medium mt-4 inline-block">
                    View all services →
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-health">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary mb-4">
            Ready to Learn More?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Our team is here to answer your questions about {service.title} and help you 
            determine if it&apos;s the right fit for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+15715757174">
              <Button size="lg" variant="health" className="h-12 rounded-full px-7">
                <Phone className="w-5 h-5 mr-2" />
                Call for Free Consultation
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="health-outline" className="h-12 rounded-full px-7 bg-white">
                Request Information
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
