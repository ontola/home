# Ontola Home Page

Home page for [Ontola](https://ontola.io/).

## Running locally

```sh
# Install dependencies
pnpm i
# run dev server
pnpm dev
```

## Deployment

We deploy to AWS Amplify, which is built automatically on pushing commits to github.
See `amplify.yml` file for configuration.
Since we use I18n, we can't `export` the site.
Let's hope that changes one day!

Visitor statistics go to Ontola's self-hosted Umami (`stats.ontola.io`), see `src/pages/_app.tsx`. No env vars needed.

Environment variables:

```ini
# fixes build issue
AMPLIFY_NEXTJS_EXPERIMENTAL_TRACE=true
# helps with building sitemaps
SITE_URL=https://ontola.io
```

## Adding content

- **Written content** resides in the `content` directory.
- **Blog post**: Create a `article-title.en.mdx` file in `content/blog`. Make sure to add a `title` and a `description`. Create a Dutch translation with the same name (`article-title.nl.mdx`), too.
- **Case (project)**: Create `content/cases/{slug}.en.mdx` and `{slug}.nl.mdx` with `title`, `description`, `color` and `order` (position in listings, lowest first). Add `public/images/cases/{slug}_preview.png` and `{slug}_header.png`, or point `previewImage` and `headerImage` at other files in `public/images`.
- **Tech item**: Similar to above, but also make sure to add a `techname.svg` image to `public/images/tech`.
- **Service**: Similar to above, but also make sure to update the `content/services/{servicename}.{lang}.mdx` file accordingly. You may need to add a FeatureBlock there.
- **Custom page**: Create a `.tsx` file in `src/pages` with the name of the path. Probably easiest to clone `about.tsx` and copy that logic.
- **Translations**: We use `next-i18next` for translations. Most translations are in markdown (.mdx) documents, but some (such as menu item content) are stored in `public/locales` as `.json` files.

## Tech

- Loosely based on [this boilerplate](https://github.com/ixartz/Next-js-Boilerplate).
- `stitches` is used for styling
