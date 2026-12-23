// validate.js: checks the data BEFORE it reaches the database.
// Returns a message when something is wrong, or null when all is fine.
// forUpdate = true means fields may be missing (PATCH sends only some).
function checkBook(body, forUpdate = false) {
  if (!body || typeof body !== "object") return "Send a JSON body";

  for (const field of ["title", "author", "genre"]) {
    if (!forUpdate || body[field] !== undefined) {
      if (typeof body[field] !== "string" || body[field].trim() === "") {
        return field + " is required and cannot be empty";
      }
    }
  }

  if (!forUpdate || body.publishedYear !== undefined) {
    const year = body.publishedYear;
    if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
      return "publishedYear must be a valid year";
    }
  }

  if (body.isAvailable !== undefined && typeof body.isAvailable !== "boolean") {
    return "isAvailable must be true or false";
  }
  return null;
}

module.exports = { checkBook };
