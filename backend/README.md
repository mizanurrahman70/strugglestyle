# Content API (`backend/`)

The Node.js + MongoDB backend for the Struggle Style website. It stores each page as a JSON document of sections and serves it to the site and to the inline editor. It replaces the Strapi app in `backend/`.

You need **Node 22 or newer** and **MongoDB 7 or newer running as a replica set**.

## 1. Install

```bash
cd backend
npm install
```

`npm install` also links the shared section registry from `../shared/sections` (`@strugglestyle/sections`), so keep the `shared/` folder next to `backend/`.

## 2. Start MongoDB

Publishing a page changes several documents at once, which MongoDB only does inside a transaction, and transactions need a **replica set**. A replica set can have one member, so a normal local install is enough. The server refuses to start on a standalone MongoDB and says why.

### Option A: local MongoDB (no Docker)

Install MongoDB Community Server 7 or newer from <https://www.mongodb.com/docs/manual/administration/install-community/>, then start it as a one-member replica set called `rs0`:

```bash
mkdir -p ~/data/strugglestyle-db
mongod --replSet rs0 --dbpath ~/data/strugglestyle-db --bind_ip 127.0.0.1 --port 27017
```

Leave that running. In a second terminal, switch the replica set on. This is needed **once** per data folder:

```bash
mongosh --quiet --eval 'rs.initiate({ _id: "rs0", members: [{ _id: 0, host: "127.0.0.1:27017" }] })'
```

It prints `ok: 1`. The connection string for `.env` is:

```
mongodb://127.0.0.1:27017/strugglestyle?replicaSet=rs0
```

If MongoDB is installed as a service, set `replication: { replSetName: rs0 }` in `mongod.conf` instead of passing `--replSet`, restart the service, then run the `rs.initiate` line once.

### Option B: MongoDB Atlas (hosted)

Create a free cluster at <https://www.mongodb.com/atlas>. Atlas clusters are replica sets already. Add a database user, allow your IP address, and copy the `mongodb+srv://...` connection string with a database name added (for example `/strugglestyle`).

### Look at the data with Compass

Install [MongoDB Compass](https://www.mongodb.com/products/tools/compass), paste the same connection string and connect. The `strugglestyle` database holds one collection per model, created when the server first starts.

## 3. Configure

```bash
cp .env.example .env
```

Fill in `.env`. The three secrets must each be at least 32 characters. Generate them with:

```bash
openssl rand -base64 48
```

| Variable             | Required | What it is                                                                                         |
| -------------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `MONGODB_URI`        | yes      | The connection string from step 2.                                                                 |
| `JWT_ACCESS_SECRET`  | yes      | Signs the admin access token. The website's `proxy.js` needs the same value (server side only).    |
| `JWT_REFRESH_SECRET` | yes      | Signs refresh tokens.                                                                              |
| `REVALIDATE_SECRET`  | yes      | Shared with the website. Sent as `x-revalidate-secret` when a page is published.                   |
| `SITE_URL`           | no       | The website's public URL. Default `http://localhost:3000`. It is always an allowed browser origin. |
| `ALLOWED_ORIGINS`    | no       | Extra browser origins, comma-separated (for example a staging site).                               |
| `STORAGE_DRIVER`     | no       | `local` (default, files go to `backend/uploads`) or `s3` (later).                                   |
| `PORT`               | no       | Default `4000`.                                                                                    |
| `NODE_ENV`           | no       | `development` (default), `production` or `test`. Production hides error details from clients.      |

The server checks all of this when it starts. If something is missing or wrong it prints every problem and exits with code 1, for example `MONGODB_URI is required`.

## 4. Run

```bash
npm run dev
```

`npm run dev` restarts on file changes. Use `npm start` for a plain run. Check it:

```bash
curl http://localhost:4000/health
# {"status":"ok","db":"up"}
```

`/health` answers 503 with `"db":"down"` when MongoDB is unreachable.

## Scripts

| Command        | What it does                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------- |
| `npm run dev`  | Starts the API and restarts it when a file changes.                                             |
| `npm start`    | Starts the API.                                                                                 |
| `npm test`     | Runs the tests. They start their own in-memory MongoDB, so no database setup is needed. The first run downloads a MongoDB binary (about 90 MB). |

## Layout

```
backend/
  src/
    index.js        entry: validate env, connect, listen
    app.js          builds the Express app (helmet, CORS, JSON limit, routes, error handler)
    config/env.js   reads and validates the environment with Zod
    db/connect.js   MongoDB connection, replica-set check, collections and indexes
    middleware/     error handling (auth and CSRF are added with admin authentication)
    routes/         HTTP routes
  test/             node:test tests
../shared/sections/ the section registry shared with the website (@strugglestyle/sections)
```
