# The Faith Journal

Static site (HTML/CSS/vanilla JS) hosted on GitHub Pages at https://dellason.github.io/blogs/

## 1. Add a new article
1. Copy `posts/learning-to-love-deeply.html` to `posts/your-slug.html`; change the title, meta description, category, date and body. Use `<h2>` for sections and `<div class="scripture"><p>…</p></div>` for quoted verses.
2. Add one entry to `POSTS` in `posts.js` (slug, title, category, date `YYYY-MM-DD`, minutes, excerpt). The homepage, listing, filters, previous/next and related articles update automatically.
3. Optionally add the URL to `sitemap.xml`.

## 2. Change an article
Edit its file in `posts/`; update `posts.js` if the title, excerpt or category changed.
## 3. Add a category
Add its name to `CATEGORIES` in `posts.js`, then use it in an article's `category`.
## 4. Homepage introduction
Edit the intro `<section>` in `index.html`.
## 5. About page
Edit `about.html`.
## 6. Design
Colours and fonts are variables at the top of `style.css`.
## 7. Deploy
Commit and push to `main`; the workflow in `.github/workflows/pages.yml` publishes it. First time only: repo **Settings → Pages → Source: GitHub Actions**.

## Contact email
Set `email` in `posts.js`. Until then the Contact page shows a placeholder.
