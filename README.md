# Trading Journal Pro

A personal trading journal web application designed with a dark trading terminal aesthetic. It allows users to track trading sessions, analyze performance, and record insights, using a private GitHub repository as the backend database via the GitHub Contents API.

## Features

1.  **Dashboard** — P&L summary cards, streak tracker, pattern frequency chart, recent sessions list.
2.  **New Entry Form** — date, title, free-form journal (rich text/markdown), P&L number, tags, failure modes dropdown, conviction level.
3.  **Session Browser** — searchable/filterable list of all past sessions with full detail view.
4.  **P&L Analytics** — daily/weekly/monthly line charts, cumulative P&L, running Sharpe ratio calculation.
5.  **Pattern Recognition** — auto-tallies failure modes from sessions, shows frequency trends over time, highlights recurring patterns.
6.  **Insights Section** — separate log for colleague tips and research findings (add/edit/delete).
7.  **Macro Insights** — broader market themes, regime observations (add/edit/delete).
8.  **Weekly/Monthly Reflections** — view summaries grouped by week/month based on session entries.
9.  **Settings page** — where user enters GitHub username, repo name, and Personal Access Token.

## Architecture

*   **Frontend:** React, Vite, Tailwind CSS (single-page application)
*   **Backend:** GitHub Contents API (private GitHub repository acts as the database)
*   **Authentication:** GitHub Personal Access Token (stored in browser localStorage)
*   **Deployment:** GitHub Pages (static site hosting)

## Setup and Deployment

Follow these steps to set up your private GitHub repository and deploy the application to GitHub Pages.

### 1. Prepare your GitHub Repository

This application uses a private GitHub repository to store your trading journal data. You'll need to create this repository and set up its structure.

1.  **Create a New Private Repository:**
    *   Go to [GitHub](https://github.com/new).
    *   Choose a descriptive name (e.g., `trading-journal-data`).
    *   Ensure it's set to **Private**.
    *   Do **NOT** initialize with a README, .gitignore, or license.

2.  **Create Data Structure:**
    *   After creating the repository, clone it to your local machine.
    *   Create the following directory structure:
        ```
        .github/
        data/
        ├── sessions/
        ├── insights.json
        └── macro.json
        └── config.json
        ```
    *   `data/sessions/`: This directory will store individual trading session JSON files (e.g., `S1.json`, `S2.json`).
    *   `data/insights.json`: Stores colleague insights and research notes.
    *   `data/macro.json`: Stores macro-level observations.
    *   `data/config.json`: Stores core rules, sizing framework, and preferences.

3.  **Initialize Seed Data (Optional but Recommended):**
    The application expects `config.json`, `insights.json`, and `macro.json` to exist. You can create empty JSON arrays/objects for these files initially.

    *   `data/config.json`:
        ```json
        {
          "rules": [
            "Write the full conditional plan before any trade: entry, size, stop, TP, expected P&L",
            "Size at the midpoint of your considered range — never the floor",
            "Trail the stop behind the move at a distance — not just above entry",
            "Ask: if P&L were flat right now, would I take this trade at this size?",
            "Cutting a position is not abandoning a thesis. Cut, wait, re-enter.",
            "Client orders: received → written → entered → confirmed. No assumptions on level.",
            "In a prop seat, correct analysis at wrong size is not a partial success.",
            "A feeling is not a thesis change. The only valid exits are stop hit or thesis changed."
          ],
          "sizing": [
            {
              "conviction": "3/5",
              "size": "1–2mio — probe only"
            },
            {
              "conviction": "4/5",
              "size": "3–5mio"
            },
            {
              "conviction": "5/5",
              "size": "Full size, trailing stop mandatory"
            }
          ],
          "patterns": [
            "Undersizing vs conviction",
            "Loss aversion / reactive exits",
            "Impatience / early TP",
            "Operational / flow management errors",
            "Low-conviction unplanned trades",
            "FOMO / chasing entries",
            "Thesis rigidity / macro blindness",
            "Unplanned averaging down",
            "Revenge / whipsaw trading",
            "Daily P&L anchoring"
          ]
        }
        ```
    *   `data/insights.json`:
        ```json
        [
          {
            "id": "i1",
            "date": "2024-05-27",
            "content": "This is an 80% prop seat. There is no franchise flow to buffer the budget. Correct analysis at wrong size is not a partial success — it is a failure to do the job."
          }
        ]
        ```
    *   `data/macro.json`:
        ```json
        []
        ```
    *   Commit and push these changes to your private repository.

4.  **Generate a GitHub Personal Access Token (PAT):**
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
    *   Go to your **application repository** (the one containing the built code, not your data repository) on GitHub.
    *   Navigate to **Settings > Pages**.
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
    *   After a few minutes, your application should be live at `https://<YOUR_GITHUB_USERNAME>.github.io/<YOUR_APP_REPO_NAME>/`.

## First-Time Setup in the Application

When you first open the deployed application, you will be prompted to enter your GitHub configuration:

*   **GitHub Personal Access Token:** Paste the PAT you generated earlier.
*   **GitHub Username:** Your GitHub username.
*   **Repository Name:** The name of your **private data repository** (e.g., `trading-journal-data`).

Click "Connect & Save". The application will attempt to connect to your repository and load data. If successful, you're ready to start journaling!

## Development

To run the application locally for development:

1.  Clone this repository.
2.  Install dependencies: `pnpm install`
3.  Start the development server: `pnpm run dev`

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).
