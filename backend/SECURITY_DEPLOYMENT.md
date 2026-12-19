# Aura backend security configuration

Configure these backend-host variables:

- `MONGODB_URL`: production MongoDB connection string.
- `ADMIN_API_KEY`: randomly generated secret, at least 32 characters.
- `ALLOWED_ORIGINS`: comma-separated exact frontend origins, without trailing slashes.

Consultation form submission and visitor counting remain public. Retrieving all consultation submissions requires `X-Admin-Api-Key`. The key must stay on a trusted server and must never be embedded in frontend JavaScript or a Vite/React environment variable. A browser admin interface must use an authenticated server-side proxy.
