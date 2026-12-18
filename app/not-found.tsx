import Link from "next/link";

export default function NotFound() {
  return (
    <div className="in sub">
      <h1>That page isn&apos;t here</h1>
      <p className="lead">It may have moved when the site was rebuilt.</p>
      <Link className="btn" href="/">
        Go to the home page
      </Link>
    </div>
  );
}
