import postgres from "postgres"
import "dotenv/config"

const { POSTGRES_HOST, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB } = process.env

if (!POSTGRES_PASSWORD || !POSTGRES_USER || !POSTGRES_HOST || !POSTGRES_DB) {
    throw new Error("Por favor, defina todas as variáveis de ambiente necessárias no arquivo .env");
}

export const sql = postgres({
    host: process.env.POSTGRES_HOST, 
    port: 5432,
    database: process.env.POSTGRES_DB,
    username: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD
  });
