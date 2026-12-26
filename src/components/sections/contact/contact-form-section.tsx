"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";

// Temporary layout placeholders aligned with Footer — replace via .env.local / siteConfig before launch.
const placeholderContact = {
  address: "14 Wellness Lane, Indiranagar, Bengaluru 560038",
  email: "hello@evolveu.example",
  phone: "+91 98000 00000",
  hours: "Mon–Sat, 9:00 AM – 6:00 PM",
} as const;

const enquiryTopics = [
  "General enquiry",
  "Book a consultation",
  "Nutrition",
  "Physical Wellness",
  "Medical Care",
  "Mental & Emotional Wellbeing",
] as const;

const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Please keep your name under 120 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Please enter a valid phone number.")
    .refine(
      (value) => value === "" || /^[+\d\s\-()]{7,30}$/.test(value),
      "Please enter a valid phone number.",
    ),
  topic: z.enum(enquiryTopics),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message (at least 10 characters).")
    .max(2000, "Please keep your message under 2,000 characters."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const fieldClassName = "h-11 rounded-md bg-surface-default px-3.5 text-body-sm";

/**
 * Contact page form section built with standard EVOLVEU / shadcn UI controls,
 * React Hook Form, and Zod validation.
 *
 * Static-export safe: no Server Actions or API routes are called. Submitted
 * enquiries show a transparent preview confirmation prompting direct email
 * until live form delivery is configured.
 */
export function ContactFormSection() {
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const email = siteConfig.contact.email || placeholderContact.email;
  const phone = siteConfig.contact.phone || placeholderContact.phone;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      topic: "General enquiry",
      message: "",
    },
  });

  function onSubmit(values: ContactFormValues) {
    setSubmittedName(values.fullName.trim());
    reset();
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="bg-surface-default py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto grid max-w-[77.5rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Heading & Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-eyebrow tracking-[0.14em] text-muted-slate">
              Get in touch
            </p>
            <h2
              id="contact-form-heading"
              className="mt-3 text-heading-2 leading-[1.12] font-medium tracking-[-0.02em] text-charcoal"
            >
              Send us a message.
            </h2>
            <p className="mt-4 max-w-[26rem] text-body text-muted-slate">
              Share a few details about how we can help, and our team will
              follow up with next steps.
            </p>

            <dl className="mt-10 divide-y divide-soft-border">
              <div className="flex items-start gap-3.5 py-4">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-muted-slate"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-caption text-secondary-text">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${email}`}
                      className="rounded-xs text-body-sm font-body text-charcoal transition-colors duration-200 hover:text-muted-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      {email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-muted-slate"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-caption text-secondary-text">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      className="rounded-xs text-body-sm font-body text-charcoal transition-colors duration-200 hover:text-muted-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      {phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-muted-slate"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-caption text-secondary-text">Hours</dt>
                  <dd className="mt-0.5 text-body-sm font-body text-charcoal">
                    {placeholderContact.hours}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-muted-slate"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-caption text-secondary-text">Location</dt>
                  <dd className="mt-0.5 text-body-sm font-body text-charcoal">
                    {placeholderContact.address}
                  </dd>
                </div>
              </div>

              {siteConfig.contact.whatsapp && (
                <div className="flex items-start gap-3.5 py-4">
                  <MessageCircle
                    className="mt-0.5 size-4 shrink-0 text-muted-slate"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-caption text-secondary-text">
                      WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^\d]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xs text-body-sm font-body text-charcoal transition-colors duration-200 hover:text-muted-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        Message on WhatsApp
                      </a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>

          {/* Right: Standard Accessible Enquiry Form */}
          <div className="border-t border-soft-border pt-10 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
            {submittedName ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-success-border bg-success-surface p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-success"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-heading-3 font-heading font-medium text-charcoal">
                      Thank you, {submittedName}.
                    </h3>
                    <p className="mt-2 text-body-sm text-muted-slate">
                      Your message passed validation in this static preview.
                      Because live form delivery is not connected yet, please
                      also reach us directly at{" "}
                      <a
                        href={`mailto:${email}`}
                        className="font-medium text-charcoal underline decoration-charcoal/35 underline-offset-4 hover:decoration-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {email}
                      </a>
                      .
                    </p>
                    <div className="mt-6">
                      <Button
                        type="button"
                        variant="outline"
                        size="default"
                        onClick={() => setSubmittedName(null)}
                      >
                        Send another message
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-6"
              >
                <p className="text-heading-3 font-heading leading-[1.22] font-medium tracking-[-0.012em] text-charcoal">
                  Tell us how we can help.
                </p>

                {/* Full Name */}
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-full-name"
                    className="text-body-sm font-body font-medium text-charcoal"
                  >
                    Full name
                    <span className="text-secondary-text" aria-hidden="true">
                      *
                    </span>
                  </Label>
                  <Input
                    id="contact-full-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    aria-required="true"
                    aria-invalid={errors.fullName ? true : undefined}
                    aria-describedby={
                      errors.fullName ? "contact-full-name-error" : undefined
                    }
                    className={fieldClassName}
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p
                      id="contact-full-name-error"
                      role="alert"
                      className="text-caption text-error"
                    >
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="contact-email"
                      className="text-body-sm font-body font-medium text-charcoal"
                    >
                      Email address
                      <span className="text-secondary-text" aria-hidden="true">
                        *
                      </span>
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-required="true"
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className={fieldClassName}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="text-caption text-error"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="contact-phone"
                      className="text-body-sm font-body font-medium text-charcoal"
                    >
                      <span>Phone number</span>
                      <span className="font-normal text-secondary-text">
                        (optional)
                      </span>
                    </Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98000 00000"
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={
                        errors.phone ? "contact-phone-error" : undefined
                      }
                      className={fieldClassName}
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="text-caption text-error"
                      >
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Area of Interest */}
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-topic"
                    className="text-body-sm font-body font-medium text-charcoal"
                  >
                    How can we help?
                  </Label>
                  <div className="relative">
                    <select
                      id="contact-topic"
                      className="flex h-11 w-full appearance-none rounded-md border border-input bg-surface-default py-2 pr-10 pl-3.5 text-body-sm font-body text-charcoal transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-disabled-surface disabled:text-disabled-text"
                      {...register("topic")}
                    >
                      {enquiryTopics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-slate"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-message"
                    className="text-body-sm font-body font-medium text-charcoal"
                  >
                    Message
                    <span className="text-secondary-text" aria-hidden="true">
                      *
                    </span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us a little about what you are looking for or any questions you have."
                    aria-required="true"
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className="min-h-36 resize-y rounded-md bg-surface-default px-3.5 py-2.5 text-body-sm"
                    {...register("message")}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-caption text-error"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit" size="lg" disabled={isSubmitting}>
                    Send Message
                  </Button>
                  <p className="text-caption text-secondary-text">
                    Your details stay private.{" "}
                    <Link
                      href="/privacy-policy/"
                      className="rounded-xs text-charcoal underline decoration-charcoal/35 underline-offset-4 transition-colors duration-200 hover:decoration-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
