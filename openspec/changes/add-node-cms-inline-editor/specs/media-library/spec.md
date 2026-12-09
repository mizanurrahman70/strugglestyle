# Spec Delta

## Purpose

Lets admins upload, choose and replace the images and videos used in page sections, with checks on what can be uploaded and the size data the website needs to display them.

## ADDED Requirements

### Requirement: Upload images and videos
A signed-in admin SHALL be able to upload JPEG, PNG, WebP, AVIF, SVG and MP4 files. Images up to 10 MB and videos up to 50 MB SHALL be accepted. The file type SHALL be checked from the file's content, not only its name.

#### Scenario: Valid image
- **WHEN** an admin uploads a 2 MB WebP
- **THEN** it is stored and returned with its URL, width, height and type

#### Scenario: Disguised file
- **WHEN** an admin uploads a script renamed to `photo.jpg`
- **THEN** the upload is rejected as an unsupported file type

### Requirement: SVG sanitised
Uploaded SVG files SHALL have scripts, event handlers and external references removed before they are stored.

#### Scenario: SVG with script
- **WHEN** an admin uploads an SVG containing a `<script>` element
- **THEN** the stored file contains no script

### Requirement: Uploads limited to admins
Uploading, renaming and deleting media SHALL require a signed-in admin. Stored files SHALL be served publicly by URL.

#### Scenario: Anonymous upload
- **WHEN** an upload request has no admin token
- **THEN** the server responds 401 and stores nothing

### Requirement: Choose or replace an image in the editor
Every image field in the side panel SHALL let the admin upload a new file or pick one from the media library, see a preview, and edit its alt text.

#### Scenario: Replace hero image
- **WHEN** the admin picks a different image from the library for slide 3
- **THEN** the canvas shows it at once and the slide's image reference is updated in the draft

### Requirement: Media in use is not deleted
Deleting a media file that a draft or published document still references SHALL be refused, with the list of pages that use it.

#### Scenario: Delete used image
- **WHEN** an admin deletes an image used by the published home hero
- **THEN** the deletion is refused and names "Home, Hero, slide 1"

### Requirement: Storage location configurable
Where media files are stored SHALL be set by configuration, so that switching from local disk to cloud object storage does not change the URLs stored in documents or the editor's behaviour.

#### Scenario: Local development
- **WHEN** no cloud storage is configured
- **THEN** files are stored on the server's disk and served from `/uploads/`
