import postgres from "postgres"
import "dotenv/config"

const { PG_HOST, PG_USER, PG_PASSWORD, PG_DATABASE } = process.env

if (!PG_PASSWORD || !PG_USER || !PG_HOST || !PG_DATABASE) {
    throw new Error("Por favor, defina todas as variáveis de ambiente necessárias no arquivo .env");
}

const urlBD = `postgresql://${PG_USER}:${PG_PASSWORD}@${PG_HOST}/${PG_DATABASE}`
export const sql = postgres(urlBD)
