import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import type { Dictionary } from "@/i18n/types";
import { profile } from "@/lib/site";

export function SiteFooter({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="border-t border-border print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center">
        <div>
          <p>
            © {new Date().getFullYear()} {profile.name}. {t.rights}
          </p>
          <p className="mt-1">{t.builtWith}</p>
        </div>
        <ul className="flex items-center gap-2">
          <li>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full hover:bg-surface-2 hover:text-foreground">
              <LinkedinIcon className="size-4" />
            </a>
          </li>
          <li>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full hover:bg-surface-2 hover:text-foreground">
              <GithubIcon className="size-4" />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="E-mail" className="grid size-10 place-items-center rounded-full hover:bg-surface-2 hover:text-foreground">
              <Mail className="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
