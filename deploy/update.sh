#!/usr/bin/env bash
set -euo pipefail

APP=/home/astra/Astra
set -a
. /home/astra/astra.env
set +a

cd "$APP"
git pull --ff-only

cd "$APP/backend"
bundle config set --local deployment true
bundle config set --local without "development test"
bundle install
npm ci
npm run build:css
SKIP_CSS_BUILD=1 bin/rails assets:precompile
bin/rails db:prepare

cd "$APP/frontend"
npm ci
npm run build
sudo rsync -a --delete dist/ /var/www/astra/

sudo systemctl restart astra
echo "Deploy xong: $(date)"
