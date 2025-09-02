import postgres from "postgres"
import "dotenv/config"

const { USER, PASSWORD, HOST, DATABASE } = process.env

if (!USER || !PASSWORD || !HOST || !DATABASE) {
    throw new Error("Por favor, defina todas as variáveis de ambiente necessárias no arquivo .env");
}

const urlBD = `postgres://${USER}:${PASSWORD}@${HOST}/${DATABASE}`
export const sql = postgres(urlBD, { ssl: 'require' })
