import { cacheLife } from "next/cache";
import { site } from "@/lib/site";

/** Bottom line of the footer: Brian's copyright, the GigTools credit and its trademark notice. */
export async function PoweredBy() {
  "use cache";
  cacheLife("days"); // keeps the year current
  return (
    <div className="in legal">
      <span>
        &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
      </span>
      <a className="gigtools" href="https://www.gigtools.net" target="_blank" rel="noopener">
        {/* Official GigTools mark in its dark-background colors (src/components/Logo.tsx in the GigTools repo) */}
        <svg viewBox="0 0 1005 774" width="36" height="28" aria-hidden="true">
          <path fill="#fff" d="M387 0H618L490 153H387A234 234 0 0 0 387 621H483V464H302L431 310H636V774H387A387 387 0 0 1 387 0ZM689 0H1005V154H561Z" />
          <path fill="#b49bff" d="M561 154H844V564A154 200 0 0 1 690 764V256H476Z" />
        </svg>
        <span>
          Powered by <b>GigTools&reg;</b>
        </span>
      </a>
      <small>GigTools&reg; is a registered trademark of GigTools, LLC.</small>
    </div>
  );
}
