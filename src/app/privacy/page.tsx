import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site.config";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Swarnika does with your information: forms are not stored, WhatsApp and email are always your choice, and there is no tracking.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "29 November 2026";

export default function PrivacyPage() {
  const { contact } = site;
  const sections: { title: string; body: React.ReactNode }[] = [
    {
      title: "The short version",
      body: (
        <ul>
          <li>We don&apos;t store anything you type into our forms.</li>
          <li>Nothing is sent to us unless you choose to send it, on WhatsApp or by email, from your own phone or computer.</li>
          <li>No advertising, no tracking pixels, no analytics cookies.</li>
        </ul>
      ),
    },
    {
      title: "The booking and message forms",
      body: (
        <p>
          When you fill in a form, your name, number, date and message stay in your browser. The form only turns them into a ready-written
          message. Pressing <em>Send on WhatsApp</em> or <em>Send by email</em> opens that app with the message filled in; it is sent only if
          you press Send there. From then on WhatsApp&apos;s or your email provider&apos;s own privacy terms apply as well as ours.
        </p>
      ),
    },
    {
      title: "If you do send us a message",
      body: (
        <p>
          We use your name and number only to reply and to arrange your visit or video call. We don&apos;t sell or share it, and we
          don&apos;t add you to marketing lists. You can ask us to delete our chat history with you at any time.
        </p>
      ),
    },
    {
      title: "What your browser keeps",
      body: (
        <p>
          We use no cookies. One small note is saved in your browser&apos;s storage, <code>swarnika-intro-seen</code>, so the opening
          animation plays only on your first visit. It holds no personal information, and clearing your browser data removes it.
        </p>
      ),
    },
    {
      title: "Fonts, photos and hosting",
      body: (
        <p>
          Fonts and photos are served from this website itself, so loading a page doesn&apos;t tell Google Fonts or any other service that you
          visited. Like every website, the company that hosts it keeps short-lived technical logs (such as IP addresses) to keep the site
          secure and running.
        </p>
      ),
    },
    {
      title: "Your rights",
      body: (
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 you can ask what personal data we hold about you, ask us to correct
          or erase it, and complain if you are unhappy with how we handled it. Write to{" "}
          <a href={`mailto:${contact.email}`} className="text-brand-accent underline decoration-brand/40 underline-offset-4">
            {contact.email}
          </a>{" "}
          or call {contact.phoneDisplay}.
        </p>
      ),
    },
  ];

  return (
    <PageTransition>
      <article className="container-site pb-section pt-32 lg:pt-40">
        <header className="max-w-3xl">
          <SectionLabel>Privacy</SectionLabel>
          <h1 className="mt-6 font-display text-hero02 font-light">
            Your details <em className="font-normal text-brand-accent">stay yours.</em>
          </h1>
          <p className="mt-6 text-body01 text-foreground-secondary">Last updated {UPDATED}.</p>
        </header>

        <div className="mt-14 grid max-w-3xl gap-12">
          {sections.map((s, i) => (
            <section key={s.title} aria-labelledby={`p-${i}`} className="grid gap-4 border-t border-border-subtle pt-8 sm:grid-cols-[3rem_1fr]">
              <p aria-hidden="true" className="font-display text-heading03 text-brand tabular">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div>
                <h2 id={`p-${i}`} className="font-display text-heading02">
                  {s.title}
                </h2>
                <div className="prose-swk mt-4 text-body01 text-foreground-secondary">{s.body}</div>
              </div>
            </section>
          ))}
        </div>

        <p className="mt-16 max-w-3xl rounded-card border border-border-subtle bg-background-secondary/60 p-6 text-body02 text-foreground-subtle">
          {site.brand.demoNotice} This note describes how the demo itself works. A real store should have its policy reviewed by a lawyer
          before launch. Questions?{" "}
          <Link href="/contact" className="text-brand-accent underline decoration-brand/40 underline-offset-4">
            Contact us
          </Link>
          .
        </p>
      </article>
    </PageTransition>
  );
}
