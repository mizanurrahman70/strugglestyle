// An error with an HTTP status that is safe to show to the client.
// Anything else that reaches the error handler is treated as an internal error.
export class HttpError extends Error {
  /**
   * @param {number} status HTTP status code.
   * @param {string} code Short machine-readable code, for example 'not_found'.
   * @param {string} message Message for the client.
   * @param {unknown} [details] Extra data for the client, for example validation issues by field path.
   */
  constructor(status, code, message, details) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
    if (details !== undefined) this.details = details;
  }
}
