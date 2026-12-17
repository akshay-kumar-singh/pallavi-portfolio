# Pallavi Sah — Portfolio

Personal portfolio site built with Next.js 14 (App Router), Tailwind CSS and Framer Motion.
Theme: light aqua with deep teal ink and a single teal accent.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to out/
```

## Edit the content

All text lives in `src/app/data/` — no need to touch the components.

| File | What it holds |
| --- | --- |
| `site.js` | Name, contact links, hero text, stats, about, skills, education |
| `experience.js` | Jobs and the impact numbers |
| `projects.js` | Project case studies and their live / source links |

Any link left as `""` is hidden on the page until it is filled in.

- **Photo:** the current picture is a placeholder illustration. Replace `public/images/avatar.jpg`
  with a square photo (same name), or put a new file in `public/images/` and change `photo` in `site.js`.
- **Resume:** replace `public/Pallavi_Sah_Resume.pdf` with the latest PDF (same name).

## Deploy on Netlify

1. Push this folder to its own GitHub repository.
2. In Netlify: **Add new site → Import an existing project →** pick the repo.
   Build settings come from `netlify.toml` (`npm run build`, publish `out`, Node 22).
3. After the first deploy: **Site configuration → Forms → Enable form detection**, then redeploy once.
   Add an email under **Forms → Form notifications** to get contact-form messages by email.

## Credits

Placeholder avatar: illustration by “OnACreativeSpiral” on Pixabay (pixabay.com/illustrations/anime-girl-woman-fantasy-manga-8990551) — Pixabay Content License (free to use, no attribution required).
