# Venkata Subbarao · Cloud & DevOps portfolio

The portfolio is a static website. The HTML, CSS and JavaScript are editable source files. It runs without a build step, package installation or API keys.

## Preview

Extract the entire ZIP into a new folder. For a quick look, open `index.html` in your browser. For a closer match to hosting, run the following command from that folder if Python is installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) and use Ctrl+C in the terminal to stop it. You can preview the [custom error page](http://127.0.0.1:8000/404.html) directly. Python's simple server uses its own response for unknown URLs.

## Replace the previous portfolio

1. Keep a backup or a Git branch of the old site. Preview this folder in a separate deployment first.
2. Serve the folder containing `index.html` at the domain root. Keep `fonts/`, `media/` and all filenames intact. The README is optional on the host.
3. Select static hosting with no build or install command. If reusing a Next.js deployment, clear its old framework preset, build settings and catch-all rewrites. On Vercel, use the Other preset and the project root as the output directory.
4. Use `404.html` for missing pages. Check the homepage, resume download, project galleries, external links and contact details on the preview URL. Point your domain at the new deployment only when ready.

## Updating the site

- Edit the homepage introduction, education and contact details in `index.html`. The contact form prepares an email in the visitor's mail app. It also offers a copy option.
- Edit hands-on labs, project descriptions, badges and repository links in `projects.js`. Screenshot captions in `captures.js` match the numbered files in `media/shots/`.
- To replace the resume, update both `Venkata-Subbarao-Resume.pdf` and its preview image `media/resume.webp`.
- The GitHub calendar loads the saved snapshot in `contributions.js` and tries to refresh it from a public contribution service. It keeps the snapshot if the service is unavailable.
- Adjust the seven-second lab interval in `labs.js`, automatic cloud timing in `cloud.js`, the opening animation in `intro.js` and the short cursor trail in `companion.js`. Reduced motion disables automatic spins, the intro and the falling logos.

The export contains the portfolio's email address, resume, certificates and project screenshots. It has no hosting access restrictions of its own. The homepage permits indexing if you deploy it publicly. Review the files and your host's visibility settings before publishing.
