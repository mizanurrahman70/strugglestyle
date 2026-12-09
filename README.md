# Struggle Style

| Folder      | What it is                                                                 | Run from it                          |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------ |
| `frontend/` | The Next.js website. Commands and code layout are in `frontend/README.md`. | `npm run dev` (http://localhost:3000) |
| `backend/`  | The Strapi CMS with PostgreSQL. The client edits the site content here.    | `npm run develop` (http://localhost:1337/admin) |
| `openspec/` | Plans and specs for changes (see `openspec/changes/`).                     |                                      |

Each of `frontend/` and `backend/` is its own npm project with its own `node_modules`. Run `npm install` inside each one.
