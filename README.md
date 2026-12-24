# Rohan Mahangare | Portfolio

Personal portfolio of Rohan Mahangare, Java Backend Engineer.

**Live site:** https://mahangarerohan1203.github.io

## Tech stack

- [Astro](https://astro.build) static site, written in TypeScript
- Plain CSS, Poppins font and Unicons icons, all served from the site itself
- Content stored in one JSON file and checked at build time
- GitHub Actions for build and deploy, GitHub Pages for hosting

## Project structure

```
content/
  site.json        all text, links and settings
  images/          photo, logos and project images
src/
  content.ts       loads and checks site.json
  layouts/         shared page shell: header, footer, SEO tags
  pages/           home page, project case studies, 404
  components/      icon component
  styles/          stylesheet
public/            favicon, robots.txt, link preview image
.github/workflows/ build and deploy workflow
```

## Updating the content

Only the `content` folder needs to change. No code changes are required.

- **Text and links:** edit `content/site.json`. It can be edited directly on GitHub.
- **Images:** add the file to `content/images`, then use its name in the JSON, for example `"image": "skills/kafka.png"`.
- **Profile photo:** `photo` in the `home` block. `photoZoom` sets the size (0.66 to 1.5; lower zooms out) and `photoTop` moves it (lower is up).
- **Resume:** replace the file in Google Drive and keep the same link (`resumeUrl`).
- **Skills, jobs and projects:** copy an existing block in its list and edit it. Remove a block to hide it.
- **Skill without a logo:** leave out `image` and use `"icon": "cloud"`. Icon names are listed on [Unicons](https://iconscout.com/unicons/free-line-icons), without the `uil-` prefix.
- **Bold text:** write `**word**` in descriptions, bullet points and About paragraphs.
- **Contact form messages:** the popup text shown after sending is in the `contact` block.
- **Case study page:** add a `caseStudy` block to a project, as StreamSphere does.

If the JSON has a mistake, such as a misspelled field or a missing image, the build stops and names the field. The live site stays on the last good version.

The link preview image, `public/og.png`, is a picture, so its text does not follow the JSON.

## Running locally

Requires Node.js 22.23.4 or later.

```
npm install
npm run dev       # local preview with live reload
npm run build     # type-check and build into dist/
npm run preview   # serve the built site
```

## Deployment

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

One-time setup: in the repository, set Settings > Pages > Source to "GitHub Actions".

## Contact

- Email: mahangarerohan@gmail.com
- LinkedIn: https://www.linkedin.com/in/mahangarerohan1203/
