# Spec Delta

## MODIFIED Requirements

### Requirement: CMS application in the repository
The repository SHALL contain the content backend, a Node.js API server, in a `server/` folder that a developer can install and start on its own, independently of the website. The Strapi application in `backend/` SHALL be removed.

#### Scenario: Starting the backend locally
- **WHEN** a developer starts MongoDB, installs the server's dependencies and runs its development command, following the server README
- **THEN** the content API answers requests and the website's login and editor work against it

### Requirement: Page content cannot be deleted
No admin SHALL be able to delete a page document (Site Settings, Home, Manufacturing, Sustainability, About, News, Quote, Products) through the API or the editor. Sections inside a page can be removed, hidden and restored.

#### Scenario: Editor tries to delete a page
- **WHEN** an admin opens the Home page in the editor, or sends a delete request for the `home` page document
- **THEN** they can edit and publish it, no delete action is offered, and the API responds 405 to the delete request

### Requirement: Code-bound content protected
Content keys that the site's code depends on SHALL be editable in content but not creatable, deletable or re-keyable: product category slugs, market and partner-country codes, and order process steps. In Site Settings, the navigation, theme colours and logos SHALL be read-only in the editor.

#### Scenario: Editor edits a category
- **WHEN** an admin edits a product category in the editor
- **THEN** they can change its name, summary, images and clip, the slug input is read-only, the server rejects a changed slug, and no create or delete action is offered for categories

#### Scenario: Editor views navigation
- **WHEN** an admin opens Site Settings in the editor
- **THEN** the contact, social, footer and SEO fields are editable, and the navigation, theme colour and logo fields are read-only

## ADDED Requirements

### Requirement: MongoDB storage
The backend SHALL store all content documents, versions, media metadata and admin accounts in MongoDB, with the connection set only through environment variables. It SHALL run against any MongoDB 7+ server (local or hosted) without Docker.

#### Scenario: Missing database configuration
- **WHEN** the server starts without a reachable `MONGODB_URI`
- **THEN** it fails to start with an error naming the database connection

#### Scenario: Fresh database
- **WHEN** the server starts against an empty database
- **THEN** it creates its collections and indexes and starts without manual steps

### Requirement: Hardened HTTP API
The API SHALL send security headers, accept browser requests with credentials only from configured origins, limit request body size, and never return stack traces or internal errors to clients in production.

#### Scenario: Request from an unknown origin
- **WHEN** a browser on an origin not in the allowed list calls a write endpoint
- **THEN** the request is refused by CORS

## REMOVED Requirements

### Requirement: PostgreSQL storage
**Reason**: The backend moves to MongoDB and stores pages as JSON documents.
**Migration**: Use the MongoDB storage requirement. Content is re-created by the seed. Existing Strapi edits that are not in `data/*.js` must be exported before `backend/` is removed (see design).

### Requirement: Bring-your-own PostgreSQL server
**Reason**: PostgreSQL is no longer used.
**Migration**: The server README explains setting up a local or hosted MongoDB and inspecting it with MongoDB Compass.

### Requirement: Client-friendly dashboard
**Reason**: The Strapi dashboard is replaced by the inline page editor.
**Migration**: Plain-language labels and help text now come from the section registry and are shown in the editor's side panel.

### Requirement: Permissions defined per content type
**Reason**: There is a single admin role. The Strapi permission matrix no longer applies.
**Migration**: Write access is enforced by the admin-auth requirements. The account model keeps a `role` field so roles can be added later.

### Requirement: Editor role
**Reason**: Only admins edit the site in this change.
**Migration**: Admins have full content access. Restricted roles can be added later on top of the `role` field.

### Requirement: News Writer role
**Reason**: Only admins edit the site in this change.
**Migration**: Admins write and publish news. A writer role can be added later on top of the `role` field.

### Requirement: Website reads with a scoped token
**Reason**: Published content is public by design. There is no anonymous write path, so a read token adds nothing.
**Migration**: The website reads the public published-content API. Draft reads use the admin's session.
