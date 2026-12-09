# Spec Delta

## Purpose

Lets the client's administrators sign in securely to edit the website, and keeps every content-changing action limited to signed-in admins.

## ADDED Requirements

### Requirement: Admin login with email and password
The system SHALL let an admin sign in with an email and password on `/login`. Passwords SHALL be stored only as salted, slow hashes. A failed login SHALL return the same generic message whether the email or the password was wrong.

#### Scenario: Correct credentials
- **WHEN** an admin submits a valid email and password
- **THEN** they are signed in and sent to the page they came from, or to the home page

#### Scenario: Wrong credentials
- **WHEN** someone submits an unknown email or a wrong password
- **THEN** the response says "Email or password is incorrect" and no session is created

### Requirement: No public sign-up
Admin accounts SHALL be created only by an existing admin or by a server command run by a developer. There SHALL be no public registration endpoint.

#### Scenario: Creating the first admin
- **WHEN** a developer runs the create-admin command with an email and password on a fresh database
- **THEN** that admin can sign in

#### Scenario: Registration attempt
- **WHEN** anyone sends a request to a sign-up path
- **THEN** the server responds with not found

### Requirement: Token-based session in httpOnly cookies
A successful login SHALL issue a signed JWT access token valid for at most 15 minutes and a refresh token valid for at most 7 days. Both SHALL be set as `httpOnly`, `SameSite=Strict` cookies, `Secure` in production, and SHALL never be readable by page scripts or returned in a response body.

#### Scenario: Token not exposed to scripts
- **WHEN** a signed-in admin's browser runs `document.cookie`
- **THEN** neither token appears

#### Scenario: Access token expires
- **WHEN** the access token has expired and the refresh token is still valid
- **THEN** the next request silently gets a new access token and continues

### Requirement: Refresh token rotation and revocation
Each refresh SHALL issue a new refresh token and invalidate the old one. Reusing an invalidated refresh token SHALL end every session of that admin. Logout SHALL invalidate the current refresh token and clear both cookies.

#### Scenario: Logout
- **WHEN** an admin presses Log out
- **THEN** both cookies are cleared and the old refresh token no longer works

#### Scenario: Stolen refresh token reused
- **WHEN** a refresh token that was already rotated is presented again
- **THEN** the request is rejected and all of that admin's sessions are ended

### Requirement: Write endpoints require an admin
Every request that changes content, media or accounts SHALL require a valid admin access token. Without one the server SHALL respond 401. Read endpoints for published content SHALL stay public.

#### Scenario: Unauthenticated write
- **WHEN** a request to save a draft has no valid access token
- **THEN** the server responds 401 and nothing changes

#### Scenario: Public read
- **WHEN** a visitor's page requests published home content
- **THEN** it is returned without a token

### Requirement: CSRF protection on writes
Every state-changing request authenticated by cookie SHALL also carry a CSRF token that matches the session, and SHALL come from an allowed origin. Otherwise the server SHALL respond 403.

#### Scenario: Cross-site form post
- **WHEN** another site submits a form to the publish endpoint using the admin's cookies
- **THEN** the server responds 403 and nothing is published

### Requirement: Login rate limiting
The login endpoint SHALL allow at most 5 failed attempts per email and per IP address in 15 minutes, then refuse further attempts until the window passes.

#### Scenario: Brute force
- **WHEN** a sixth wrong password for the same email arrives within 15 minutes
- **THEN** the server responds 429 without checking the password

### Requirement: Session check for the website
The website SHALL be able to ask whether the current visitor is a signed-in admin, and get back only the admin's id, name and email.

#### Scenario: Visitor not signed in
- **WHEN** a visitor without cookies loads any page
- **THEN** the session check says "not signed in" and no admin interface is rendered
