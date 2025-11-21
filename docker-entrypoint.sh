#!/bin/sh
set -e

# Generate runtime env for the SPA from container environment variables
cat > /usr/share/nginx/html/env.js <<EOF

window.__ENV__ = {
  "VITE_APPWRITE_URL": "${VITE_APPWRITE_URL:-}",
  "VITE_APPWRITE_PROJECT_ID": "${VITE_APPWRITE_PROJECT_ID:-}",
  "VITE_APPWRITE_DATABASE_ID": "${VITE_APPWRITE_DATABASE_ID:-}",
  "VITE_APPWRITE_COLLECTION_ID": "${VITE_APPWRITE_COLLECTION_ID:-}",
  "VITE_APPWRITE_BUCKET_ID": "${VITE_APPWRITE_BUCKET_ID:-}",
  "VITE_TINYMCE_API_KEY": "${VITE_TINYMCE_API_KEY:-}"
};
EOF

# exec the comand (nginx) from Dockerfile
exec "$@"
