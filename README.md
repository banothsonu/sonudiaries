# Sonu Diaries

Source for **[sonudiaries.com](https://sonudiaries.com)**: personal website, portfolio, projects, creative journal, photography and the *Letters from Sonu* newsletter.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · MDX · Vercel

---

## Quick start

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local   # optional: only needed for the real newsletter
npm run dev                  # http://localhost:3000
```

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Start the dev server with hot reload               |
| `npm run build`     | Production build (run this before opening a PR)    |
| `npm start`         | Serve the production build locally                 |
| `npm run lint`      | ESLint                                             |
| `npm run typecheck` | Generate route types and run the TypeScript check  |

---

## Project structure

```
app/                     Pages (App Router)
  page.tsx               Home: hero, projects, journal, newsletter
  about/                 /about
  projects/              /projects and /projects/[slug]
  journal/               /journal and /journal/[slug]
  photography/           /photography
  newsletter/            /newsletter
  contact/               /contact
  api/newsletter/        POST /api/newsletter (Brevo signup)
  sitemap.ts, robots.ts  SEO files, generated from content
  opengraph-image.tsx    Default social sharing image
components/              Navbar, footer, newsletter form, lists, MDX components
content/
  projects/*.mdx         One file per project
  journal/*.mdx          One file per journal entry
  photography.ts         Photo gallery list
lib/
  site.ts                Site name, URL, email, socials, navigation  ← edit me
  content.ts             Reads and sorts MDX content
  metadata.ts            Per-page SEO helper
public/photos/           Images
```

---

## Editing content

### Site details (name, email, socials, navigation)

Edit **`lib/site.ts`**. Placeholder values are marked `TODO`.

### Add a journal entry

1. Copy `content/journal/_template.mdx` to `content/journal/my-new-post.mdx`.
   The file name becomes the URL: `/journal/my-new-post`.
2. Fill in the frontmatter:

   ```yaml
   ---
   title: My new post
   summary: One or two sentences for lists, search results and social cards.
   date: 2026-12-24
   tags: [Travel, Photography]
   draft: false
   ---
   ```
3. Write the post in Markdown below the frontmatter.

### Add a project

Same as above, using `content/projects/_template.mdx`. Extra fields:

| Field      | Purpose                                         |
| ---------- | ----------------------------------------------- |
| `role`     | What you did, e.g. "Design & development"       |
| `link`     | Optional external URL                           |
| `featured` | `true` shows the project on the home page (max 3) |

### Writing tips

- **Drafts:** `draft: true` shows the post in `npm run dev` but hides it in production.
- Files starting with `_` (like the templates) are ignored.
- Markdown, GitHub-style tables and links all work. Internal links (`/about`) use client-side navigation.
- Extra components you can use in MDX:

  ```mdx
  <Callout>A highlighted note.</Callout>

  <Figure src="/photos/sunrise.jpg" alt="Describe the photo" caption="Optional caption" width={1600} height={1067} />
  ```

### Photography

1. Add images to `public/photos/` (JPG or WebP, around 2000px on the long edge is plenty).
2. Add an entry to `content/photography.ts` with `src`, `alt`, `width`, `height` and an optional `caption`/`location`.
3. Delete the `placeholder-*.svg` files and their entries.

Images are optimised automatically by `next/image`.

### Other placeholders to replace

- `app/about/page.tsx`: your story, the "Now" list and a portrait
- `app/page.tsx`: the home intro paragraph
- `lib/site.ts`: email and social links

---

## Newsletter (Brevo)

The signup form ("Letters from Sonu") posts to `/api/newsletter`.

**Without keys** it runs in *placeholder mode*: emails are validated but not stored, and visitors see a "preview mode" message.

**To go live:**

1. In Brevo, create a contact list and note its numeric **list ID**.
2. Create an API key: Brevo → *SMTP & API* → *API Keys*.
3. Add the variables to `.env.local` (local) and to **Vercel → Project → Settings → Environment Variables** (production):

   ```bash
   BREVO_API_KEY=xkeysib-...
   BREVO_LIST_ID=3
   # Optional, recommended: double opt-in
   BREVO_DOI_TEMPLATE_ID=5
   BREVO_DOI_REDIRECT_URL=https://sonudiaries.com/newsletter?confirmed=1
   ```
4. Redeploy. With `BREVO_DOI_TEMPLATE_ID` set, subscribers get a confirmation email first.

Never commit real keys: `.env*` files are git-ignored (except `.env.example`).

---

## SEO and accessibility

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards (`lib/metadata.ts`)
- Auto-generated `sitemap.xml` and `robots.txt` that include all published content
- JSON-LD `BlogPosting` data on journal entries
- Every page is prerendered to static HTML at build time
- Semantic landmarks, skip-to-content link, visible focus styles, `aria-current` on navigation, labelled forms, AA colour contrast

Set `NEXT_PUBLIC_SITE_URL` if the site is served from another domain (e.g. a preview).

---

## Git workflow

- **`main` is production.** Every push to `main` deploys to sonudiaries.com.
- Do all work on a **`feature/*`** branch and merge through a **pull request**. Vercel creates a preview URL for every PR.

```bash
git checkout main && git pull
git checkout -b feature/new-journal-post
# ...edit...
npm run lint && npm run build
git add -A && git commit -m "Add journal entry: My new post"
git push -u origin feature/new-journal-post
# Open a PR on GitHub → check the Vercel preview → merge
```

Recommended: in GitHub → *Settings → Branches*, add a rule for `main` that requires a pull request before merging.

---

## Deploying to Vercel

1. Push this repo to GitHub (`banothsonu/sonudiaries`).
2. On [vercel.com/new](https://vercel.com/new), import the repository. The framework is detected automatically (Next.js), so no build settings are needed.
3. Add the environment variables from `.env.example` (Brevo keys can come later).
4. Deploy. Production deploys come from `main`, and preview deploys from every other branch and PR.
5. **Custom domain:** Vercel → Project → *Settings → Domains* → add `sonudiaries.com` and `www.sonudiaries.com`, then set the DNS records Vercel shows at your domain registrar.
