// Importing this file registers every model, so connectDatabase() creates their collections and indexes.
// Each module owns its models; add a new module's models here.
export { Admin, Session } from '#modules/auth/index.js';
export { Entry } from '#modules/collections/index.js';
export { Version } from '#modules/content/index.js';
export { Media } from '#modules/media/index.js';
export { Page } from '#modules/pages/index.js';
