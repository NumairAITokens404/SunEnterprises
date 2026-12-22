# Sun Enterprises

An immersive portfolio website for Sun Enterprises, a Hyderabad-based fast-track prefab and dry-construction company operating since 2008.

## Highlights

- Palette-adapted logo based on the supplied rising-sun and architectural identity
- Scroll-driven cinematic hero and responsive navigation
- Source-led horizontal project timeline with public-gallery date context
- Filterable, animated project gallery using only authentic Sun Enterprises work
- Service, process, client, review and contact sections grounded in the supplied business profile
- Responsive, accessible interaction design with reduced-motion support
- Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verify

```bash
npm run lint
npm run build
```

Project photography comes from the supplied Sun Enterprises portfolio and the company's Google Business gallery. No synthetic project imagery is used.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Company content, project filters, gallery dialogs, and page sections |
| `app/globals.css` | Site styles and responsive layout |
| `components/` | Hero, logo, navigation, and timeline components |
| `public/projects/` | Project photography |

## Customize and deploy

Use Node.js 22 LTS and npm. Update the project data, timeline, company copy, and contact links in `app/page.tsx`; keep image paths aligned with assets in `public/projects/`.

Deploy as a Next.js application from the repository root. For a Node host, run `npm run build` followed by `npm start`. The company presentation does not require a database or application API keys.
