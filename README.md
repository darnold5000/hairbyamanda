# Hair by Amanda

Premium one-page booking site for Amanda — an Indiana hairstylist specializing in blondes, lived-in color, dimensional brunettes, and beaded weft extensions.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Edit `src/config/site.ts` to update:

- Brand copy, announcement bar, and contact info
- Gallery and hero images
- Salon location details

Booking links are configured in `src/lib/booking.ts` and open in a branded Cal.com modal.

To hide the announcement bar, set `announcement.enabled` to `false` in `src/config/site.ts`.

## Deploy

Built for [Vercel](https://vercel.com). Connect the `hairbyamanda` repo and deploy.

Set `NEXT_PUBLIC_SITE_URL` in production for correct metadata and Open Graph URLs.

## Booking

Appointments are managed through Cal.com:

- Cut
- Color
- Consultation

The embed opens in a modal so visitors stay on the site.
