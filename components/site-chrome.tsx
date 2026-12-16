import { CalendarDays, Check, Menu, X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Lightbox } from "@/components/lightbox";
import { SiteFooter } from "@/components/site-footer";
import { ScrollEffects } from "@/components/scroll-effects";
import { GumSprig, HillsAndDots, PaintedSun } from "@/components/landscape";
import { WaveDivider } from "@/components/outback-scene";
import { animalDataUri, type AnimalKind } from "@/components/ui/australian-animals";
import { withBase } from "@/lib/base-path";
import { links, nav } from "@/lib/site-content";

export const display = "font-[family-name:var(--font-display)] font-medium";
export const hand = "font-[family-name:var(--font-hand)] font-bold";

export const COLORS = {
  cream: "#f9f1e4",
  white: "#fffdf8",
  sand: "#f8efe1",
  sage: "#eef0e0",
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" aria-hidden="true" className={`h-3 w-24 text-[#b3c091] ${className}`}>
      <path
        d="M2 6 C12 -1 18 13 28 6 S44 -1 54 6 S70 13 80 6 S96 -1 106 6 S116 11 118 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The centre's logo (transparent PNG, so it sits on any background). */
export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label="Edu-Play Early Education Centre — home" className="inline-flex shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase("/images/logo.png")}
        alt="Edu-Play Early Education Centre"
        className={variant === "dark" ? "h-20 w-auto sm:h-24" : "h-16 w-auto sm:h-24 lg:h-28"}
      />
    </Link>
  );
}

export function InkAnimal({
  kind,
  className = "",
  flip = false,
}: {
  kind: AnimalKind;
  className?: string;
  flip?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={animalDataUri(kind)}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[2px_4px_0_rgba(27,23,20,0.12)] ${flip ? "-scale-x-100" : ""} ${className}`}
    />
  );
}

export function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  center = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  center?: boolean;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div data-reveal className={`flex flex-col gap-3 ${center ? "items-center text-center" : ""}`}>
      {eyebrow && <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#5d6b3a]">{eyebrow}</span>}
      <Tag className={`${display} text-balance text-4xl leading-[1.05] sm:text-5xl`}>{title}</Tag>
      <Wave />
    </div>
  );
}

/** Renders <Link> for site routes and a new-tab <a> for external URLs. */
export function SmartLink({ href, className, children, ...rest }: { href: string; className?: string; children: ReactNode } & Record<string, unknown>) {
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

const primaryClass =
  "inline-flex items-center gap-2 rounded-full border border-[#1b1714]/20 bg-[#5d6b3a] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#4a5630] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5d6b3a]";
const secondaryClass =
  "inline-flex items-center gap-2 rounded-full border border-[#1b1714]/20 bg-[#fffdf8] px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 hover:bg-[#b3c091]";

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className={primaryClass}>
      {children}
    </SmartLink>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className={secondaryClass}>
      {children}
    </SmartLink>
  );
}

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 text-[15px] font-semibold text-[#4a5630] xl:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-2 transition hover:bg-[#5d6b3a]/10 hover:text-[#2f3820]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <details className="group relative xl:hidden">
            <summary
              aria-label="Menu"
              className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-[#fffdf8]/80 text-[#4a5630] ring-1 ring-[#5d6b3a]/20 [&::-webkit-details-marker]:hidden"
            >
              <Menu className="size-5 group-open:hidden" />
              <X className="hidden size-5 group-open:block" />
            </summary>
            <nav className="absolute right-0 top-12 flex w-56 flex-col rounded-3xl bg-[#fffdf8] p-2 text-[15px] font-semibold text-[#4a5630] shadow-[0_18px_40px_-16px_rgba(59,42,26,0.45)] ring-1 ring-[#5d6b3a]/15">
              {nav.map((item) => (
                <Link key={item.label} href={item.href} className="rounded-2xl px-4 py-2.5 transition hover:bg-[#5d6b3a]/10">
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
          <a
            href={links.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Edu-Play on Facebook"
            className="hidden size-10 sm:flex items-center justify-center rounded-full bg-[#fffdf8]/80 text-[#4a5630] ring-1 ring-[#5d6b3a]/20 transition hover:bg-[#1877f2] hover:text-white"
          >
            <FacebookIcon className="size-4" />
          </a>
          <a
            href={links.bookTour}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#5d6b3a] px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_-8px_rgba(74,86,48,0.8)] transition hover:-translate-y-0.5 hover:bg-[#4a5630] sm:px-6 sm:py-3 sm:text-base"
          >
            <CalendarDays className="size-4 sm:size-5" /> Book a Tour
          </a>
        </div>
      </div>
    </header>
  );
}

/** Page wrapper: scroll effects, header and footer around the content. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-clip bg-[#f9f1e4] text-[#3b2a1a]">
      <ScrollEffects />
      <Lightbox />
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

/** Short outback banner used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  animal = "kangaroo",
  flip = false,
  fill = COLORS.cream,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  animal?: AnimalKind;
  flip?: boolean;
  fill?: string;
}) {
  return (
    <section data-parallax-scope className="relative overflow-hidden bg-[#f9f1e4]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <GumSprig className="absolute -left-12 -top-10 hidden w-44 opacity-90 md:block" />
        <PaintedSun className="absolute right-[5%] top-24 w-24 sm:w-32 lg:right-[10%]" />
        <HillsAndDots tall={false} className="absolute inset-x-0 bottom-0 h-[150px] sm:h-[190px]" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col gap-5 px-4 pb-44 pt-36 sm:px-6 sm:pb-52 sm:pt-44">
        <div data-intro className="flex max-w-3xl flex-col gap-4">
          {eyebrow && (
            <span className="w-fit rounded-full bg-[#fffdf8]/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#5d6b3a] ring-1 ring-[#5d6b3a]/20">
              {eyebrow}
            </span>
          )}
          <h1 className={`${display} text-balance text-4xl leading-[1.05] text-[#4a5630] sm:text-6xl`}>{title}</h1>
          {intro && <p className="max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">{intro}</p>}
        </div>
        <div className="pointer-events-none absolute bottom-[64px] right-[4%] w-28 sm:bottom-[70px] sm:w-40 lg:right-[8%] lg:w-48">
          <InkAnimal kind={animal} flip={flip} className="w-full animate-bob" />
        </div>
      </div>
      <WaveDivider fill={fill} className="relative" />
    </section>
  );
}

/** Content section with a background colour and optional wavy bottom seam. */
export function Section({
  children,
  bg = COLORS.cream,
  next,
  id,
  className = "",
}: {
  children: ReactNode;
  bg?: string;
  next?: string;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`relative overflow-hidden ${className}`} style={{ background: bg }}>
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:pb-28">{children}</div>
      {next && <WaveDivider fill={next} />}
    </section>
  );
}

