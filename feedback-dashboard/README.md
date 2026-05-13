# TLDraw SDK — Customer Feedback Dashboard

A Next.js dashboard that aggregates, clusters, and prioritises customer feedback about the **TLDraw SDK** from multiple sources, helping the team quickly identify where to focus engineering time.

## Features

| Panel | What it shows |
|---|---|
| **Stats bar** | Live counts of items, sentiment breakdown, high-impact count, total upvotes |
| **Feedback by Cluster** | Stacked bar chart of all 8 topic clusters coloured by sentiment; click a bar to filter |
| **Feedback by Source** | Pie chart breaking down GitHub Issues, Discord, Twitter/X, Reddit, HackerNews, Support Tickets, User Interviews |
| **Sentiment Trend** | Weekly line chart showing negative / neutral / positive volume over time |
| **Priority Matrix** | Ranked table that scores each cluster by `(high-impact × 30) + (upvotes × 0.5) + (neg% × 0.8) + (volume × 5)` so the most urgent clusters surface first |
| **Feedback Items** | Full sortable, expandable list of every feedback item with source, cluster, sentiment & impact badges |

## Clusters

1. Performance & Rendering
2. API & Developer Experience
3. Documentation & Examples
4. Collaboration & Multiplayer
5. Mobile & Touch Support
6. Export & Import
7. Customisation & Theming
8. Stability & Bugs

## Sources

GitHub Issues · Discord · Twitter/X · Reddit · HackerNews · Support Tickets · User Interviews

## Getting started

```bash
cd feedback-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Extending

All feedback data lives in `app/data/feedback.ts`. Add real items there by extending the `feedbackData` array — the type definitions enforce the correct shape.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS v4**
- **Recharts** — charts
- **Lucide React** — icons
