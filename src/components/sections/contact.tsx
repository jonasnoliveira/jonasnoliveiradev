import { ArrowUpRight, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import type { Dictionary } from "@/i18n/types";
import { profile } from "@/lib/site";

function Channel({ href, icon, label, value, external }: { href: string; icon: ReactNode; label: string; value: string; external?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/50"
      >
        <span className="grid size-10 place-items-center rounded-lg bg-surface-2 text-primary [&_svg]:size-5">{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-muted">{label}</span>
          <span className="block truncate text-sm font-medium">{value}</span>
        </span>
        <ArrowUpRight aria-hidden="true" className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </a>
    </li>
  );
}

export function Contact({ t }: { t: Dictionary["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="contact-title" index="05" kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

        <div className="grid gap-10 lg:grid-cols-[22rem_1fr]">
          <ul className="space-y-3">
            <Channel href={`mailto:${profile.email}`} icon={<Mail />} label={t.channels.email} value={profile.email} />
            <Channel href={profile.linkedinUrl} icon={<LinkedinIcon />} label={t.channels.linkedin} value={profile.linkedinHandle} external />
            <Channel href={profile.githubUrl} icon={<GithubIcon />} label={t.channels.github} value={profile.githubHandle} external />
            <Channel href={profile.whatsappUrl} icon={<WhatsappIcon />} label={t.channels.whatsapp} value={profile.phoneDisplay} external />
          </ul>

          <ContactForm t={t.form} />
        </div>
      </div>
    </section>
  );
}
