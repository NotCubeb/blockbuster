BLOCKBUSTER v0.7 — CLOUDFLARE PAGES + FUNCTION

WHAT IS INCLUDED
- index.html, style.css, script.js: the minimalist Blockbuster site.
- functions/api/status.js: a Cloudflare Pages Function at /api/status.
- _routes.json: sends only /api/* requests through the Function.

IMPORTANT
This is a normal website plus a harmless server health-check endpoint.
It does not proxy websites or bypass network restrictions.

DEPLOYMENT REQUIREMENT
Cloudflare's dashboard drag-and-drop Direct Upload does NOT compile a
/functions folder. To deploy the Function, use Cloudflare Pages Git integration
(GitHub/GitLab) or Wrangler. This package is structured for Git integration.

GIT-BASED DEPLOYMENT (NO TERMINAL NEEDED FOR FUTURE EDITS)
1. Create a GitHub repository and upload the contents of this folder.
   Keep the "functions" folder at the project root.
2. In Cloudflare, open Workers & Pages.
3. Create an application / Pages project and connect the repository.
4. Choose no framework / static site. Set the build command to blank
   (or no build command) and the output directory to / (the repository root),
   following the dashboard's current prompts.
5. Deploy the project.
6. Open https://YOUR-PROJECT.pages.dev/api/status
   Expected response is JSON with "ok": true.
7. Open the main project URL to view Blockbuster.

If Cloudflare's setup screen asks for a build output directory and does not
accept the repository root, use a small build configuration or ask for help
with the exact screen. Do not upload only the contents of the functions folder.

STATIC-ONLY TEST
The HTML site works on any static host, including Neocities. The /api/status
endpoint will not exist on Neocities because Neocities does not run Cloudflare
Pages Functions.

FREE TIER
Pages static assets are free. Pages Functions use the Workers Free quota and
have daily limits. Check Cloudflare's current pricing and limits before use.
