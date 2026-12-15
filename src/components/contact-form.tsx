"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Send, CheckCircle } from "lucide-react";

const EMAIL = "info@primordialhealthservices.health";

const topics: Record<string, string> = {
  services: "Home Care Services",
  consultation: "Schedule a Consultation",
  insurance: "Insurance & Payment",
  general: "General Inquiry",
};

/**
 * The site is a static export with no server, so the form opens the
 * visitor's email app with their message already written.
 */
export function ContactForm() {
  const [sent, setSent] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("firstName") ?? ""} ${f.get("lastName") ?? ""}`.trim();
    const topic = topics[String(f.get("topic"))] ?? "Inquiry";
    const body = [
      String(f.get("message") ?? ""),
      "",
      "—",
      `Name: ${name}`,
      `Email: ${f.get("email") ?? ""}`,
      `Phone: ${f.get("phone") || "not given"}`,
    ].join("\n");
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${topic} — ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First name *</Label>
          <Input id="firstName" name="firstName" autoComplete="given-name" required className="h-12 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last name *</Label>
          <Input id="lastName" name="lastName" autoComplete="family-name" required className="h-12 rounded-xl" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required className="h-12 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className="h-12 rounded-xl" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="topic">I&apos;m interested in *</Label>
        <Select id="topic" name="topic" required className="h-12 rounded-xl">
          <option value="">Select a topic...</option>
          {Object.entries(topics).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">How can we help? *</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us a little about your loved one and the support you're looking for."
          rows={5}
          required
          className="rounded-xl"
        />
      </div>

      <div className="flex items-start gap-3">
        <input type="checkbox" id="consent" required className="mt-1 h-4 w-4 rounded border-input accent-[rgb(10_116_128)]" />
        <Label htmlFor="consent" className="text-sm font-normal leading-relaxed text-muted-foreground">
          I agree that Primordial Health Services may contact me about my inquiry. *
        </Label>
      </div>

      <Button type="submit" size="lg" variant="health" className="h-12 w-full sm:w-auto rounded-full px-8">
        <Send />
        Send message
      </Button>

      {sent ? (
        <p className="flex items-start gap-2 rounded-xl bg-health-light p-4 text-sm text-health-dark">
          <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          Your email app should now be open with your message ready. Just press send. If nothing opened,
          email us at{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold underline">
            {EMAIL}
          </a>{" "}
          or call (571) 575-7174.
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          We respect your privacy. Your details are only used to answer your inquiry.
        </p>
      )}
    </form>
  );
}
