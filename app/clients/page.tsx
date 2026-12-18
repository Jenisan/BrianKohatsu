import type { Metadata } from "next";
import Link from "next/link";
import { clients } from "@/lib/clients";

export const metadata: Metadata = {
  title: "Client List",
  description: "Companies, charities, churches, schools, casinos and comedy clubs where clean comedian Brian Kohatsu has performed.",
  alternates: { canonical: "/clients" },
};

export default function Clients() {
  return (
    <div className="in sub">
      <h1>Where Brian has performed</h1>
      {clients.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <ul className="cols">
            {g.list.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="small">
        <Link className="btn" href="/#book">
          Book Brian
        </Link>
      </p>
    </div>
  );
}
