# INPSE School Reimagined

"I want us to work on the design and make all the pages use the same color theme and other stuff, and also we can add 3D design."

Rebuild this existing school website from its public GitHub repo, keeping all its content, pages and photos, with a new unified design: https://github.com/kungfamoux/inpse-school-hub (clone it; it's a Vite + React + Tailwind + shadcn/ui site for International Nursery and Primary School Enugu, INPSE). Use the repo's real photos and staff pictures from src/assets, and its content from src/data/schoolInfo.ts and the pages.

## Locked (the user chose these)
- Pages stay the same: Home (hero, values, curriculum, get involved), About Us, Newsletter, Gallery, Contact Us (with the EmailJS contact form exactly as it works now), plus 404.
- One colour theme for every page, taken from the school logo: navy as primary, sky blue as secondary, white, plus one warm accent for buttons/highlights. The user picked "Logo navy + sky blue" over keeping the current slate + gold. All colours defined once as theme tokens; no hard-coded colour classes in pages.
- 3D level: "3D hero + tilt cards" (chosen over "subtle depth only" and "3D on every page"): a 3D hero scene on Home with floating school objects (books, globe, pencils, ABC blocks) in the school colours that react to the mouse, and a gentle 3D tilt on cards (values, curriculum, staff, gallery photos). Lighter fallback on phones/slow devices and for reduced-motion users, so it stays fast for parents on mobile data.
- Same shared parts on all pages: one page-banner component, one section heading style, one card style, one button style, same entrance/hover motion on every page (Contact and Newsletter currently have none).

## Problems found in the current code to fix
- Pages mix three looks: Home/About/Gallery use slate + amber, Contact/Newsletter use blue/indigo/grey, Navigation/Footer use the theme tokens.
- Unused style files: About.module.css, HeroSection.module.css, CurriculumSection.module.css, App.css — drop them.
- logo.jpg has a black square background, showing as a black box in header/footer — give it a transparent background.
- No custom font set.
- Unused Chatbot.tsx and EnrollmentSection — leave out.

## Open (decide yourself)
Fonts, the exact accent colour, 3D implementation, layout details, accessibility and contrast, responsive layouts.

Build a real working site, not a clickable prototype. Check every page on phone, tablet and desktop for consistent colours, readable contrast and load speed.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b37e266c-6543-4925-aea1-1c3ee0f85a25).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
