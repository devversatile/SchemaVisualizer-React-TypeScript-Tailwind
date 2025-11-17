# Schema Visualizer (React + TypeScript + Tailwind)

## Overview
This repository contains a lightweight **Schema Visualization Tool** built with React, TypeScript, and TailwindCSS.  
The application renders database tables, columns, and their relationships in an interactive ERD-style interface.  
It is designed for rapid schema exploration, developer onboarding, and lightweight data architecture visualization.

The system loads a predefined JSON schema (tables, columns, relationships) and visualizes them as draggable nodes with dynamic relationship lines.

---

## Features

### ⚡ Table Rendering
- Each database table is visualized as a structured box  
- Table header shows table name  
- Columns listed with clear separation between:
  - Column name  
  - Column type  
- Supports any schema provided via JSON

### 🔗 Relationship Visualization
Renders arrows between tables for all defined relationships, including:
- `projects.user_id → users.id`
- `tasks.project_id → projects.id`
- `tasks.assigned_to → users.id`
- `comments.task_id → tasks.id`
- `comments.user_id → users.id`
- `labels ↔ tasks` (many‑to‑many)

### 🖱️ Interaction & UX
- Tables are **draggable**
- Lines highlight on hover
- Automatic repositioning and spacing
- Optional cardinality symbols (1→many, many→many)

### 🎨 UI
- Styled with TailwindCSS  
- Clean, readable component layout  
- Easily extendable styling + theme support

---

## Technology Stack

| Component | Technology |
|----------|------------|
| UI Library | React 18 |
| Language | TypeScript |
| Styling | TailwindCSS |
| Schema Input | JSON |
| Diagram Rendering | HTML / SVG / Canvas (depending on implementation) |

---

## Getting Started

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

---

## Project Structure

```
src/
  components/
    TableNode.tsx
    RelationshipLine.tsx
  hooks/
    useDraggable.ts
  utils/
    schemaLoader.ts
  assets/
    test.json
  App.tsx
  main.tsx
tailwind.config.js
README.md
```

---

## How It Works

### 1. Schema Loading
The app imports `test.json`, containing:
- Table definitions  
- Columns  
- Relationships  

### 2. Visualization Engine
Each table becomes a draggable node rendered via React components.

### 3. Relationship Mapping
Foreign keys and many‑to‑many relations are dynamically converted into lines connecting table nodes.

### 4. Interaction Layer
Hovering over a table or a line highlights dependent connections.

---

## Extensibility
This project can be extended to a full ERD visualization suite:
- Auto-layout algorithms  
- Editable schemas  
- Import from PostgreSQL/MySQL automatically  
- Export diagrams as images  
- Mini-map for large schemas  
- Search & filtering  
- Themes and dark mode  

---

## Summary
This repository provides a modern, minimal ERD-style schema visualizer built with React, TypeScript, and Tailwind.  
It supports draggable tables, relationship rendering, and real-time interactive visualization of any JSON‑defined database schema.  
Designed for speed, clarity, and developer productivity, it serves as a great foundation for richer schema exploration tools.
