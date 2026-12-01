# two-waves-of-solidarity — GitHub Pages directory

A responsive, searchable people directory built with plain HTML, CSS, and JavaScript. It has no build step, framework, backend, or paid hosting requirement.

## Included files

- `index.html` — page structure and accessible controls
- `styles.css` — minimalist responsive styling
- `app.js` — search, category filtering, sorting, and detail dialog
- `data/names.json` — example records for the directory

The included entries are sample content. Replace or extend them with names you are authorised to publish.

## Run locally

Because the site loads `data/names.json` with `fetch`, open it through a local web server rather than double-clicking `index.html`.

With Python installed, run this from the project folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new repository, for example `names-directory`.
2. Choose **Public** (or confirm your plan supports Pages for a private repository).
3. Upload the contents of this folder to the repository's root. The `index.html` file must be at the root, not inside another nested project folder.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then click **Save**.
7. Wait for the Pages deployment to finish. Your site will be available at `https://YOUR-USERNAME.github.io/names-directory/`.

For a repository named `YOUR-USERNAME.github.io`, the site is normally published at `https://YOUR-USERNAME.github.io/`.

## Add or edit names

Edit `data/names.json`. Each record uses these fields:

```json
{
  "id": "p011",
  "name": "Example Person",
  "category": "Arts & culture",
  "date": "2026-02-01",
  "description": "A short description of this person."
}
```

- `id` must be unique.
- `name` is the displayed name.
- `category` appears as a filter and label.
- `date` should use `YYYY-MM-DD`.
- `description` appears in the record details.

Commit the updated JSON file to GitHub. GitHub Pages will publish the change automatically after deployment.

## Notes

- Search matches the name, category, date, and description.
- Category options are generated automatically from the data.
- Search, filtering, and sorting happen in the visitor's browser.
- This is a static, read-only public directory. Visitors cannot submit or edit records.
- Do not publish private, sensitive, or personal information without an appropriate legal basis and permission. A public GitHub Pages site is accessible to anyone.
