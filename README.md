# Ultimate Florida Real Estate — Website

A multi-page Next.js website starter for Ultimate Florida Real Estate, Inc.

## Pages
- `/` — Home
- `/about` — About Susanna Grubb
- `/gallery` — Florida lifestyle and property-style gallery
- `/communities` — Service areas
- `/reviews` — Client feedback
- `/contact` — Contact details and directions

## Run locally
1. Install Node.js (LTS).
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy to GitHub + Vercel
1. Create a GitHub repository.
2. Upload the contents of this folder (not the ZIP itself).
3. In Vercel, choose **Add New → Project**, import the repository, and deploy.
4. Framework preset should be detected as Next.js. No environment variables are required.

## Important content notes
- The supplied Florida photographs are used as lifestyle / illustrative gallery images. They are **not represented as current listings** or properties currently offered by the brokerage.
- The customer review wording is limited to the excerpts visible in the screenshots supplied by the site owner. Some source screenshots show a “More” link, so those review excerpts are not presented as complete reviews.
- Susanna's public profile sources differ on exact years of experience (21 years vs. over 23 years); the site therefore says “more than two decades” rather than choosing an unsupported exact number.
- Office hours can vary across directories; the contact page asks visitors to call ahead rather than displaying unverified hours.
- Please have Susanna approve her biography, testimonials, photos, contact details, service areas, and any required brokerage/licensing disclosures before publishing.
- The contact form opens the visitor's email app (mailto); it does not store or transmit submissions to a server. A backend form provider can be connected later if desired.

## Edit content
- Business details and service-area copy: `components/SiteData.js`
- Navigation and footer: `components/SiteChrome.js`
- Page content: files inside `app/`
- Styling: `app/globals.css`
- Images: `public/images/`
