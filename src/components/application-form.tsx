"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Send, CheckCircle } from "lucide-react";

const EMAIL = "info@primordialhealthservices.health";

export const ROLES = [
  "Personal Care Aide (PCA)",
  "Certified Nursing Assistant (CNA)",
  "Companion Caregiver",
  "Licensed Practical Nurse (LPN)",
  "Registered Nurse (RN)",
  "Office & Care Coordination",
];

const COUNTIES = [
  "Fairfax", "Loudoun", "Prince William", "Arlington", "Stafford", "Culpeper", "Spotsylvania",
  "Chesterfield", "Henrico", "Powhatan", "Amelia", "Dinwiddie", "Goochland", "Other",
];

/**
 * Static site, no server: the form opens the applicant's email app with the
 * application written out, so they can attach a resume and press send.
 */
export function ApplicationForm() {
  const [sent, setSent] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = `${get("firstName")} ${get("lastName")}`.trim();
    const availability = f.getAll("availability").map(String).join(", ") || "not given";
    const body = [
      `Position: ${get("role")}`,
      `Name: ${name}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `County: ${get("county")}`,
      `Availability: ${availability}`,
      `Years of caregiving experience: ${get("experience")}`,
      `Certifications: ${get("certs") || "none listed"}`,
      `Has a valid driver's license and car: ${get("car") || "not given"}`,
      "",
      "About me:",
      get("about"),
      "",
      "(Resume attached)",
    ].join("\n");
    const subject = `Job application: ${get("role")} — ${name}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = "h-12 rounded-xl";

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="role">Position *</Label>
        <Select id="role" name="role" required className={field}>
          <option value="">Choose a position...</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </Select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First name *</Label>
          <Input id="firstName" name="firstName" autoComplete="given-name" required className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last name *</Label>
          <Input id="lastName" name="lastName" autoComplete="family-name" required className={field} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" required className={field} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="county">County you live in *</Label>
          <Select id="county" name="county" required className={field}>
            <option value="">Choose a county...</option>
            {COUNTIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="experience">Years of caregiving experience *</Label>
          <Select id="experience" name="experience" required className={field}>
            <option value="">Choose...</option>
            {["Less than 1 year", "1–2 years", "3–5 years", "More than 5 years"].map((x) => (
              <option key={x} value={x}>{x}</option>
            ))}
          </Select>
        </div>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">When can you work?</legend>
        <div className="flex flex-wrap gap-2 pt-1">
          {["Weekdays", "Evenings", "Overnights", "Weekends", "Live-in"].map((a) => (
            <label
              key={a}
              className="cursor-pointer rounded-full border bg-white px-4 py-2 text-sm text-muted-foreground transition-colors has-[:checked]:border-health has-[:checked]:bg-health-light has-[:checked]:text-health-dark"
            >
              <input type="checkbox" name="availability" value={a} className="sr-only" />
              {a}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="certs">Certifications</Label>
          <Input id="certs" name="certs" placeholder="e.g. PCA, CNA, CPR/First Aid" className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="car">Driver&apos;s license and car?</Label>
          <Select id="car" name="car" className={field}>
            <option value="">Choose...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="about">Tell us about yourself *</Label>
        <Textarea
          id="about"
          name="about"
          rows={5}
          required
          className="rounded-xl"
          placeholder="Why do you want to be a caregiver? Tell us about your experience."
        />
      </div>

      <Button type="submit" size="lg" variant="health" className="h-12 w-full sm:w-auto rounded-full px-8">
        <Send />
        Send application
      </Button>

      {sent ? (
        <p className="flex items-start gap-2 rounded-xl bg-health-light p-4 text-sm text-health-dark">
          <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          Your email app should now be open with your application ready. Attach your resume and press
          send. If nothing opened, email{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold underline">{EMAIL}</a> or call (571) 575-7174.
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Next, your email app opens so you can attach your resume. No resume? Send it anyway.
        </p>
      )}
    </form>
  );
}
