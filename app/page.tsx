import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GigToolsEmbed } from "@/components/GigToolsEmbed";
import { ShowList } from "@/components/ShowList";
import { getShows, type Entry } from "@/lib/gigtools";
import { merch, rooms, site, tracks } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Person and upcoming public shows as structured data, so dates can appear in search results */
function schema(entries: Entry[]) {
  const person = { "@type": "Person", "@id": `${site.url}/#brian`, name: site.name, jobTitle: "Comedian", url: site.url, image: `${site.url}/share.jpg`, sameAs: Object.values(site.social) };
  const events = entries
    .filter((e) => e.kind === "show" && !e.isPrivate && e.venue.city)
    .map((e) => ({
      "@type": "ComedyEvent",
      name: e.title,
      startDate: e.startsAt,
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@type": "Place", name: e.venue.name ?? e.title, address: { "@type": "PostalAddress", streetAddress: e.venue.street ?? undefined, addressLocality: e.venue.city, addressRegion: e.venue.state, addressCountry: "US" } },
      performer: { "@id": person["@id"] },
      url: e.link?.href,
    }));
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [person, ...events] }).replace(/</g, "\\u003c");
}

export default async function Home() {
  const entries = await getShows();
  const next = entries?.find((e) => e.kind === "show" && !e.isPrivate);
  const { links, gigtools } = site;
  return (
    <>
      <section className="hero">
        <Image className="stage" src="/brian-stage.jpg" alt="Brian Kohatsu on stage in a dark green shirt, holding a microphone" width={1862} height={1706} sizes="(max-width: 860px) 100vw, 48vw" preload />
        <div className="in">
          <div className="bill">
            <span className="award">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 1l3.3 7.2 7.7.9-5.7 5.3 1.500 7.700L12 18.300 5.200 22.100l1.500-7.700L1 9.100l7.700-.9z" />
              </svg>
              Telly Award winner, WHAM!!
            </span>
            <h1>Brian Kohatsu</h1>
            <p className="roles">Comedian, improviser, comedy writer, voice actor</p>
            <div className="row">
              <a className="btn" href={links.special}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="#17130b" />
                  <path d="M9.500 7v10l8-5z" fill="#ffa31a" />
                </svg>
                Watch new special
              </a>
              <Link className="btn line" href="/press">
                Get the press kit
              </Link>
            </div>
          </div>
          <div className="cards" id="watch">
            <div className="glass">
              <a className="screen" href={links.teaser} aria-label="Play the WHAM!! teaser on YouTube">
                <small>Brian Kohatsu</small>
                <strong>WHAM!!</strong>
                <i>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 2v20l17-10z" fill="#17130b" />
                  </svg>
                </i>
              </a>
              <div className="under">
                <span>Play the teaser</span>
                <span className="row">
                  <a href={links.demo}>Comedy demo</a>
                  <a href={links.dryBar}>Dry Bar set</a>
                </span>
              </div>
            </div>
            <div className="glass meet">
              <h2>Meet Brian</h2>
              <p>
                An award-winning director for 20 years, now a stand-up comedian heard on SiriusXM. He plays clubs, casinos, churches and corporate events around the country, and keeps it clean.
              </p>
              <div className="seen">
                {["SiriusXM", "Dry Bar Comedy", "Telly Awards", "Stir Crazy"].map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
              <a className="more" href="#about">
                Read the full story
              </a>
            </div>
          </div>
        </div>
      </section>

      {next && (
        <div className="next">
          <div className="in">
            <span>Next show</span>
            <b>
              {next.date}, {next.title}
            </b>
            <a href="#shows">See all dates</a>
          </div>
        </div>
      )}

      <section className="band alt" id="shows">
        <div className="in">
          {entries ? (
            <ShowList entries={entries} />
          ) : (
            <>
              <div className="head">
                <h2>See Brian live</h2>
              </div>
              <GigToolsEmbed src={gigtools.shows} title="Brian Kohatsu's upcoming shows" minHeight={700} />
            </>
          )}
          <p className="small">
            <a href={gigtools.calendar}>Add Brian&apos;s shows to your calendar</a> or <a href={gigtools.fans}>join the fan club</a> to hear about new dates.
          </p>
        </div>
      </section>

      <section className="band kick">
        <div className="in">
          <h2>He&apos;s a kick in the pants!</h2>
          <Image className="chucks" src="/nunchucks.webp" width={1960} height={241} sizes="(max-width: 1168px) 100vw, 1120px" alt="Two microphones joined by a chain, like nunchucks" />
        </div>
      </section>

      <section className="band" id="rooms">
        <div className="in">
          <h2>He&apos;s played rooms like yours</h2>
          <div className="rooms">
            {rooms.map((r) => (
              <div key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <ul>
                  {r.list.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="small">
            <Link href="/clients">See the full client list</Link>
          </p>
        </div>
      </section>

      <section className="band alt" id="album">
        <div className="in two">
          <div>
            <h2>Secret Asian Man</h2>
            <p>Brian&apos;s debut album is pure sketch comedy: original characters, parodies and songs, voiced with a cast of friends and both of his kids.</p>
            <div className="row">
              <a className="btn" href={links.spotify}>
                Play on Spotify
              </a>
              <a className="btn line" href={links.album}>
                Other ways to listen
              </a>
            </div>
          </div>
          <div>
            <h3>On the album</h3>
            <ul className="tracks">
              {tracks.map(([name, time]) => (
                <li key={name}>
                  {name}
                  <span>{time}</span>
                </li>
              ))}
            </ul>
            <p className="small">Eight of the 16 tracks.</p>
          </div>
        </div>
      </section>

      <section className="band" id="about">
        <div className="in">
          <h2>He called &ldquo;cut&rdquo; on directing and picked up the mic</h2>
          <div className="story">
            <p>Brian spent 20 years as an award-winning director before comedy took over. Radio came first, then national attention on SiriusXM, then training with several improv troupes.</p>
            <p>That mix shows up on stage: quick characters, a director&apos;s timing and far too much pop culture knowledge. He&apos;s also a comedy writer, a voice actor and a member of the Clean Comedy Collective.</p>
          </div>
        </div>
      </section>

      <section className="band alt" id="store">
        <div className="in">
          <h2>Take some home</h2>
          <p className="small">Merch from Brian&apos;s &ldquo;Japanese Bedtime Story&rdquo; bit and the WHAM!! special.</p>
          <div className="shop">
            {merch.map((m) => (
              <a key={m.name} href={m.href ?? links.store}>
                <span>{m.name}</span>
                <b>{m.price}</b>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="book">
        <div className="in two">
          <div>
            <h2>Tell Brian about your event</h2>
            <p>The date and city matter most. Add a line about your audience and what the night is for.</p>
            <p>Prefer email?</p>
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <GigToolsEmbed src={gigtools.book} title="Book Brian Kohatsu" minHeight={1100} />
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema(entries ?? []) }} />
    </>
  );
}
