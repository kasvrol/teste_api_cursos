#!/bin/bash
set -e

host="$1"
shift
cmd="$@"

echo "Esperando o banco de dados em $host..."

# Loop até que o psql consiga se conectar ao banco de dados
until PGPASSWORD=$POSTGRES_PASSWORD psql -h "$host" -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c '\q' > /dev/null 2>&1; do
  >&2 echo "Banco ainda não está pronto. Aguardando..."
  sleep 2
done

>&2 echo "Banco está pronto! Rodando o comando: $cmd"
exec $cmd