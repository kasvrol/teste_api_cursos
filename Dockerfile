FROM node:22

RUN apt-get update && apt-get install -y postgresql-client && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN chmod +x ./wait-for-db.sh

EXPOSE 5000

CMD ["node", "src/index.js"]