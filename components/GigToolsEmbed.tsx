import Script from "next/script";

/** A GigTools website widget. GigTools' embed.js resizes the frame to fit its content. */
export function GigToolsEmbed({ src, title, minHeight }: { src: string; title: string; minHeight: number }) {
  return (
    <>
      <iframe className="embed" src={src} title={title} data-gigtools-embed loading="lazy" style={{ height: minHeight }} />
      <Script src="https://app.gigtools.net/embed.js" strategy="afterInteractive" />
    </>
  );
}