/** Tick list, used for benefits and skills. */
export function Checklist({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li key={item} data-reveal className="flex gap-3 leading-relaxed">
          <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-[#1b1714]/20 bg-[#b3c091]">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <span className="opacity-90">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Scrapbook tile with an animal and a label, used where a photo would go. */
export function IllustratedTile({
  animal,
  label,
  tint = "bg-[#e2e7cf]",
  className = "",
  flip = false,
}: {
  animal: AnimalKind;
  label?: string;
  tint?: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <div className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden p-6 text-center ${tint} ${className}`}>
      <InkAnimal kind={animal} flip={flip} className="relative w-[55%] max-w-40 animate-bob" />
      {label && <span className={`${display} relative text-xl sm:text-2xl`}>{label}</span>}
    </div>
  );
}

/** Cream tile with the centre's logo. */
export function LogoTile({ caption, className = "" }: { caption?: string; className?: string }) {
  return (
    <div className={`relative flex flex-col items-center justify-center gap-4 overflow-hidden bg-[#f9f1e4] p-8 text-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase("/images/logo.png")} alt="" className="relative w-[70%] max-w-xs" />
      {caption && <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-[#5d6b3a]">{caption}</span>}
    </div>
  );
}

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-col gap-4 text-base leading-relaxed opacity-85 sm:text-lg ${className}`}>{children}</div>;
}

export function InkCard({ children, className = "", tint = "bg-[#fffdf8]" }: { children: ReactNode; className?: string; tint?: string }) {
  return (
    <div data-reveal className={`ink-card relative overflow-hidden rounded-3xl ${tint} ${className}`}>
      {children}
    </div>
  );
}

