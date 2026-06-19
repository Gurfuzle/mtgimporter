# MTG Importer

A full-stack tool for searching Magic: The Gathering cards via [Scryfall](https://scryfall.com/) and exporting them as a CSV for import into [Deckbox.org](https://deckbox.org).

## Features

- **Scryfall search** with filters: set, rarity, color, type line, CMC, format legality
- **Raw query mode** — full Scryfall syntax (e.g. `set:mh3 r:rare c>=U`)
- **Per-card quantities** with hover-to-preview card images
- **Bulk mode** — select all results at N copies with one click
- **Pagination** — load more results for large sets
- **Download CSV** in the exact format Deckbox expects for inventory import
- **Open Deckbox** button for quick navigation

## Project Structure

```
mtgimporter/
├── backend/    # Spring Boot 3 + Maven (port 8080)
└── frontend/   # React 18 + Vite + Tailwind CSS (port 5173)
```

## Prerequisites

- Java 17+
- Maven 3.8+
- Node 18+

## Running Locally

**Backend** (terminal 1):
```bash
cd backend
mvn spring-boot:run
```

**Frontend** (terminal 2):
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## How to Import to Deckbox

1. Search for cards and set per-card quantities, or use **Select All × N** to bulk-select a set
2. Click **Download CSV**
3. In Deckbox: **Manage Inventory → Import** → upload `deckbox_import.csv`

Cards default to **Near Mint / English**. Edit the CSV before importing if needed.

## Deckbox CSV Format

```csv
Count,Tradelist Count,Name,Edition,Card Number,Condition,Language,Foil,...
4,,Lightning Bolt,Magic 2011,149,Near Mint,English,,...
```

The `Edition` field uses the full set name from Scryfall (e.g. `Modern Horizons 3`, not `mh3`).
