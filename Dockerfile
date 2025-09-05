# Use a imagem base oficial do Node.js
FROM node:22

# Instala o cliente do PostgreSQL para que o comando 'psql' funcione
RUN apt-get update && apt-get install -y postgresql-client && rm -rf /var/lib/apt/lists/*

# Define o diretório de trabalho dentro do contêiner
WORKDIR /app

# Copia os arquivos de dependência e instala os pacotes
# Isso aproveita o cache do Docker: só reinstala se o package.json mudar
COPY package*.json ./
RUN npm install

# Copia o restante dos arquivos do projeto (incluindo o script)
COPY . .

# Dá permissão de execução para o script de espera
RUN chmod +x ./wait-for-db.sh

# Expõe a porta que a aplicação vai usar
EXPOSE 5000

# Comando padrão para rodar a aplicação.
# Nota: Este comando será substituído pelo 'command' no docker-compose.yml,
# mas é uma boa prática tê-lo aqui.
CMD ["node", "src/index.js"]