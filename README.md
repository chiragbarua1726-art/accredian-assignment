# Accredian Enterprise Recreation

A responsive Next.js App Router recreation of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page. The implementation focuses on clean structure, reusable sections, smooth in-page navigation, and a mock lead capture flow powered by a Next.js API route.

## Live Links

- Vercel deployment: add your deployed URL here after publishing
- GitHub repository: add your repository URL here after pushing

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

4. Optional: inspect the mock enquiry submissions:

   ```bash
   curl http://localhost:3000/api/leads
   ```

## Approach

- Recreated the reference site as a single-scroll enterprise landing page using the Next.js App Router.
- Structured the UI around reusable sections and shared data in `lib/site-data.ts` so copy and cards can be updated without rewriting layout code.
- Added responsive header navigation, mobile menu, FAQ accordion, testimonials, CTA sections, and a mock lead form.
- Built the bonus lead capture feature with `POST /api/leads` and temporary JSON storage for local/demo validation.
- Chose a slightly more editorial visual treatment rather than a literal asset-for-asset clone, in line with the brief to prioritize clarity and structure over pixel-perfect duplication.

## Project Structure

- `app/page.tsx`: main landing page composition
- `app/api/leads/route.ts`: mock API integration for lead capture
- `components/`: reusable UI building blocks
- `lib/site-data.ts`: shared navigation and section content data

## AI Usage

### Where AI helped

- Translating the assignment brief into a structured implementation plan
- Mapping the reference site's content architecture before coding
- Accelerating the first pass of section layout, copy organization, and component breakdown
- Drafting the README structure and documenting tradeoffs clearly

### What was modified or improved manually

- Refined the component hierarchy so the page reads cleanly and stays maintainable
- Reworked the visual language to feel more intentional instead of using boilerplate starter styles
- Adjusted section flow, interaction details, and responsive spacing to better match a polished landing page experience
- Implemented the mock API route and form behavior with explicit validation and user feedback

## Improvements With More Time

- Replace placeholder partner tiles with approved brand assets or custom illustrations
- Connect the lead form to a persistent backend such as Supabase, PostgreSQL, or HubSpot
- Add section reveal animations and active-link highlighting based on scroll position
- Expand the FAQ and testimonials with CMS-backed content
- Add automated UI tests and Lighthouse performance checks

## Deployment

This project is ready for Vercel deployment.

1. Push the code to GitHub
2. Import the repository into Vercel
3. Build command: `npm run build`
4. Output settings: default Next.js configuration

## Verification

- `npm run lint`
- `npm run build`
# accredian-assignment
# accredian-assignment
