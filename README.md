# 7th Semester ExamPrep

A static study site for five engineering subjects. Use grid or list view to open a subject, select a unit, filter by marks and expand any combination of answers. Press / for global search. Subject and unit search also match answer text. Global and subject results link to specific questions and open matching answers. Copy Answer copies the underlying Markdown.

The initial import contains 405 questions and 405 answers across 25 units. The 39 diagrams supplied separately are now included. See [the diagram inventory](MISSING_DIAGRAMS.md) and run the validator for current results.

## Run locally

Use Node.js 24 and npm. From the repository root run

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use an HTTP server because the application fetches Markdown and a generated catalog. Opening index.html directly from disk will fail. On Windows, use npm.cmd if PowerShell blocks npm.ps1.

## Verify and preview

```sh
npm run validate:content
npm test
npm run build
npm run test:browser
npm run preview
```

Validation is read-only. Missing content, formatting problems, unresolved image paths and math errors produce warnings so available units can still deploy. The Node tests check the parser, content counts, search and math. The optional browser suite needs a local Chrome installation and a fresh build. It uses Playwright Core, serves dist under /BlaBlaBla/, checks every unit and saves screenshots in .qa/. Its navigation and search assertions use the original bank, so update those expectations if you replace that content. The preview command serves the production output locally.

## Project structure

```text
index.html                  Application shell
package.json, package-lock.json
vite.config.js              Relative URLs and generated unit catalog
src/
  main.js, components.js    Routes, search interface and study controls
  config/subjects.js        Five subjects and their unit paths
  utils/                    Loader, parser, search, math and Markdown rendering
  styles/main.css           Layout, responsive rules and themes
public/
  content/                  Five subject folders with unit-1.md through unit-5.md
  assets/                   Shared images and diagrams
  book.svg, study.svg       Interface artwork
scripts/                    Catalog builder and content validation
tests/                      Automated checks and isolated fixtures
.github/workflows/deploy.yml
CONTENT_GUIDE.md, MISSING_DIAGRAMS.md
dist/                       Generated production site, excluded from Git
```

The site uses vanilla JavaScript, Vite, Markdown-it, DOMPurify, KaTeX with mhchem, Highlight.js, Lucide and Inter. All runtime dependencies are served locally. The build generates catalog.json with titles and counts. Unit text loads on demand and is cached in memory until refresh. Search loads all units in scope. Only the theme preference is stored in localStorage.

## Update content

Edit the relevant UTF-8 file in public/content and place any images relative to that file. Follow [the content guide](CONTENT_GUIDE.md). Refresh the development site, run validation and tests, then rebuild or push your changes to main for deployment. Keep the public folder free of sensitive material. Every file there is publicly downloadable after deployment.

## Deploy to GitHub Pages

1. With repository administration access, open [Pages settings](https://github.com/joe-k05/BlaBlaBla/settings/pages). Under Build and deployment select **GitHub Actions** as the source.
2. From this checkout verify that `git remote -v` identifies joe-k05/BlaBlaBla and `git status` shows main. With write access and permission to update workflows, push the prepared local commit using `git push -u origin main`. For later edits, stage the intended files and commit them before pushing.
3. In [Actions](https://github.com/joe-k05/BlaBlaBla/actions), open **Deploy ExamPrep**. The build runs npm ci, validation, tests and Vite. Only dist is uploaded. Check the deploy job and approve the github-pages environment if the repository requires it. The workflow can also be run manually on main.
4. After the job succeeds, open [the expected site](https://joe-k05.github.io/BlaBlaBla/) and refresh [a direct unit link](https://joe-k05.github.io/BlaBlaBla/#/subject/quantum-computing/unit/1). Verify search, math and diagrams in the deployed site.

The workflow follows [GitHub’s custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Hash routes and relative asset paths allow hosting below a repository prefix.

## Troubleshooting

- For a 404 check the repository name, Pages source, workflow logs and deployed artifact. The site requires the whole dist folder including catalog.json and content.
- For stale counts rebuild and reload. Make sure the latest deployment corresponds to the intended commit.
- For a failed unit request check the exact folder spelling, capitalization and filename. For a missing diagram compare the path printed by the validator with the file on disk.
- For an unsupported equation the reader shows the original expression. Check validation diagnostics and browser warnings.
- Clipboard access requires localhost or HTTPS and browser permission. Use manual selection if your browser blocks it.
