Publish to GitHub Pages (one-click deploy)
----------------------------------------

If you want a public URL like `https://<your-username>.github.io/<repo>/`, follow these steps from PowerShell in the project folder.
1) Initialize git, commit, and create a repo on GitHub

Option A: using the GitHub CLI (recommended)

```powershell
git init
git add .
git commit -m "Initial commit"
# replace <repo-name> with the name you want (e.g. oyare-site)
gh repo create <your-username>/<repo-name> --public --source=. --remote=origin --push
```

Option B: using GitHub website

```powershell
git init
git add .
git commit -m "Initial commit"
# create a new repository on github.com (manual)
# then add the remote and push (replace URL below)
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

2) After pushing to `main` the GitHub Action in `.github/workflows/gh-pages.yml` will run and publish the repository root to the `gh-pages` branch.

3) Wait a minute or two, then open your site at:

```
https://<your-username>.github.io/<repo-name>/
```

Notes:
- You can customize the workflow (change `publish_branch` or `publish_dir`) if you prefer to serve from a different folder.
- If you want a custom domain, add a `CNAME` file to the project root and configure your DNS accordingly.
- If you prefer Netlify or Vercel, I can provide drag-and-drop instructions or a one-command setup instead.
# Local replica: Online Income Blueprint (original-inspired)

This is a small, original static-site implementation that reproduces the layout and functionality of the referenced site (hero, course cards, downloadable PDFs) without copying protected text verbatim.

Files added:
- `index.html` — main page to open in a browser.
- `assets/styles.css` — styles and responsive layout.
- `assets/script.js` — minimal interactivity (download toast).

PDFs referenced in the course cards should be placed in `assets/pdfs/`. The site links to these files:
- `assets/pdfs/How to make money online.pdf`
- `assets/pdfs/Social media content growth-1.pdf`
- `assets/pdfs/BOOKS.YOSSR.COM-Dropshipping And Affiliate Marketing (1).pdf`

How to view locally (PowerShell):

```powershell
# from the project folder: open the page
ii .\index.html

# to move the real PDFs into the assets/pdfs folder (keeps originals moved):
Move-Item -Path '.\How to make money online.pdf' -Destination '.\assets\pdfs\'
Move-Item -Path '.\Social media content growth-1.pdf' -Destination '.\assets\pdfs\'
Move-Item -Path '.\BOOKS.YOSSR.COM-Dropshipping And Affiliate Marketing (1).pdf' -Destination '.\assets\pdfs\'

# OR copy if you prefer to keep the root versions:
Copy-Item -Path '.\How to make money online.pdf' -Destination '.\assets\pdfs\'
Copy-Item -Path '.\Social media content growth-1.pdf' -Destination '.\assets\pdfs\'
Copy-Item -Path '.\BOOKS.YOSSR.COM-Dropshipping And Affiliate Marketing (1).pdf' -Destination '.\assets\pdfs\'
```

Next steps (optional):
- Replace placeholder visuals with your own images in an `assets/images/` folder.
- Improve accessibility attributes and add more courses.
