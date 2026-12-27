"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { groups, inGroup } from "@/data/courses";
import { nav, site } from "@/data/site";
import { bands } from "@/lib/dna";
import { Icon } from "./Icon";
import { Pair } from "./ui";

const strip = bands("SIMS COLLEGE OF LIFE SCIENCES", 29);
const phoneMenu = [{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, ...nav, { label: "Gallery", href: "/gallery" }];

/** Name on the left, links beside it. The strip underneath is the college name in DNA, and it fills as you scroll. */
export function Header() {
  const path = usePathname();
  const [courses, setCourses] = useState(false);
  const [menu, setMenu] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const later = (open: boolean, wait: number) => { clearTimeout(timer.current); timer.current = setTimeout(() => setCourses(open), wait); };
  const here = (href: string) => (path === href ? "page" as const : undefined);

  useEffect(() => { setCourses(false); setMenu(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setCourses((was) => { if (was && bar.current?.querySelector(".sheet")?.contains(document.activeElement)) opener.current?.focus(); return false; });
      setMenu((was) => { if (was) toggle.current?.focus(); return false; });
    };
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setCourses(false); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", away);
    return () => { clearTimeout(timer.current); document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (menu) sheet.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <>
      <header className="bar" ref={bar} data-solid={courses || menu || undefined} onPointerLeave={(e) => e.pointerType === "mouse" && later(false, 160)}>
        <Link className="brand" href="/" aria-label={`${site.name}, home`}><img src="/sims-crest.webp" width={33} height={44} alt="" /><span><b>SIMS</b> College of Life Sciences</span></Link>
        <nav className="bar-nav" aria-label="Main">
          <button ref={opener} type="button" aria-expanded={courses} aria-controls="courses-sheet" data-on={path.startsWith("/courses") || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && later(true, 70)}
            onClick={(e) => { clearTimeout(timer.current); const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse"; setCourses((was) => mouse || !was); }}>Courses<Icon name="chevron" size={13} /></button>
          {nav.map((n) => <Link key={n.href} href={n.href} aria-current={here(n.href)} onPointerEnter={() => later(false, 60)}>{n.label}</Link>)}
        </nav>
        <a className="bar-call" href={site.phones[0].href}><Icon name="phone" size={16} />{site.phones[0].label}</a>
        <Link className="btn bar-cta" href="/admissions#enquiry"><Pair>Apply</Pair></Link>
        <button ref={toggle} type="button" className="burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu((m) => !m)}><Icon name={menu ? "close" : "menu"} size={26} /></button>
        <div className="sheet" id="courses-sheet" data-open={courses || undefined}><div className="wrap">
          {groups.map((g, i) => (
            <div key={g.id} style={{ "--i": i } as CSSProperties}><h2>{g.label}</h2><ul>{inGroup(g.id).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} aria-current={here(`/courses/${c.slug}`)} onClick={() => setCourses(false)}>{c.name}<span className="bands" style={{ backgroundImage: bands(c.name) }} /></Link></li>)}</ul></div>
          ))}
          <Link className="sheet-all" href="/courses" onClick={() => setCourses(false)}>Compare all courses<Icon name="arrow" size={16} /></Link>
        </div></div>
        <div className="strip" aria-hidden="true"><i style={{ backgroundImage: strip }} /><i style={{ backgroundImage: strip }} /></div>
      </header>
      <div className="menu" id="menu" data-open={menu || undefined} inert={!menu} ref={sheet}>
        <nav aria-label="Mobile">{phoneMenu.map((t, i) => <Link key={t.href} href={t.href} aria-current={here(t.href)} style={{ "--i": i } as CSSProperties} onClick={() => setMenu(false)}><i /><span>{t.label}</span><i /></Link>)}</nav>
        <div className="row"><Link className="btn" href="/admissions#enquiry" onClick={() => setMenu(false)}><Pair>Apply now</Pair></Link><a className="btn btn-line" href={site.phones[0].href}><Pair icon="phone">Call us</Pair></a></div>
      </div>
    </>
  );
}
