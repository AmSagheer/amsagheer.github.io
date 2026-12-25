# amsagheer.github.io

Personal site of Abdullah M. Sagheer, built with [Astro](https://astro.build). The look follows the [AstroWind](https://github.com/arthelokyo/astrowind) theme, and the icons are from [Tabler](https://tabler.io/icons) (both MIT).

## Publish
1. Put this project in a **public** repository named `amsagheer.github.io`, on the `main` branch.
2. In Settings > Pages, set **Source** to **GitHub Actions**.
3. Every push to `main` then updates https://amsagheer.github.io.

## Write a blog post
Add a file such as `src/content/blog/my-post.md`:

    ---
    title: My post
    summary: One sentence for the list page.
    date: 2027-01-15
    draft: false
    ---

    The text, in Markdown.

A post with `draft: true` stays off the site, but its file is still readable in a public repository.

## Change content
| What | Where |
|---|---|
| Email and profile links | `src/site.ts` |
| Publications | `src/data/publications.ts` |
| CV | `src/pages/cv.astro` |
| Film on the home page | `src/components/Film.astro`, files in `public/film/` |
| Achievements and training | `src/pages/achievements.astro` |

After changing the CV, remake the PDF: `npm run build`, `npm run preview`, then `npm run cv-pdf` in a second terminal (needs Playwright). Or print the CV page to PDF and save it as `public/Abdullah-Sagheer-CV.pdf`.

## Private files (/admin)
GitHub Pages cannot keep files private, so they are stored in Supabase.
1. Create a project at supabase.com.
2. Authentication > Users: add yourself, with a long, unique password. Copy the User UID.
3. Turn off new sign-ups in the Authentication settings.
4. Put your UID in both places in `supabase/setup.sql` and run it in the SQL Editor. Don't commit the edited file.
5. Copy the project URL and the **publishable** key into `src/site.ts`. Never use the secret or `service_role` key.
6. Publish, open `/admin/`, log in and scan the QR code with an authenticator app.
7. Before storing anything sensitive, upload a test file and check that a private browser window cannot open it.

Free Supabase projects pause when unused and are not backed up. Keep your own copy of every file.

## Run it on your computer
Needs Node 22.12 or newer: `npm install`, then `npm run dev`. Drafts are visible in this mode.
