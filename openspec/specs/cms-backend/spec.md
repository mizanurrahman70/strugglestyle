# cms-backend Specification

## Purpose

Provides the content management backend: a self-hosted CMS with a PostgreSQL database and an admin dashboard that a non-technical client can use to edit the website's content.

## Requirements

### Requirement: CMS application in the repository
The repository SHALL contain the CMS application in a `backend/` folder that a developer can install and start on its own, independently of the website.

#### Scenario: Starting the backend locally
- **WHEN** a developer starts the database, installs the backend's dependencies and runs its development command, following the backend README
- **THEN** the admin dashboard is reachable in a browser and the content API answers requests

### Requirement: PostgreSQL storage
The CMS SHALL store all content, users and media metadata in a PostgreSQL database, with its connection set only through environment variables.

#### Scenario: Database from environment
- **WHEN** the backend starts with database host, port, name, user and password set in its environment
- **THEN** it connects to that PostgreSQL database and creates or updates its tables there

#### Scenario: Missing database configuration
- **WHEN** the backend starts without a reachable PostgreSQL database
- **THEN** it fails to start with an error naming the database connection, instead of falling back to another database

### Requirement: Bring-your-own PostgreSQL server
The backend SHALL run against an existing PostgreSQL server (local or remote) without Docker or any container tooling. The backend README SHALL explain how to create the database and its user, and how to inspect the tables with a database client such as Beekeeper Studio.

#### Scenario: Setting up a new database
- **WHEN** a developer creates an empty database and user on their PostgreSQL server, following the README, and sets the connection in `backend/.env`
- **THEN** the first backend start creates the CMS tables in that database, and they are visible in Beekeeper Studio

#### Scenario: No container tooling
- **WHEN** a developer sets up the backend on a machine without Docker
- **THEN** every setup step in the README works without it

### Requirement: No secrets committed
Secrets (database password, app keys, JWT secrets, API tokens) SHALL come from environment files that are not committed. The repository SHALL include example environment files listing every required variable without real values.

#### Scenario: Fresh clone
- **WHEN** a developer clones the repository
- **THEN** they find `.env.example` files naming every variable, and no file containing a real secret

### Requirement: Client-friendly dashboard
Every content type, field and component SHALL have a plain-language display name. Fields whose purpose is not obvious SHALL have a short description shown in the editor. Single types SHALL be named after the website page they control.

#### Scenario: Finding the home page hero
- **WHEN** the client opens the Content Manager
- **THEN** they see a single type named "Home Page", and inside it a "Hero slides" field whose description explains what the slides are and in what order they show

#### Scenario: Collection list columns
- **WHEN** the client opens a collection list such as News Articles
- **THEN** each row shows a recognisable title (for example the article title and date) instead of only an ID

### Requirement: Permissions defined per content type
Every content type SHALL have explicit permissions for each admin role and API access type, following the use-case matrix in the design. Roles and permissions SHALL be applied automatically when the backend starts, so a fresh database gets the same permissions without manual clicks.

#### Scenario: Fresh database
- **WHEN** the backend starts against an empty database
- **THEN** the Editor and News Writer roles exist with the permissions in the matrix, with no manual configuration

### Requirement: Editor role
The CMS SHALL provide an "Editor" admin role for the client. It can edit and publish all in-scope content and manage media, and cannot change content types, roles, API tokens, webhooks or other settings.

#### Scenario: Editor cannot change the model
- **WHEN** a user with the Editor role signs in
- **THEN** they can edit content and media, and the Content-Type Builder and settings for roles, tokens and webhooks are not available to them

#### Scenario: Editor manages free-form collections
- **WHEN** an Editor creates, publishes or deletes an entry in Brands, Certifications, Partners, Team Members, Offices, Factories, Fabrics or News Articles
- **THEN** the action succeeds

### Requirement: Page content cannot be deleted
No admin role other than Super Admin SHALL be able to delete a page single type (Site Settings, Home, Manufacturing, Sustainability, About, News, Quote).

#### Scenario: Editor tries to delete a page
- **WHEN** an Editor opens the Home Page single type
- **THEN** they can edit and publish it, and no delete action is offered

### Requirement: Code-bound content protected
Content that the site's code depends on SHALL be editable but not creatable or deletable by the Editor: Product Categories (slug locked), Markets and Partner Countries (code locked), and Order Process Steps. In Site Settings, the navigation, theme colours and logos SHALL be read-only for the Editor.

#### Scenario: Editor edits a category
- **WHEN** an Editor opens a Product Category
- **THEN** they can change its name, summary, images and clip, cannot change its slug, and no create or delete action is offered for categories

#### Scenario: Editor views navigation
- **WHEN** an Editor opens Site Settings
- **THEN** the contact, social, footer and SEO fields are editable, and the navigation, theme colour and logo fields are read-only

### Requirement: News Writer role
The CMS SHALL provide a "News Writer" admin role that can create and edit their own News Article drafts and upload media. It cannot publish or delete articles, edit other users' articles, or change any other content type.

#### Scenario: Writer drafts an article
- **WHEN** a News Writer creates an article and saves it
- **THEN** it is saved as a draft, and no publish action is offered to them

#### Scenario: Writer cannot edit pages
- **WHEN** a News Writer opens the Home Page or a Brand entry
- **THEN** they can read it but cannot save changes

### Requirement: Website reads with a scoped token
The website SHALL read content with a custom API token limited to `find` and `findOne` on the in-scope content types. Anonymous (Public role) API access SHALL be disabled for every content type.

#### Scenario: Anonymous request
- **WHEN** a request without a token asks for a content type's entries
- **THEN** the CMS refuses it

#### Scenario: Token cannot write
- **WHEN** a request carrying the website's token tries to create, change or delete an entry
- **THEN** the CMS refuses it

#### Scenario: Token limited to in-scope types
- **WHEN** a request carrying the website's token asks for admin users or any type outside the matrix
- **THEN** the CMS refuses it
