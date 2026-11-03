#!/usr/bin/env bash
set -e

echo "=== Gyan CineArt Headless WordPress CMS Local Setup ==="

# Check that docker compose is available
if ! command -v docker &> /dev/null; then
    echo "Error: docker is not installed or not in PATH."
    exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
cd "$ROOT_DIR"

# 1. Start MariaDB and WordPress containers
echo "Starting isolated MariaDB and WordPress containers..."
docker compose up -d mariadb wordpress

# 2. Wait for MariaDB healthy status
echo "Waiting for MariaDB to become healthy..."
until [ "$(docker inspect -f '{{.State.Health.Status}}' gyan-cineart-mariadb 2>/dev/null)" = "healthy" ]; do
    sleep 2
    printf "."
done
echo ""
echo "✓ MariaDB is healthy."

# 3. Wait for WordPress container to initialize files
echo "Waiting for WordPress files to initialize..."
sleep 5

# 4. Check WordPress Installation
echo "Checking WordPress core installation..."
if ! docker compose run --rm -T wpcli wp core is-installed --quiet 2>/dev/null; then
    echo "Installing WordPress core..."
    docker compose run --rm -T wpcli wp core install \
        --url="http://localhost:8080" \
        --title="Gyan CineArt CMS" \
        --admin_user="admin" \
        --admin_password="gyan_admin_secure_pass_2026" \
        --admin_email="admin@gyancineart.com" \
        --skip-email
    echo "✓ WordPress core installed."
else
    echo "✓ WordPress core is already installed."
fi

# 5. Configure Permalinks
echo "Configuring permalinks..."
docker compose run --rm -T wpcli wp rewrite structure '/%postname%/' --hard

# 6. Install ACF Free (if not already installed)
echo "Installing & activating Advanced Custom Fields (Free)..."
docker compose run --rm -T wpcli wp plugin install advanced-custom-fields --activate || true

# 7. Activate gyan-cineart-core custom plugin
echo "Activating custom plugin gyan-cineart-core..."
docker compose run --rm -T wpcli wp plugin activate gyan-cineart-core

# 8. Seed initial site data
echo "Seeding initial projects, people, services, blog, and settings..."
docker compose run --rm -T wpcli wp eval-file /var/www/html/wp-content/plugins/gyan-cineart-core/seed.php

echo ""
echo "=========================================================="
echo "✓ Gyan CineArt WordPress CMS is ready!"
echo "• WordPress Admin:  http://localhost:8080/wp-admin/"
echo "• Username:         admin"
echo "• Password:         gyan_admin_secure_pass_2026"
echo "• REST API Root:    http://localhost:8080/wp-json/wp/v2/"
echo "• Custom Settings:  http://localhost:8080/wp-json/gyan-cineart/v1/settings"
echo "=========================================================="
