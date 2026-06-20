#!/bin/bash
# Runs once on first container start (empty data dir). Creates a least-privilege
# application user scoped to the app database only. The app NEVER uses the root
# account. Values come from the environment (.env via docker compose).
set -euo pipefail

mongosh --quiet <<EOF
db = db.getSiblingDB('admin');
db.auth('${MONGO_INITDB_ROOT_USERNAME}', '${MONGO_INITDB_ROOT_PASSWORD}');

db = db.getSiblingDB('${MONGO_DB_NAME}');
if (db.getUser('${MONGO_APP_USERNAME}') === null) {
  db.createUser({
    user: '${MONGO_APP_USERNAME}',
    pwd: '${MONGO_APP_PASSWORD}',
    roles: [{ role: 'readWrite', db: '${MONGO_DB_NAME}' }]
  });
  print('Created application user: ${MONGO_APP_USERNAME}');
} else {
  print('Application user already exists: ${MONGO_APP_USERNAME}');
}
EOF
