export const tables = [
  {
    name: "users",
    columns: [
      { name: "id", type: "UUID", isPrimary: true },
      { name: "email", type: "VARCHAR(255)" },
      { name: "full_name", type: "VARCHAR(255)" },
      { name: "created_at", type: "TIMESTAMP" }
    ]
  },
  {
    name: "projects",
    columns: [
      { name: "id", type: "UUID", isPrimary: true },
      { name: "user_id", type: "UUID", foreignKey: { references: "users.id" } },
      { name: "name", type: "VARCHAR(255)" },
      { name: "status", type: "VARCHAR(50)" },
      { name: "created_at", type: "TIMESTAMP" }
    ]
  },
  {
    name: "tasks",
    columns: [
      { name: "id", type: "UUID", isPrimary: true },
      { name: "project_id", type: "UUID", foreignKey: { references: "projects.id" } },
      { name: "assigned_to", type: "UUID", foreignKey: { references: "users.id" } },
      { name: "title", type: "VARCHAR(255)" },
      { name: "due_date", type: "DATE" },
      { name: "completed", type: "BOOLEAN" }
    ]
  },
  {
    name: "comments",
    columns: [
      { name: "id", type: "UUID", isPrimary: true },
      { name: "task_id", type: "UUID", foreignKey: { references: "tasks.id" } },
      { name: "user_id", type: "UUID", foreignKey: { references: "users.id" } },
      { name: "content", type: "TEXT" },
      { name: "created_at", type: "TIMESTAMP" }
    ]
  },
  {
    name: "labels",
    columns: [
      { name: "id", type: "UUID", isPrimary: true },
      { name: "name", type: "VARCHAR(100)" },
      { name: "color", type: "VARCHAR(20)" }
    ],
    junctions: [
      {
        name: "task_labels",
        source: "labels.id",
        target: "tasks.id"
      }
    ]
  }
];