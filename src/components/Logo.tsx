import { FullPhoto } from "@/components/FullPhoto";
import Link from "next/link";

type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="APEX LINER accueil">
      <span className="block w-[9.2rem] overflow-hidden rounded-xl sm:w-60 sm:rounded-2xl">
        <FullPhoto src="/images/apex-liner-hero-banner.jpeg" alt="APEX LINER" sizes="240px" priority />
      </span>
      {!compact && (
        <span className="sr-only font-display text-sm font-extrabold uppercase tracking-[0.28em] text-white transition group-hover:text-white/80">
          APEX LINER
        </span>
      )}
    </Link>
  );
}
