# Trading Journal Pro

A personal trading journal web application designed with a dark trading terminal aesthetic. It allows users to track trading sessions, analyze performance, and record insights, using this repository's own `data/` folder as the backend database via the GitHub Contents API — every save is a real commit to `main`.

## Features

1.  **Dashboard** — P&L summary cards, streak tracker, pattern frequency chart, recent sessions list.
2.  **New Entry Form** — date, title, free-form journal (rich text/markdown), P&L number, tags, failure modes dropdown, conviction level.
3.  **Session Browser** — searchable/filterable list of all past sessions with full detail view.
4.  **P&L Analytics** — daily/weekly/monthly line charts, cumulative P&L, running Sharpe ratio calculation.
5.  **Pattern Recognition** — auto-tallies failure modes from sessions, shows frequency trends over time, highlights recurring patterns.
6.  **Insights Section** — separate log for colleague tips and research findings (add/edit/delete).
7.  **Macro Insights** — broader market themes, regime observations (add/edit/delete).
8.  **Weekly/Monthly Reflections** — view summaries grouped by week/month based on session entries.
9.  **Connect screen** — where the user enters a GitHub token, repo owner/name, and branch to write to.

## Architecture

*   **Frontend:** React, Vite, Tailwind CSS (single-page application)
*   **Backend:** GitHub Contents API — reads and writes `data/` in this same repository (no separate data repo needed)
*   **Authentication:** GitHub Personal Access Token (stored in browser localStorage, sent only to `api.github.com`)
*   **Local cache:** A copy of the last-loaded data is kept in `localStorage` purely for instant page loads / offline viewing — GitHub is always the source of truth, and every save re-syncs it
*   **Deployment:** GitHub Pages (static site hosting), built from `main` and pushed to the `gh-pages` branch

## Setup and Deployment

The data structure already exists in this repo (`data/config.json`, `data/insights.json`, `data/macro.json`, `data/sessions/*.json`) — no separate repository to create. You just need a token.

### 1. Generate a GitHub Personal Access Token (PAT):
    *   Go to [GitHub Developer Settings](https://github.com/settings/tokens).
    *   Click 
"Generate new token" or "Generate new token (classic)".
    *   Give your token a descriptive name (e.g., `trading-journal-app`).
    *   Set its expiration (e.g., 90 days, 1 year, or no expiration).
    *   Crucially, grant it the **`repo` scope** (full control of private repositories). This is necessary for the application to read and write data to your private data repository.
    *   Click "Generate token" and **copy the token immediately**. You will not be able to see it again.

### 2. Deploy to GitHub Pages

This application is a static site and can be easily deployed to GitHub Pages.

1.  **Build the Application:**
    *   Navigate to the project directory in your terminal.
    *   Run `pnpm run build` (or `npm run build` if you used npm).
    *   This will create a `dist` directory containing the production-ready static files.

2.  **Configure GitHub Pages:**
    *   Go to this repository's **Settings > Pages**.
    *   Under "Build and deployment", select "Deploy from a branch".
    *   Choose the `gh-pages` branch (you'll create this next) and `/ (root)` folder.
    *   Click "Save".

3.  **Deploy using `gh-pages` package:**
    *   Install the `gh-pages` package as a dev dependency:
        ```bash
        pnpm add -D gh-pages
        ```
    *   Add the following scripts to your `package.json`:
        ```json
        "scripts": {
          "predeploy": "pnpm run build",
          "deploy": "gh-pages -d dist"
        }
        ```
    *   Run the deploy script:
        ```bash
        pnpm run deploy
        ```
    *   This will create a `gh-pages` branch, push your `dist` folder content to it, and trigger the GitHub Pages deployment.

4.  **Access Your Application:**
    *   Live at `https://joshuachoy.github.io/trading-journal/`.

## First-Time Setup in the Application

On first load you'll be prompted to connect:

*   **GitHub Personal Access Token:** Paste the PAT you generated above.
*   **Repository Owner / Name / Branch:** Prefilled to `joshuachoy` / `trading-journal` / `main`.

Click "Connect & Save". The application will load `data/` from this repo, and every new entry, edit, or delete writes straight back to it as a commit.

## Development

To run the application locally for development:

1.  Clone this repository.
2.  Install dependencies: `pnpm install`
3.  Start the development server: `pnpm run dev`

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).
