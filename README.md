# Desafio para vaga de Backend NodeJS - Dot Digital Group

## Motivação

O objetivo deste desafio é desenvolver uma API em NodeJS, que responda em
formato JSON e permita o gerenciamento de cursos, turmas e usuários.

## Ferramentas

- node v22.19.0;
- jest v30.1.2
- postman
- swagger v6.2.8
- docker v28.4.0

## Organização do projeto

```bash
.
├── main/
│   ├── criarDB.js     # Script para criação e povoamento do banco
│   └── db.js          # Configuração da conexão com o banco
├── src/
│   ├── controller/
│   │   ├── cursos.js
│   │   ├── turmas.js
│   │   └── usuarios.js
│   ├── model/
│   │   ├── cursos/
│   │   │   └── crudCurso.js
│   │   ├── turmas/
│   │   │   └── crudTurma.js
│   │   └── usuarios/
│   │       └── crudUsuario.js
│   └── view/
│       ├── cursos.js
│       ├── rotas.js
│       ├── turmas.js
│       └── usuarios.js
├── .env               # Variáveis de ambiente
└── package.json
```

## Como rodar o projeto

- Para rodar o projeto utilizando docker, basta rodar o comando:
```bash
docker-compose up --build
```
- Para parar de rodar o projeto, basta o comando:
```bash
docker-compose down -v
```
- É necessário estar com node versão 22 instalado em sua máquina e utilizar o yarn como gerenciador de dependencias
- Instalar as dependencias com o comando
```bash
yarn
```
- Conectar do seu banco local com o passo a seguir

### Para rodar o projeto utilizando o banco de sua máquina precisará seguir os seguintes passos:

- Criar um arquivo .env com variáveis de ambiente do banco da sua máquina
- Criar o banco local com o seguinte comando:

```bash
node main/criarDB.js
```

- Agora pode rodar o comando 

```bash
yarn dev
```

### Para rodar o projeto utilizando o banco da nuvem:

Já existe um banco da nuvem conectado, necessita apenas rodar o projeto com o comando:

```bash
yarn dev
```

## Autora

Ana Karolina do Vale
