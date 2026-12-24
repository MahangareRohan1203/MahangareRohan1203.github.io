# Portfolio

Built with [Astro](https://astro.build), hosted on GitHub Pages.

## Changing the content

You only need the `content` folder. No code changes.

- **All text and links:** `content/site.json`. You can edit it directly on GitHub; the site rebuilds after each commit to `master`.
- **Images:** put the file in `content/images`, then use its name in the JSON, for example `"image": "skills/kafka.png"`.
- **Photo size:** `photoZoom` in the `home` block. Lower zooms out, higher zooms in (0.66 to 1.5). `photoTop` moves it: lower is up, higher is down.
- **Resume:** replace the file in Google Drive and keep the same link (`resumeUrl`).
- **Add a skill, job or project:** copy an existing block in its list and edit it. Remove a block to hide it.
- **No logo?** Leave out `image` and use `"icon": "cloud"`. Names are on [Unicons](https://iconscout.com/unicons/free-line-icons), without the `uil-` prefix.
- **Bold text:** write `**word**` in descriptions, bullet points and About paragraphs.
- **Case study page:** add a `caseStudy` block to a project, as StreamSphere does.

If the JSON has a mistake, the build stops and names the field. The live site keeps running on the last good version.

The link preview image, `public/og.png`, is a picture, so its text does not follow the JSON.

## Running locally

`npm install`, then `npm run dev`. `npm run build` checks everything and writes the site to `dist/`.

In the repo, Settings > Pages > Source must be "GitHub Actions".
