# Build Brief: Monster Plumbing

## Business Context
- **Name**: Monster Plumbing (branded as "CT PLUMBERS" on website)
- **Industry**: Plumbing Services
- **Location**: Cape Town, South Africa
- **Established**: 1987 (30+ years)
- **Phone**: 0861 666 783
- **Emergency**: 082 415 9870
- **Email**: info@monsterplumbing.co.za
- **Address**: Unit 5, Gamib Park, 41 Stella Rd, Montague Gardens, Cape Town, 7441
- **Rating**: 5.0/5 on Google
- **Website**: monsterplumbing.co.za

## Pages to Build
- `/` (Home) — Hero with headline, services overview, testimonials, areas served, CTA
- `/services` — Full services breakdown with descriptions
- `/about` — Company story, 30+ years experience, team values
- `/contact` — Contact form, phone, email, address, map embed, service areas
- `/privacy-policy` — Standard privacy policy
- `/terms-of-service` — Standard terms

## Navigation
- Logo (top-left): "MONSTER PLUMBING" or "CT PLUMBERS"
- Nav items: Services, About, Contact
- CTA button: "Book a Local Plumber" → /contact
- Phone number visible in header: 0861 666 783

## Footer
- Phone: 0861 666 783
- Emergency: 082 415 9870
- Email: info@monsterplumbing.co.za
- Address: Unit 5, Gamib Park, 41 Stella Rd, Montague Gardens, Cape Town, 7441
- Quick links: Services, About, Contact, Privacy Policy, Terms
- Copyright: Monster Plumbing. All rights reserved.

---

## CONTENT LOCKS (verbatim text — DO NOT modify, rephrase, or rewrite)

### Hero
- Heading: "Fast, Affordable, and Reliable Plumbing Services in Cape Town"
- Subheading: "24/7 Emergency Service. 30+ Years Experience."
- CTA: "Book a Local Plumber"

### Services (use these exact names)
1. Leak Detection & Repair
2. Drain Unblocking
3. Water Meters & Water Systems
4. Geyser Installation
5. Bathroom & Kitchen Renovation
6. Plumbing Certificate of Compliance (COC)

### Why Choose Us (use these exact points)
- 24/7 availability including after-hours and weekends
- 30+ years of experience
- SANS and Health & Safety compliance
- Advanced technology for leak detection and drain services

### Reviews (use these exact quotes, word for word)
1. "Team was quick and efficient, very happy with the work they did. would recommend them to friends and family."
2. "Always friendly and helpful. Monster have come to our rescue numerous times. Professional, they get the job done, no worries!"
3. "Quick Reliable and Honest -- People I like to do business with. Thanks to All Divisions!!!!"

### Areas Served (use these exact area names)
- **Cape Peninsula**: CBD, Woodstock, Pinelands, Camps Bay
- **Northern Suburbs**: Bellville, Durbanville, Goodwood, Stikland, Brackenfell, Kraaifontein, Kuilsriver, Parow
- **Southern Suburbs**: Claremont, Constantia, Newlands, Kirstenhof, Plumstead, Kenilworth, Wynberg, Grassy Park, Hout Bay, Rondebosch, Muizenberg
- **West Coast**: Milnerton, Melkbosstrand, Atlantic Beach, West Beach, Grotto Bay, Atlantis, Yzerfontein, Langebaan, Darling, Table View, Parklands, Sunningdale

---

## Design Direction

### STOP. STUDY THE REFERENCES FIRST.

Before writing ANY code, open and study each reference image using the read_file tool:

- read_file: ./refs/ref-1.png — "Landscaping website — clean, bold, premium UX"
- read_file: ./refs/ref-2.png — "Home services booking app — modern UI"
- read_file: ./refs/ref-3.png — "Interior studio website — editorial design"
- read_file: ./refs/ref-4.png — "Legal service website — modern homepage UI"
- read_file: ./refs/ref-5.png — "Manufacturing service website — bold design"

From each reference, extract and internalize:
- Color usage patterns (how dark and light sections alternate)
- Typography scale (how large is the hero text vs body?)
- Whitespace rhythm (how much breathing room between sections?)
- Visual hierarchy (what draws the eye first, second, third?)
- Shape language (rounded vs sharp, geometric vs organic)

### Brand Colors
- Primary: #1a3c6b (dark navy blue) — headers, hero backgrounds, trust elements
- Accent: #f59e0b (warm orange) — CTAs, highlights, star ratings
- Background: #ffffff (white) — content sections
- Text: #1a1a1a (near black) — body copy
- Light: #f8fafc — alternate section backgrounds

