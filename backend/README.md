# Struggle Style CMS (Strapi 5)

The content backend for the website in `../frontend`. Strapi 5, JavaScript, PostgreSQL.

## Setup (your own PostgreSQL, no Docker)

1. In Beekeeper Studio or `psql`, create the user and database:

   ```sql
   CREATE USER strapi WITH PASSWORD 'choose-a-password';
   CREATE DATABASE strugglestyle_cms OWNER strapi;
   ```

2. Copy `.env.example` to `.env` and fill in the values below.
3. `npm install`, then `npm run develop`. Open <http://localhost:1337/admin> and create the first Super Admin (the developer).

Strapi creates and migrates its own tables on start. Nobody creates tables by hand.

### Environment variables

| Variable | Meaning |
|---|---|
| `HOST`, `PORT` | Where Strapi listens (default `0.0.0.0:1337`) |
| `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `ENCRYPTION_KEY` | Secrets. Generate your own; never commit them. |
| `DATABASE_CLIENT` | `postgres` |
| `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD` | Your PostgreSQL connection |
| `DATABASE_SSL` | `true` or `false` |
| `DATABASE_SCHEMA` | Optional, default `public` |
| `SITE_URL`, `STRAPI_REVALIDATE_SECRET` | The website's address and the shared secret for the publish webhook (used from group 8) |

`.env` files are git-ignored.

## Edit content in the admin, not in Beekeeper Studio

Strapi keeps drafts, published versions, relations and components in linked tables. Editing rows by hand can break those links. Use Beekeeper Studio to read data and take backups only.

## Permissions

Permissions are code, not clicks. `src/permissions/matrix.js` holds one row per content type and role (design D4b). On every start, `src/index.js` calls `src/permissions/sync.js`, which:

- sets the **Editor** (Strapi's built-in role) and **News Writer** roles to exactly the matrix: it adds what is missing and removes everything else;
- deletes every permission of the **Public** role, so anonymous visitors get nothing.

**A permission you change by hand in Settings → Roles is overwritten on the next start.** To change who can do what, edit the matrix and restart.

| | Editor (the client) | News Writer | Website token |
|---|---|---|---|
| Home, Manufacturing, Sustainability, About, News, Quote pages | read, edit, publish | read | find |
| Product Builder (garments, fabrics, washes, sizes, price rates, related cards) | create, read, edit, delete, publish. Item keys, garment type, code and zoom focus are read-only. Garments, fabrics and colours cannot be added or removed: a save without exactly the known ones is refused | read | find, findOne |
| Site Settings | read, edit, publish. Menus, header button, theme colours and logos are read-only | read | find |
| News Articles | everything | create, read, edit own drafts. No publish, no delete | find, findOne |
| Brands, Certifications, Partners, Team Members, Offices, Factories, Fabrics, Product Collections | everything | read | find, findOne |
| Product Categories | read, edit, publish. The slug is read-only. No create or delete | read | find, findOne |
| Markets, Partner Countries | read, edit, publish. Code and flags are read-only. No create or delete | read | find, findOne |
| Order Process Steps | read, edit, publish. No create or delete | read | find, findOne |
| Media Library | everything | read, upload, edit own | none |

Adding a content type? Add a row to the matrix. `npm test` fails until you do.

### Community Edition check (task 4.3)

**Product Builder entries.** The entry with no category is the default every product page uses. To give one page its own garments, fabrics or rates, duplicate the default, set its **category** (Woven, Denim, Lingerie, Sweater or Knit) and edit the copy: that entry replaces the default whole for that page, and deleting it returns the page to the default. A save is refused if it would make a second default or a second entry for the same category, and the default cannot be deleted.

Custom roles, field-level permissions and the "Is creator" condition all work on the installed Community Edition (Strapi 5.65), so no fallback was needed. The Editor role is Strapi's built-in one, so it keeps its name and code (`strapi-editor`). The built-in **Author** role is not managed here: do not assign it.

## The "Website" API token

Tokens are secrets, so they are created by hand, once per environment.

1. Settings → API Tokens → **Create new API Token**.
2. Name: `Website`. Token type: **Custom**. Duration: unlimited.
3. Tick only `find` and `findOne` under each content type, as in the matrix above (single types: `find` only). Nothing else.
4. Save, copy the token once, and put it in `frontend/.env.local` as `STRAPI_API_TOKEN`.

Check it: without a token `GET /api/articles` is refused (401); with it, 200; `POST /api/articles` and `GET /api/users` give 403.

## Accounts

In Settings → Users → **Invite new user** (Super Admin only):

- **The client**: role **Editor**.
- **A staff writer**: role **News Writer**. They draft stories; the Editor reviews and publishes.

The developer keeps **Super Admin**.

## How to edit your site

Everything is under **Content Manager**. Pages are under **Single Types**, repeating things under **Collection Types**.

- **Home Page**: the slideshow, the three highlight numbers, section headings and the "Ready to source?" band.
- **Manufacturing Page**: the production intro, the counting-up numbers, section headings and the bottom call to action.
- **Sustainability Page**: the title, the four tiles and every content section.
- **About Page**: the title, the CEO letter, the journey band, the team and offices headings.
- **News Page**: the headings and labels on the News list and on article pages.
- **Quote Page**: the form texts and the lists of products, shipping options and countries.
- **Site Settings**: company name, contact details, footer and social links. (The menus and theme colours are changed by the developer.)
- **News Articles**: one entry per story. Set the date and the pictures, write the story, then **Publish**.
- **Brands, Certifications, Partners, Team Members, Offices, Factories, Fabrics**: add, edit or remove entries. Use the **Order** number (1, 2, 3 ...) to set the position on the site.
- **Product Categories, Markets, Partner Countries, Order Process Steps**: edit the text and pictures. They can't be added or removed, because the site has a fixed page for each.

Nothing shows on the website until you press **Publish**. Saving keeps a draft.

## Commands

| Command | What it does |
|---|---|
| `npm run develop` | Start with auto-reload |
| `npm run start` | Start without auto-reload |
| `npm run build` | Build the admin panel |
| `npm test` | Unit tests (the permission matrix covers every content type) |
