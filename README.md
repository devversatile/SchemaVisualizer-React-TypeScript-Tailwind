## Live Coding Task: Build a Mini Schema Visualizer

Use the `test.json` to prepare call.

You have 30–40 minutes to build a basic schema visualizer using **React + TypeScript + (ideally) Tailwind**.

Render a set of predefined tables and visually show the relationships between them (similar to a simplified ERD). You can use any React libraries, Cursor, Copilot, or whatever you like. The goal is to move fast and ship something functional.

### Render 5 Tables

Use the provided JSON structure of tables (names, columns, relationships)

`Each table should appear as a labeled box`

`Show table columns inside boxes`

`Column types should be visually separated from column names`


### Draw Relationships

Show arrows or lines between related tables using foreign key info

`Minimum relationships to render:`

projects.user_id → users.id

tasks.project_id → projects.id

tasks.assigned_to → users.id

comments.task_id → tasks.id

comments.user_id → users.id

labels ↔ tasks (many-to-many)


### Layout

`Tables should be visually distinct and spaced out`

`Lines/arrows should be reasonably clear`


### Basic Styling

`Boxes labeled with table names`

`Clean, readable layout matters more than polish`


### Extra
`Make boxes draggable`

`Highlight lines on hover`

`Draw cardinality symbols (1:many, etc.)`