### Typography Rules
- Use a STRONG, DISTINCTIVE font pairing from Google Fonts
- NEVER use: Space Grotesk, Lato, Inter, Roboto, Open Sans (these are overused AI defaults)
- GOOD options: DM Serif Display + DM Sans, Playfair Display + Source Sans Pro, Fraunces + Work Sans, Outfit + Libre Baskerville
- Headings: Bold, large, dramatic — minimum 48px on desktop for section titles
- Body: Clean, readable, 16-18px
- One font for personality (headings), one for clarity (body)
- Import via next/font/google — NEVER via CDN link tags

### Design Principles (CRITICAL — apply to every page)

1. **Font Contrast**: ONE dominant display font for headlines + ONE clean body font. The contrast between them creates visual tension.

2. **Star of the Show**: Every section has ONE element that commands attention. On the hero, it's the headline. On services, it's the numbered grid. On testimonials, it's the oversized quote mark. Never let everything compete equally.

3. **Visual Rhyming**: Pick ONE signature shape (rounded corners, diagonal cuts, or geometric overlays) and deploy it at 3 scales: macro (section dividers), meso (card treatments), micro (icon backgrounds, button shapes).

4. **Section Transitions**: Sections should NOT be separated by flat horizontal lines. Use overlapping elements, shaped dividers, background color shifts, or elements that break the grid between sections.

5. **Depth over Flatness**: Use subtle grain textures, glass-morphism accents, layered shadows, or gradient overlays to create depth. Flat design is dead.

6. **Text Opacity Hierarchy**: Use 3 opacity tiers for text — primary (100%), supporting (70%), tertiary (50%). This creates reading priority without needing different font sizes for everything.

7. **GSAP Scroll Animations**: CRITICAL. Every section should animate in on scroll. Use GSAP ScrollTrigger.
   - ALWAYS use `immediateRender: false` on every tween
   - Use `gsap.fromTo()` not `gsap.from()` to prevent flash-of-unstyled-content
   - Stagger child elements (0.1-0.15s delay between items)
   - Hero: fade up + slight scale (1s duration)
   - Services: stagger in from bottom (0.6s each)
   - Testimonials: slide in from sides
   - Stats/numbers: count up animation

8. **No Placeholder Images**: Do NOT use stock photos or placeholder images. Use solid colors, gradients, abstract geometric patterns, SVG illustrations, or icon-based visuals instead. The design must work without any images.

9. **Dark Hero, Light Content**: Hero section should use the dark navy (#1a3c6b) background with white text. Content sections alternate between white and light gray (#f8fafc). The CTA/footer section returns to dark navy.

10. **Phone Number is King**: The phone number (0861 666 783) should be visually prominent — in the hero, in a sticky header element, and in the CTA section. Use large, bold typography for it.

---

## Technical Environment (ALREADY SET UP — DO NOT MODIFY)

- Next.js 14.2.4 with App Router, TypeScript, Tailwind CSS 3
- node_modules has all packages installed (Next.js, Tailwind v3, GSAP, lucide-react)
- DO NOT run `npm install` or modify `package.json` (READ-ONLY)
- Write all files to `app/` directory (NOT `src/app/`)
- next.config.mjs already exists — only add `remotePatterns` if needed

## Technical Requirements

- Next.js 14.2.4, App Router, static export
- Add `output: 'export'` to next.config.mjs
- Tailwind CSS 3 — NEVER Tailwind v4
- `next/image` for ALL images (never raw `<img>` tags) — but since we have NO images, use div backgrounds, SVG icons, or CSS gradients
- `next/font/google` for ALL fonts — never CDN `<link>` tags
- GSAP + @gsap/react for all animations — already installed
- lucide-react for icons — already installed
- TypeScript strict mode
- All pages must be client components if they use GSAP (`"use client"`)
- Mobile-first responsive design (test at 375px, 768px, 1440px)

## Do NOT Use
- Tailwind v4
- Raw `<img>` tags
- CDN font links (use next/font/google)
- Clearbit (use logo.dev if needed)
- Space Grotesk, Lato, Inter, Roboto, or Open Sans fonts
- Placeholder/stock images
- Remotion
- Any external API calls

## After Building — Deploy

1. Run `npm run build` to verify the build succeeds
2. Fix any build errors
3. Initialize git, commit all files
4. Create a new GitHub repo: `gh repo create nocodeafrica/monster-plumbing --public --source=. --push`
5. Deploy to Vercel: `npx vercel --yes --prod`
6. Print the deployed URL
