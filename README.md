# VIVAAN — The Royal Celebration

A mobile-first, single-page digital invitation for Vivaan's ear piercing ceremony, built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` to create the production build, then `npm start` to serve it.

## Event configuration

Event details and the countdown target are defined near the top of `app/page.tsx`. The countdown uses the explicit `+05:30` India Standard Time offset, so it remains correct for visitors in other time zones. The directions link is the `mapUrl` constant. Set `hostContactNumber` there to a country-code-prefixed WhatsApp number using digits only; leave it empty to use WhatsApp's share flow. RSVP responses are composed on-device and opened in WhatsApp; no guest response is sent automatically.

## Notes

- No family or child photographs are used. Temple artwork is custom inline SVG.
- Background audio never autoplays. The music toggle plays a quiet synthesized instrumental motif through the Web Audio API after visitor interaction.
- The Google Fonts import is optional; system serif and sans-serif fallbacks are included.
