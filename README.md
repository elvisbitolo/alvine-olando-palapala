# Hon. Alvin Olando Palapala — Campaign Profile

A premium, responsive Next.js profile website for **Hon. Alvin Olando Palapala**, the serving MCA for Kitisuru Ward and aspiring Member of Parliament for Westlands Constituency in 2027.

The site presents his public service record, political affiliation, constituency focus, and campaign vision in a polished editorial style built for trust, clarity, and mobile performance.

## Highlights

- Premium navy-and-gold visual identity
- Responsive layout for desktop, tablet, and mobile
- Editorial hero section with official portrait
- Public service timeline and key facts
- ODM party branding
- Priorities, constituency, and call-to-action sections
- Custom favicon, app icon, and Apple touch icon generated from his official portrait
- SEO-ready metadata and optimized Next.js image handling

## Tech Stack

- Next.js 16
- React 19
- App Router
- CSS Modules
- `next/font` typography
- `next/image` optimization
- ESLint

## Project Structure

```text
mp/
├── src/
│   └── app/
│       ├── apple-icon.png        # Apple touch icon
│       ├── favicon.ico           # Browser favicon
│       ├── globals.css           # Global design tokens and resets
│       ├── icon.png              # Web app icon
│       ├── layout.js             # Root layout, fonts, metadata
│       ├── page.js               # Homepage content
│       └── page.module.css       # Page-specific premium styling
├── public/
│   └── images/
│       └── alvine-olando.jpeg    # Hero portrait supplied for the campaign
├── next.config.mjs               # Image remote patterns and Next.js options
├── package.json
└── README.md
```

## Getting Started

From the project directory:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

Run linting:

```bash
npm run lint
```

Run a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Deployment

This project is ready for deployment on Vercel or any Node.js-compatible hosting platform.

For Vercel:

1. Import the GitHub repository into Vercel.
2. Keep the default Next.js build settings.
3. Deploy the `main` branch.
4. Configure a custom domain if needed.

## Image Sources

The current site uses the supplied local campaign portrait and public-source supporting imagery:

- Hero portrait: `public/images/alvine-olando.jpeg`
- Favicon/app icons: generated from the previously supplied official portrait
- Supporting photography: Unsplash

Replace remaining remote supporting images with locally hosted campaign photography before launch when approved assets are available.

## Contact Details

The homepage and footer currently display the campaign contact details supplied for the profile:

- Email: `olandoalvin200@gmail.com`
- Phone: `0797 910782`
- Instagram: [`@honalvinolandopalapala`](https://www.instagram.com/honalvinolandopalapala/)

These appear in the call-to-action and footer sections, with email using a `mailto:` link, phone using a `tel:` link, and Instagram opening in a new tab.

## Content Note

Biographical information, election history, party affiliation, and political aspiration were compiled from publicly available sources. Review and approve all wording, imagery, contact details, and legal disclaimers before public campaign use.

## Repository

GitHub: [alvine-olando-palapala](https://github.com/elvisbitolo/alvine-olando-palapala)

Built with care for Westlands.
