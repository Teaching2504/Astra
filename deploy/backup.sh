#!/usr/bin/env bash
set -euo pipefail

set -a
. /home/astra/astra.env
set +a

DIR=/home/astra/backups
STAMP=$(date +%F)
mkdir -p "$DIR"

MYSQL_PWD="$DB_PASSWORD" mysqldump -u "$DB_USERNAME" -h "$DB_HOST" --single-transaction --no-tablespaces --routines astra_production | gzip > "$DIR/db-$STAMP.sql.gz"
tar -czf "$DIR/storage-$STAMP.tar.gz" -C /home/astra/Astra/backend storage

find "$DIR" -name "*.gz" -mtime +7 -delete
