import { HelixStage } from "@/components/HelixStage";
import { Button } from "@/components/ui";

export default function NotFound() {
  return <section className="plain plain-lost"><HelixStage className="lost-helix" on="light" drag /><div className="wrap"><h1>This page is a missing sequence</h1><p className="plain-lead">The address may have changed. Try the home page, or call us and we will help.</p><div className="row"><Button href="/">Go to the home page</Button><Button href="/contact" tone="dark" icon="phone">Contact us</Button></div></div></section>;
}
