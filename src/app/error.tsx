"use client";
import { Pair } from "@/components/ui";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="plain"><div className="wrap"><h1>Something went wrong</h1><p className="plain-lead">The page did not load properly. Please try again.</p><button type="button" className="btn" onClick={reset}><Pair>Try again</Pair></button></div></section>;
}
