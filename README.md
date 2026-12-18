# briankohatsu.com

Website for clean comedian Brian Kohatsu. Next.js 16 on Vercel (Jenisan team).

- **Shows and classes** come from Brian's public GigTools feed (`lib/gigtools.ts`), cached about an hour. If GigTools can't be reached, the GigTools widget shows instead. Titles with "class" or "showcase" go under the Classes tab. Gigs marked private in GigTools show only the date and city.
- **Booking form** is the GigTools booking widget, so requests land in Brian's GigTools account.
- **Text, links, prices and album tracks** are in `lib/site.ts`; the client list is in `lib/clients.ts`.

## Before the domain moves here

1. Replace the store. `links.store` and `links.coloringPage` in `lib/site.ts` still point at the old Weebly site, which goes away with the domain.
2. Set `SITE_LIVE=1` in Vercel and redeploy.
3. Set `GIGTOOLS_REFRESH_KEY` in Vercel, and save `https://www.briankohatsu.com/api/gigtools-refresh?key=<key>` in GigTools under Brian Kohatsu → Website widgets → Website refresh link.
4. Keep the email (MX) records for briankohatsu.com when changing DNS, or brian@briankohatsu.com stops working.

## Checks

`npx tsc --noEmit`, `npx eslint .`, `npm run build`
