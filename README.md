# Firecrawl GrantScope Scraper

A working build for the Firecrawl Ambassador scope: a live demo, an open-source repo, and a CLI another builder can run end-to-end.

Grant pages are messy. Firecrawl turns them into clean markdown. This tool extracts the fields GrantScope needs: title, amount, deadline, summary, and source link.

## Run free (demo mode, no key)
```bash
npm test
npm start
```

## Run live with Firecrawl
```bash
FIRECRAWL_API_KEY=fc-your-key npm start -- https://example.com/grants
```

## Demo
Open `index.html` in a browser, or visit the live demo linked from the repo.

## What it does
1. Sends the grant URL to Firecrawl `/v1/scrape` with markdown format.
2. Extracts title, first dollar amount, and deadline text.
3. Prints a structured JSON record ready for GrantScope.

Built by Godwin Okhiku (GrantScope / Glassbox), Ibadan, Nigeria.
