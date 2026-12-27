import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { HelixStage } from "./HelixStage";
import { Icon, type IconName } from "./Icon";
import { Photo } from "./Photo";

export type From = "left" | "right" | "top" | "bottom" | "zip";
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Two halves that fit like a base pair: one pointed, one notched. They part a little on hover. */
export const Pair = ({ children, icon = "arrow" }: { children: ReactNode; icon?: IconName }) => <><span className="bp-a">{children}</span><span className="bp-b"><Icon name={icon} size={17} /></span></>;

export function Button({ href, children, icon, tone }: { href: string; children: ReactNode; icon?: IconName; tone?: "line" | "dark" }) {
  const cls = `btn${tone ? ` btn-${tone}` : ""}`;
  if (href.startsWith("/")) return <Link className={cls} href={href}><Pair icon={icon}>{children}</Pair></Link>;
  return <a className={cls} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}><Pair icon={icon}>{children}</Pair></a>;
}

/** A photo that unzips from its middle, or slides in from a side, with a slow drift inside its frame. */
export function Shot({ slug, sizes, from = "zip", wait = 0, className = "", focus, drift = 0.05 }: { slug: string; sizes: string; from?: From; wait?: number; className?: string; focus?: string; drift?: number }) {
  return (
    <figure className={`shot ${className}`} data-reveal={from} style={delay(wait)}>
      <div className="shot-in"><div className="shot-cut"><div className="shot-drift" data-parallax={drift}><Photo slug={slug} sizes={sizes} focus={focus} /></div></div></div>
    </figure>
  );
}

/** Opening of every inner page: words on one side, a tall photo on the other, and a helix turning on the seam. */
export function PageHero({ title, lead, photo, focus, code, children }: { title: string; lead: string; photo: string; focus?: string; code?: string; children?: ReactNode }) {
  return (
    <section className="top">
      <div className="top-photo"><div data-parallax="-0.08"><Photo slug={photo} sizes="(max-width: 899px) 100vw, 62vw" priority focus={focus} /></div></div>
      <HelixStage className="top-helix is-wide" text={`${code ?? title} `} drag />
      <HelixStage className="top-helix is-phone" axis="x" text={`${code ?? title} `} />
      <div className="wrap"><div className="top-copy"><h1>{title}</h1><p>{lead}</p>{children}</div></div>
    </section>
  );
}

export type Stop = { title: string; text: string; photo: string; focus?: string; more?: ReactNode; id?: string };
/** Places in the college joined to one long helix, like pairs on alternate sides. */
export function Tour({ stops }: { stops: Stop[] }) {
  return (
    <div className="tour">
      <div className="tour-spine"><HelixStage on="light" speed={0.12} roll={0.0055} fill={0.62} /></div>
      {stops.map((s, i) => (
        <article key={s.title} id={s.id} className={i % 2 ? "is-flip" : ""}>
          <Shot slug={s.photo} sizes="(max-width: 899px) 82vw, 42vw" focus={s.focus} />
          <span className="rung" data-reveal={i % 2 ? "right" : "left"} aria-hidden="true"><i /><i /></span>
          <div className="tour-text" data-reveal={i % 2 ? "left" : "right"} style={delay(120)}><h3>{s.title}</h3><p>{s.text}</p>{s.more}</div>
        </article>
      ))}
    </div>
  );
}

export function NextStep({ title, text, topic }: { title: string; text: string; topic?: string }) {
  return (
    <section className="next"><div className="wrap next-in">
      <div data-reveal="left"><h2>{title}</h2><p>{text}</p></div>
      <div className="row" data-reveal="right"><Button href={`/admissions${topic ? `?course=${encodeURIComponent(topic)}` : ""}#enquiry`}>Send an enquiry</Button><Button href="/contact" tone="line" icon="pin">Visit the college</Button></div>
    </div></section>
  );
}
