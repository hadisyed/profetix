# Profetix Publishing Engine

Reusable publishing infrastructure for Profetix digital products.

## Requirements

- Node.js
- npm
- A compatible Chromium-based browser

## Installation

npm ci

## Windows browser configuration

If the bundled Chromium browser is blocked by Windows Application Control, configure an approved installed Chrome browser:

$env:PROFETIX_BROWSER_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"

This environment variable applies to the current terminal session.

## Generate the handbook

node build-handbook.mjs

## Output

Generated PDF and HTML publications are stored in output/.

Close any open PDF viewer before regenerating a publication.

## Security

External browser resource requests are blocked during publication.
Windows security policies must remain enabled.

## Version control

Commit manuscripts, publishing scripts, stylesheets and dependency manifests.

Do not commit node_modules, generated publications or cache files.
