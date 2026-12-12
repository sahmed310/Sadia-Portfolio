# Sadia Ahmed — Developer Portfolio

A responsive, single-page portfolio built with **HTML, CSS and vanilla JavaScript**. It is a static site: no framework, database, environment variables or build step are required to deploy it on Vercel.

## Run locally

You can open `index.html` directly in a browser, or run a local server:

```bash
npm run dev
```

The site will be served locally (the terminal prints the URL).

## Deploy to Vercel

1. Create a new GitHub repository and upload the contents of this folder.
2. Sign in to [Vercel](https://vercel.com/) with GitHub.
3. Select **Add New → Project** and import the portfolio repository.
4. Choose **Other** as the framework preset.
5. Leave **Build Command** and **Output Directory** empty. Do not add a build command; the site is served directly from the project root.
6. Click **Deploy**.

The included `vercel.json` enables clean URLs and sets cache headers for static assets. Vercel will redeploy automatically when you push later commits to the connected GitHub branch.

## Personalize before publishing

- In `js/main.js`, replace the empty values in `LINKS` with your real GitHub, LinkedIn, HerWay and LifeWise URLs. Empty links are intentionally handled with a small on-page notice.
- Replace `assets/Sadia_Ahmed_Resume.pdf` whenever you have an updated resume, keeping the same filename.
- Add real project screenshots to `images/` and update the corresponding project preview in `index.html` when ready.
- Review the LifeWise description and skill indicators so they accurately reflect the final project and your current experience.
- Confirm the contact email and all personal details before making the site public.

## Project structure

```text
index.html
css/style.css
js/main.js
assets/Sadia_Ahmed_Resume.pdf
assets/favicon.svg
images/
vercel.json
package.json
```

## Important deployment note

This portfolio is a static presentation website. A separate backend-powered project such as HerWay must be hosted independently (including its Node.js server and MongoDB database); add its deployed URL to `herwayDemo` in `js/main.js` to link it here.
