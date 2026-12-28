#!/bin/bash

# Stop at the first failure so a broken install or build never replaces the running site
set -euo pipefail

# Navigate to the project
cd /home/ubuntu/portfolio

# 1. Pull the latest code
/usr/bin/git pull --ff-only origin main

# 2. Install the exact versions from package-lock.json
npm ci

# 3. Build the static files (set SITE_URL in the environment for social preview images)
npm run build

# 4. Refresh the PM2 process
# Using '|| true' ensures the script continues even if the process wasn't already running
pm2 delete portfolio || true
pm2 start "serve build -l 3000" --name "portfolio"

# 5. Save PM2 state
pm2 save
