"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionHeading from "@/components/section-heading";
import { profile } from "@/data/profile";
import { submitContact } from "@/app/actions";
import { socialIcons } from "@/components/social-icons";
import FadeInWrapper from "@/components/fade-in-wrapper";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address"),
  subject: z.string().min(3, "Please add a subject"),
  message: z.string().min(10, "Your message should be at least 10 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;
type Status = "idle" | "sending" | "success" | "error";

const contactRows = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  { icon: Phone, label: "Phone", value: profile.phone },
  { icon: MapPin, label: "Location", value: profile.location },
];

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-xs font-medium text-destructive">
      {message}
    </p>
  );
}

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus("sending");
    try {
      const formData = new FormData();
      formData.set("name", values.name);
      formData.set("email", values.email);
      formData.set("subject", values.subject);
      formData.set("message", values.message);
      await submitContact(formData);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section id="contact" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Contact"
            title="Get In Touch"
            description="Have a question, project idea, or just want to say hi? Drop me a message."
          />

          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <div className="space-y-3">
                {contactRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 transition-colors hover:border-primary/30"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/[0.08] text-primary ring-1 ring-primary/15 ring-inset">
                      <row.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        {row.label}
                      </p>
                      {row.href ? (
                        <a
                          href={row.href}
                          className="block truncate text-[15px] font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <p className="truncate text-[15px] font-medium text-foreground">
                          {row.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2.5">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                    >
                      {Icon && <Icon className="h-[18px] w-[18px]" />}
                    </a>
                  );
                })}
              </div>

              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Prefer a direct line? Email is the fastest way to reach me —
                I read everything that lands in my inbox.
              </p>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                {status === "success" ? (
                  <div className="flex flex-col items-center py-10 text-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-foreground">
                      Message received
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                      Thanks for reaching out — your message has been
                      submitted. Note: this form isn&apos;t connected to an
                      email provider yet, so for anything urgent please email
                      me directly at {profile.email}.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => setStatus("idle")}
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
                  >
                    {status === "error" && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/[0.07] px-4 py-3 text-sm text-destructive"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <p>
                          Something went wrong while sending. Please try
                          again, or email me directly at {profile.email}.
                        </p>
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-foreground"
                        >
                          Name
                        </label>
                        <Input
                          id="name"
                          placeholder="Your name"
                          aria-invalid={!!errors.name}
                          {...register("name")}
                        />
                        <FieldError message={errors.name?.message} />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-foreground"
                        >
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          aria-invalid={!!errors.email}
                          {...register("email")}
                        />
                        <FieldError message={errors.email?.message} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="text-sm font-medium text-foreground"
                      >
                        Subject
                      </label>
                      <Input
                        id="subject"
                        placeholder="What's this about?"
                        aria-invalid={!!errors.subject}
                        {...register("subject")}
                      />
                      <FieldError message={errors.subject?.message} />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-foreground"
                      >
                        Message
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell me about your project or just say hello..."
                        rows={5}
                        aria-invalid={!!errors.message}
                        {...register("message")}
                      />
                      <FieldError message={errors.message?.message} />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="h-11 w-full px-5 text-[15px] sm:w-auto"
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      This form currently logs submissions on the server —
                      email delivery (e.g. Resend) is not connected yet.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeInWrapper>
  );
}
