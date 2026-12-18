#!/bin/sh
# Utilizatorul bazei de date folosit de aplicație (index.js). Rulează la prima pornire a containerului,
# după 01-ceaiuri.sql, deci tabelele există deja. Numele și parola vin din .env, prin compose.yaml.
set -e

psql -v ON_ERROR_STOP=1 -v utilizator="$BD_UTILIZATOR" -v parola="$BD_PAROLA" \
    --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<'SQL'
CREATE USER :"utilizator" WITH ENCRYPTED PASSWORD :'parola';
GRANT CONNECT ON DATABASE :"DBNAME" TO :"utilizator";
GRANT USAGE ON SCHEMA public TO :"utilizator";
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO :"utilizator";
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO :"utilizator";
SQL
