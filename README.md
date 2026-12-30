# e6 website

The site at https://e6.works. An Astro Starlight site, built and hosted by Netlify. Netlify deploys each push to `main`.

## Run it

```
npm install
npm run dev
```

The site is at http://localhost:4321 and the content manager is at http://localhost:4321/admin/index.html.

## Edit content

Use `/admin` on the live site, or edit the files. Both change the same Markdown and JSON.

| Content | Files |
|---|---|
| Home page sections | `src/content/sections/` |
| What we build, How we build, Keeping pace with AI | `src/content/docs/` |
| Open source projects | `src/content/projects/` |
| Headline, contact text | `src/data/pages.json` |
| Names and GitHub addresses | `src/data/site.json` |

A new page also needs a link in `src/components/Header.astro`.

## When the Hyperbee repositories move

Change `projectsGithub` and `projectsDocs` in `src/data/site.json`. Every project link uses them.

## Set up Netlify

1. Import this repository into Netlify. `netlify.toml` has the build settings.
2. Under Forms, enable form detection and add an email notification.
3. In the GitHub organization, create an OAuth app with the callback URL `https://api.netlify.com/auth/done`.
4. In Netlify, add GitHub as an OAuth provider with that app's client ID and secret. `/admin` signs in through it.
5. Under Domain management, add `e6.works` and set up Netlify DNS. The domain is registered at Squarespace, which points to the Netlify nameservers with DNSSEC off. Netlify issues and renews the certificate.
