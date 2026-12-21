#!/usr/bin/env bash
set -e

cd "$(dirname "$0")/.."

cd backend
bundle install
bin/rails db:prepare
cd ..

cd frontend
npm install
