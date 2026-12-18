import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press Kit",
  description: "Press kit for clean comedian Brian Kohatsu: a short bio for programs and introductions, a high-resolution stage photo and video clips.",
  alternates: { canonical: "/press" },
};

export default function Press() {
  return (
    <div className="in sub">
      <h1>Press kit</h1>
      <p className="lead">Everything you need to promote a show with Brian.</p>
      <div className="two">
        <div>
          <Image className="photo" src="/brian-kohatsu-press.jpg" alt="Brian Kohatsu on stage holding a microphone" width={2576} height={1981} sizes="(max-width: 860px) 100vw, 620px" />
          <a className="btn" href="/brian-kohatsu-press.jpg" download>
            Download photo
          </a>
        </div>
        <div>
          <h3>Bio</h3>
          <p>
            Brian Kohatsu spent 20 years as an award-winning director before trading the camera for a microphone. He found his footing in radio, gained national attention on SiriusXM and trained with several improv troupes before moving to stand-up. His special, WHAM!!, won a Telly Award.
          </p>
          <p>Brian performs clean comedy at clubs, casinos, churches and corporate events around the country.</p>
          <h3>Video</h3>
          <p>
            <a href={site.links.demo}>Comedy demo</a>, <a href={site.links.teaser}>WHAM!! teaser</a>, <a href={site.links.dryBar}>Dry Bar Comedy</a>
          </p>
          <h3>Booking</h3>
          <p>
            <Link href="/#book">Send a booking request</Link> or email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
