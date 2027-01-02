# Showcase files

Every example the site links to is built from the files in this folder (`lib/showcase.ts`,
`lib/marketing-examples.ts`), never from a render in the database.

## Table

`table.jpg`, `table-angles.png` and `table.glb` are unchanged snapshots of a public render,
retrieved on 2026-11-16 from its public `source`, `preview` and `model` API endpoints. The preview
endpoint serves the finished angle sheet for a completed render. No new generation, material edit
or texture edit was performed. The guides use these files, and the image-to-3D page shows the photo
and the sheet beside the web copy of the model (`/blog/models/table.glb`).

## Bedside table built on a Mac

`bedside-table-mac.glb` is the model the Mac app built from `bedside-table.jpg` on 2026-12-31 with
its default setting (Claude Code and Codex together), saved as a web copy with
`optimizeGlbForViewing` and otherwise untouched. `bedside-table-mac.webp` is a still of it. The Mac
download page shows both. `bedside-table.glb` is the web build of the same photo.
