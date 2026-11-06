#!/usr/bin/env bash
set -Eeuo pipefail

sha="$1"
stage="$2"
deploy_path="$3"
app_path="$4"
backup_path="$5"

compose=(docker compose -f "$app_path/docker-compose.production.yml" --env-file "$app_path/.env.production.docker")

printf 'Deploying %s as %s to %s\n' "$sha" "$(id -un)" "$deploy_path"
test -d "$stage/dist"
test -d "$stage/wordpress"
test -r "$app_path/.env.production.docker"

mkdir -p "$backup_path"
chmod 750 "$backup_path"
backup_file="$backup_path/gyan-cineart-$(date -u +%Y%m%dT%H%M%SZ).sql.gz"
"${compose[@]}" exec -T mariadb sh -c 'mariadb-dump -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE"' | gzip > "$backup_file"
gzip -t "$backup_file"
chmod 640 "$backup_file"

cp "$stage/docker-compose.production.yml" "$app_path/docker-compose.production.yml"
rm -rf "$app_path/wordpress"
mkdir -p "$app_path/wordpress"
cp -r "$stage/wordpress/." "$app_path/wordpress/"

expected_index_sha="$(sha256sum "$stage/dist/index.html" | awk '{print $1}')"
cp -r "$stage/dist/." "$deploy_path/"
test -s "$deploy_path/index.html"
actual_index_sha="$(sha256sum "$deploy_path/index.html" | awk '{print $1}')"
if [[ "$expected_index_sha" != "$actual_index_sha" ]]; then
  printf 'Deployed index checksum mismatch: expected %s, got %s\n' "$expected_index_sha" "$actual_index_sha" >&2
  exit 1
fi

"${compose[@]}" up -d --remove-orphans
for attempt in $(seq 1 30); do
  if curl -fsS --max-time 5 http://127.0.0.1:3201/wp-json/ >/dev/null && \
     curl -fsS --max-time 5 "https://cinematography.hashtagweb.com.np/" >/dev/null && \
     curl -fsS --max-time 5 "https://cinematography.hashtagweb.com.np/wp-json/" >/dev/null; then
    break
  fi
  if [[ "$attempt" == 30 ]]; then
    "${compose[@]}" ps -a
    exit 1
  fi
  sleep 2
done

rm -rf "$stage"
printf 'Deployment verified for %s; index checksum %s\n' "$sha" "$actual_index_sha"
"${compose[@]}" ps
